import { NextResponse } from "next/server";

type ContactPayload = {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string;
};

type RateEntry = {
  count: number;
  windowStart: number;
  lastRequestAt: number;
};

type GlobalWithRate = typeof globalThis & {
  __contactRateMap__?: Map<string, RateEntry>;
};

const globalForRate = globalThis as GlobalWithRate;
const rateMap = globalForRate.__contactRateMap__ ?? new Map<string, RateEntry>();
globalForRate.__contactRateMap__ = rateMap;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const BURST_COOLDOWN_MS = 30 * 1000;

function toSafeString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function getClientKey(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const realIp = request.headers.get("x-real-ip");
  const ip = forwardedFor?.split(",")[0]?.trim() || realIp || "unknown";
  return `ip:${ip}`;
}

function checkRateLimit(key: string) {
  const now = Date.now();

  for (const [entryKey, entry] of rateMap.entries()) {
    if (now - entry.windowStart > RATE_WINDOW_MS) {
      rateMap.delete(entryKey);
    }
  }

  const current = rateMap.get(key);

  if (!current) {
    rateMap.set(key, { count: 1, windowStart: now, lastRequestAt: now });
    return { allowed: true as const, retryAfterSeconds: 0 };
  }

  if (now - current.lastRequestAt < BURST_COOLDOWN_MS) {
    const retryAfterSeconds = Math.ceil((BURST_COOLDOWN_MS - (now - current.lastRequestAt)) / 1000);
    return { allowed: false as const, retryAfterSeconds };
  }

  if (now - current.windowStart > RATE_WINDOW_MS) {
    rateMap.set(key, { count: 1, windowStart: now, lastRequestAt: now });
    return { allowed: true as const, retryAfterSeconds: 0 };
  }

  if (current.count >= MAX_REQUESTS_PER_WINDOW) {
    const retryAfterSeconds = Math.ceil((RATE_WINDOW_MS - (now - current.windowStart)) / 1000);
    return { allowed: false as const, retryAfterSeconds };
  }

  current.count += 1;
  current.lastRequestAt = now;
  rateMap.set(key, current);
  return { allowed: true as const, retryAfterSeconds: 0 };
}

async function sendWithResend(payload: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    return false;
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to,
      subject: payload.subject || `Portfolio contact from ${payload.name}`,
      reply_to: payload.email,
      text: `Name: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`,
    }),
  });

  return response.ok;
}

export async function POST(request: Request) {
  try {
    const clientKey = getClientKey(request);
    const limit = checkRateLimit(clientKey);

    if (!limit.allowed) {
      return NextResponse.json(
        {
          message: `Too many requests. Please wait ${limit.retryAfterSeconds}s and try again.`,
          retryAfterSeconds: limit.retryAfterSeconds,
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(limit.retryAfterSeconds),
          },
        },
      );
    }

    const body = (await request.json()) as ContactPayload;

    const honeypot = toSafeString(body.website);
    if (honeypot) {
      return NextResponse.json({ message: "Message received." }, { status: 200 });
    }

    const name = toSafeString(body.name);
    const email = toSafeString(body.email);
    const subject = toSafeString(body.subject);
    const message = toSafeString(body.message);

    if (!name || !email || !message) {
      return NextResponse.json(
        { message: "Name, email, and message are required." },
        { status: 400 },
      );
    }

    if (!emailPattern.test(email)) {
      return NextResponse.json({ message: "Please provide a valid email address." }, { status: 400 });
    }

    if (name.length > 100 || subject.length > 150 || message.length > 5000) {
      return NextResponse.json(
        { message: "Please keep the message within allowed length." },
        { status: 400 },
      );
    }

    const delivered = await sendWithResend({ name, email, subject, message });

    if (!delivered) {
      console.info("[contact-form] message received", {
        name,
        email,
        subject,
        message,
        timestamp: new Date().toISOString(),
      });
    }

    return NextResponse.json({
      message: "Thanks! Your message was sent successfully.",
    });
  } catch {
    return NextResponse.json(
      { message: "Unable to process your request right now." },
      { status: 500 },
    );
  }
}

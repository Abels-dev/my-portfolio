"use client";

import { type ChangeEvent, type FormEvent, useCallback, useEffect, useState } from "react";

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
};

type Feedback = {
  type: "success" | "error";
  message: string;
};

const initialFormState: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

export function useContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState<FormState>(initialFormState);
  const [formFeedback, setFormFeedback] = useState<Feedback | null>(null);
  const [toast, setToast] = useState<Feedback | null>(null);

  const onFormChange = useCallback(
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = event.target;
      setForm((current) => ({ ...current, [name]: value }));
    },
    [],
  );

  const clearToast = useCallback(() => {
    setToast(null);
  }, []);

  useEffect(() => {
    if (!toast) {
      return;
    }

    const timeoutId = window.setTimeout(clearToast, 3600);
    return () => window.clearTimeout(timeoutId);
  }, [clearToast, toast]);

  const onFormSubmit = useCallback(async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormFeedback(null);

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      const message = "Please fill in name, email and message.";
      const feedback: Feedback = { type: "error", message };
      setFormFeedback(feedback);
      setToast(feedback);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message ?? "Unable to send your message right now.");
      }

      const feedback: Feedback = {
        type: "success",
        message: result.message ?? "Message sent successfully.",
      };

      setFormFeedback(feedback);
      setToast(feedback);
      setForm(initialFormState);
    } catch (error) {
      const feedback: Feedback = {
        type: "error",
        message: error instanceof Error ? error.message : "Something went wrong. Please try again.",
      };
      setFormFeedback(feedback);
      setToast(feedback);
    } finally {
      setIsSubmitting(false);
    }
  }, [form]);

  return {
    form,
    toast,
    formFeedback,
    isSubmitting,
    onFormChange,
    onFormSubmit,
  };
}

"use client";

import { type ChangeEvent, type FormEvent, useCallback, useState } from "react";
import toast from "react-hot-toast";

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

  const onFormChange = useCallback(
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = event.target;
      setForm((current) => ({ ...current, [name]: value }));
    },
    [],
  );

  const onFormSubmit = useCallback(async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormFeedback(null);

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      const message = "Please fill in name, email and message.";
      toast.error(message);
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

      const successMessage = result.message ?? "Message sent successfully.";
      toast.success(successMessage);
      setForm(initialFormState);
    } catch (error) {
      const feedback: Feedback = {
        type: "error",
        message: error instanceof Error ? error.message : "Something went wrong. Please try again.",
      };
      toast.error(feedback.message);
    } finally {
      setIsSubmitting(false);
    }
  }, [form]);

  return {
    form,
    formFeedback,
    isSubmitting,
    onFormChange,
    onFormSubmit,
  };
}

"use client";

import { useState } from "react";
import { submitContactForm } from "@/app/contact/actions";

interface FormState {
  status: "idle" | "loading" | "success" | "error";
  message: string;
}

export default function ContactForm() {
  const [state, setState] = useState<FormState>({
    status: "idle",
    message: "",
  });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState({ status: "loading", message: "" });

    const formData = new FormData(e.currentTarget);

    try {
      const result = await submitContactForm(formData);
      if (result.success) {
        setState({
          status: "success",
          message:
            "Thank you — we'll be in touch within one business day.",
        });
        (e.target as HTMLFormElement).reset();
      } else {
        setState({
          status: "error",
          message: result.error ?? "Something went wrong. Please try again or email us directly.",
        });
      }
    } catch {
      setState({
        status: "error",
        message: "Something went wrong. Please try again or email us directly.",
      });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Field label="Name" name="name" type="text" required autoComplete="name" />
        <Field label="Company" name="company" type="text" required autoComplete="organization" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Field label="Email" name="email" type="email" required autoComplete="email" />
        <Field
          label="Phone (optional)"
          name="phone"
          type="tel"
          required={false}
          autoComplete="tel"
        />
      </div>
      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-brand-navy mb-1.5"
        >
          What you&apos;re working on
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full border border-gray-300 rounded px-4 py-3 text-sm text-brand-text-dark placeholder-gray-400 focus:outline-none focus:border-brand-navy focus:ring-1 focus:ring-brand-navy transition-colors resize-none"
          placeholder="Brief description of the challenge or programme you're working through…"
        />
      </div>

      {state.status === "success" && (
        <div className="p-4 bg-green-50 border border-green-200 rounded text-sm text-green-800">
          {state.message}
        </div>
      )}
      {state.status === "error" && (
        <div className="p-4 bg-red-50 border border-red-200 rounded text-sm text-red-800">
          {state.message}
        </div>
      )}

      <button
        type="submit"
        disabled={state.status === "loading"}
        className="px-8 py-3 bg-brand-navy text-white text-sm font-semibold rounded hover:bg-brand-navy-light transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {state.status === "loading" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type,
  required,
  autoComplete,
}: {
  label: string;
  name: string;
  type: string;
  required: boolean;
  autoComplete?: string;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-sm font-medium text-brand-navy mb-1.5"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="w-full border border-gray-300 rounded px-4 py-3 text-sm text-brand-text-dark placeholder-gray-400 focus:outline-none focus:border-brand-navy focus:ring-1 focus:ring-brand-navy transition-colors"
      />
    </div>
  );
}

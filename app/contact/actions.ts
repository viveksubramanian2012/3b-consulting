"use server";

import { Resend } from "resend";

interface FormResult {
  success: boolean;
  error?: string;
}

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function submitContactForm(
  formData: FormData
): Promise<FormResult> {
  const name = String(formData.get("name") ?? "").trim();
  const company = String(formData.get("company") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  // Server-side validation
  if (!name || name.length < 2) {
    return { success: false, error: "Please enter your name." };
  }
  if (!company || company.length < 2) {
    return { success: false, error: "Please enter your company name." };
  }
  if (!email || !validateEmail(email)) {
    return { success: false, error: "Please enter a valid email address." };
  }
  if (!message || message.length < 10) {
    return {
      success: false,
      error: "Please describe what you're working on (at least 10 characters).",
    };
  }
  // Guard against overly long inputs
  if (name.length > 200 || company.length > 200 || email.length > 320 || message.length > 5000) {
    return { success: false, error: "One or more fields exceed the maximum length." };
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    await resend.emails.send({
      // PLACEHOLDER: confirm sender domain — must be verified in Resend
      from: "3B Consulting Website <noreply@3bconsulting.lu>",
      // PLACEHOLDER: confirm email
      to: ["contact@3bconsulting.lu"],
      replyTo: email,
      subject: `New enquiry from ${name} — ${company}`,
      text: [
        `Name: ${name}`,
        `Company: ${company}`,
        `Email: ${email}`,
        phone ? `Phone: ${phone}` : null,
        "",
        "Message:",
        message,
      ]
        .filter(Boolean)
        .join("\n"),
    });

    return { success: true };
  } catch (err) {
    console.error("Resend error:", err);
    return {
      success: false,
      error: "Failed to send your message. Please try again or email us directly.",
    };
  }
}

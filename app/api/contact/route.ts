import { NextResponse } from "next/server";
import { submitContactForm } from "@/app/contact/actions";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const formData = new FormData();
    for (const [key, value] of Object.entries(body)) {
      formData.append(key, String(value));
    }
    const result = await submitContactForm(formData);
    return NextResponse.json(result, { status: result.success ? 200 : 400 });
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request." },
      { status: 400 }
    );
  }
}

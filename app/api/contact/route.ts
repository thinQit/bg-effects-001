import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validators";

type ContactPayload = {
  fullName: string;
  email: string;
  phone?: string;
  topic: string;
  message: string;
};

function buildContactEmailText(payload: ContactPayload): string {
  return [
    "New Contact Form Submission",
    "",
    `Name: ${payload.fullName}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phone ?? "N/A"}`,
    `Topic: ${payload.topic}`,
    "",
    "Message:",
    payload.message,
  ].join("\n");
}

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = contactSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Invalid request data.",
          errors: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const payload = parsed.data;
    const providerKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL ?? "hello@osterianotte.com";
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL ?? "no-reply@osterianotte.com";

    if (providerKey) {
      // Placeholder for provider integration (e.g., Resend SDK)
      // Keep server-only handling and avoid exposing secrets.
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const emailText = buildContactEmailText(payload);
    } else {
      if (process.env.NODE_ENV !== "production") {
        console.log("[contact] submission", payload);
      }
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Message sent. We’ll get back to you shortly.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[api/contact] POST error", error);
    return NextResponse.json(
      {
        ok: false,
        message: "Something went wrong while sending your message.",
      },
      { status: 500 }
    );
  }
}

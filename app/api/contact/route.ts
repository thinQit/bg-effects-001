import { NextResponse } from "next/server";
import { contactSubmissionSchema } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSubmissionSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid contact form data.",
          errors: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const { fullName, email, phone, topic, message } = parsed.data;

    // TODO: Integrate with an email provider (e.g., Resend) using environment variables.
    // Example: process.env.RESEND_API_KEY
    console.info("Contact submission received", {
      fullName,
      email,
      phone: phone ?? null,
      topic,
      message,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        success: true,
        message:
          "Thanks for reaching out. Our team will get back to you within 24 hours.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("POST /api/contact error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong while submitting your message.",
      },
      { status: 500 }
    );
  }
}

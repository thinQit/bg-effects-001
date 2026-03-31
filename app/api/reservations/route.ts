import { NextResponse } from "next/server";
import { reservationSubmissionSchema } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = reservationSubmissionSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid reservation request data.",
          errors: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const {
      fullName,
      email,
      phone,
      partySize,
      date,
      time,
      occasion,
      notes,
    } = parsed.data;

    // TODO: Integrate with reservation providers (e.g., OpenTable/Tock webhook) via env vars.
    // Example: process.env.RESERVATION_WEBHOOK_URL
    console.info("Reservation request received", {
      fullName,
      email,
      phone,
      partySize,
      date,
      time,
      occasion: occasion ?? null,
      notes: notes ?? null,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        success: true,
        message:
          "Reservation request received. We'll confirm your table by email or text shortly.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("POST /api/reservations error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong while submitting your reservation.",
      },
      { status: 500 }
    );
  }
}

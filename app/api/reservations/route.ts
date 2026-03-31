import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { reservationSchema } from "@/lib/validators";

type ReservationPayload = {
  fullName: string;
  email: string;
  phone: string;
  partySize: number;
  date: string;
  time: string;
  occasion: string;
  dietaryNotes?: string;
  seatingPreference?: string;
};

function buildReservationEmailText(
  payload: ReservationPayload,
  referenceId: string
): string {
  return [
    "New Reservation Request",
    "",
    `Reference ID: ${referenceId}`,
    `Name: ${payload.fullName}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phone}`,
    `Party Size: ${payload.partySize}`,
    `Date: ${payload.date}`,
    `Time: ${payload.time}`,
    `Occasion: ${payload.occasion}`,
    `Seating Preference: ${payload.seatingPreference ?? "No preference"}`,
    `Dietary Notes: ${payload.dietaryNotes ?? "None"}`,
  ].join("\n");
}

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = reservationSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Invalid reservation data.",
          errors: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const payload = parsed.data;
    const referenceId = `RES-${randomUUID().slice(0, 8).toUpperCase()}`;

    const providerKey = process.env.RESEND_API_KEY;
    const toEmail =
      process.env.RESERVATION_TO_EMAIL ?? "reservations@osterianotte.com";
    const fromEmail =
      process.env.RESERVATION_FROM_EMAIL ?? "no-reply@osterianotte.com";

    if (providerKey) {
      // Placeholder for provider integration (e.g., Resend SDK)
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const emailText = buildReservationEmailText(payload, referenceId);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const metadata = { toEmail, fromEmail };
    } else {
      if (process.env.NODE_ENV !== "production") {
        console.log("[reservations] request", { referenceId, ...payload });
      }
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Reservation request received. We’ll confirm shortly—thank you.",
        referenceId,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[api/reservations] POST error", error);
    return NextResponse.json(
      {
        ok: false,
        message: "Unable to process reservation request at this time.",
      },
      { status: 500 }
    );
  }
}

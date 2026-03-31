import { z } from "zod";

const phoneRegex = /^[+()\-.\s0-9]{7,20}$/;

export const contactTopics = [
  "General question",
  "Private dining",
  "Press",
  "Dietary accommodations",
] as const;

export const reservationOccasions = [
  "Anniversary",
  "Birthday",
  "Date night",
  "Business dinner",
  "Other",
] as const;

export const contactSubmissionSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Full name is required.")
    .max(100, "Full name is too long."),
  email: z.string().trim().email("A valid email is required."),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, "Please enter a valid phone number.")
    .optional()
    .or(z.literal("")),
  topic: z.enum(contactTopics, {
    errorMap: () => ({ message: "Please select a valid topic." }),
  }),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(2000, "Message is too long."),
});

export const reservationSubmissionSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Full name is required.")
    .max(100, "Full name is too long."),
  email: z.string().trim().email("A valid email is required."),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, "Please enter a valid phone number."),
  partySize: z
    .number({
      invalid_type_error: "Party size must be a number.",
      required_error: "Party size is required.",
    })
    .int("Party size must be a whole number.")
    .min(1, "Party size must be at least 1.")
    .max(20, "For parties above 20, contact us directly."),
  date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format."),
  time: z
    .string()
    .trim()
    .regex(/^\d{2}:\d{2}$/, "Time must be in HH:MM format."),
  occasion: z
    .enum(reservationOccasions, {
      errorMap: () => ({ message: "Please select a valid occasion." }),
    })
    .optional(),
  notes: z
    .string()
    .trim()
    .max(1000, "Notes are too long.")
    .optional(),
});

export type ContactSubmissionInput = z.infer<typeof contactSubmissionSchema>;
export type ReservationSubmissionInput = z.infer<
  typeof reservationSubmissionSchema
>;

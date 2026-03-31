import { z } from "zod";

export const contactTopics = [
  "General Question",
  "Private Dining",
  "Press",
  "Dietary & Allergies",
  "Reservation Help",
] as const;

export const reservationOccasions = [
  "None",
  "Anniversary",
  "Birthday",
  "Date Night",
  "Business Dinner",
  "Celebration",
] as const;

export const seatingPreferences = [
  "No preference",
  "Dining room",
  "Quieter corner",
  "Near the bar",
] as const;

export const reservationTimeSlots = [
  "5:00pm",
  "5:30pm",
  "6:00pm",
  "6:30pm",
  "7:00pm",
  "7:30pm",
  "8:00pm",
  "8:30pm",
  "9:00pm",
  "9:30pm",
  "10:00pm",
] as const;

export const contactSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().min(7).max(30).optional(),
  topic: z.enum(contactTopics),
  message: z.string().trim().min(10).max(2000),
});

export const reservationSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().min(7).max(30),
  partySize: z.number().int().min(1).max(8),
  date: z.string().date(),
  time: z.enum(reservationTimeSlots),
  occasion: z.enum(reservationOccasions),
  dietaryNotes: z.string().trim().max(1000).optional(),
  seatingPreference: z.enum(seatingPreferences).optional(),
});

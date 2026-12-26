"use server";

import { redirect } from "next/navigation";
import { addBooking } from "@/data/bookings";

export async function bookSession(formData: FormData) {
  const agentId = formData.get("agentId");
  const therapyId = formData.get("therapyId");

  if (typeof agentId !== "string" || typeof therapyId !== "string") {
    throw new Error("Agent and therapy are required to book a session.");
  }

  addBooking(agentId, therapyId);
  redirect("/staff");
}

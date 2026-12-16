"use server";

import { headers } from "next/headers";
import { sendEnquiry } from "@/libs/enquiry";

export async function submitContactForm(formData) {
  const { error } = await sendEnquiry({
    name: formData.get("cfName"),
    email: formData.get("cfEmail"),
    phone: formData.get("cfPhone"),
    businessName: formData.get("cfBusinessName"),
    requirement: formData.get("cfSubject"),
    projectDescription: formData.get("cfMessage"),
    intent: "contact",
    website: formData.get("website"),
  }, await headers(), { legacyContact: true });
  return error ? { success: false, error } : { success: true };
}

import { NextResponse } from "next/server";
import { sendEnquiry } from "@/libs/enquiry";

export const runtime = "nodejs";

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const { status, error } = await sendEnquiry(body, request.headers);
  return NextResponse.json(error ? { error } : { ok: true }, { status });
}

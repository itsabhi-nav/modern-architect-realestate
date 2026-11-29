import { NextResponse } from "next/server";
import { budgets, limits, projectTypes, stages, timelines } from "@/lib/brief";

const required = ["name", "phone", "projectType", "stage", "location", "timeline"] as const;
const choices: Record<string, readonly string[]> = {
  projectType: projectTypes.map((item) => item.value),
  stage: stages,
  budget: ["", ...budgets],
  timeline: timelines,
};

function reply(message: string, status: number) {
  return NextResponse.json({ message }, { status });
}

export async function POST(request: Request) {
  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return reply("Please provide a valid brief.", 400);
  }
  if (!input || typeof input !== "object" || Array.isArray(input)) return reply("Please provide a valid brief.", 400);

  const record = input as Record<string, unknown>;
  if (typeof record.company === "string" && record.company.trim()) return NextResponse.json({ message: "Received." });

  const brief: Record<string, string> = {};
  for (const [field, limit] of Object.entries(limits)) {
    const raw = record[field];
    const value = typeof raw === "string" ? raw.trim() : "";
    if (raw !== undefined && typeof raw !== "string") return reply("Please check the brief and try again.", 400);
    if (value.length > limit) return reply("Please check the brief and try again.", 400);
    if ((required as readonly string[]).includes(field) && !value) return reply("Please complete the required fields.", 400);
    if (choices[field] && value && !choices[field].includes(value)) return reply("Please check your selections.", 400);
    brief[field] = value;
  }
  if (brief.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(brief.email)) return reply("Please check your email address.", 400);
  if (brief.phone.replace(/\D/g, "").length < 7) return reply("Please check your phone number.", 400);

  const endpoint = process.env.ENQUIRY_WEBHOOK_URL;
  if (!endpoint) {
    return reply("The studio’s enquiry inbox is not connected yet, so this brief was not sent. Copy it and share it through the Google listing.", 503);
  }

  try {
    const url = new URL(endpoint);
    if (url.protocol !== "https:") throw new Error("ENQUIRY_WEBHOOK_URL must use HTTPS");
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(brief),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) {
      console.error("Enquiry delivery failed with status", response.status);
      return reply("Your brief could not be delivered. Please try again shortly.", 502);
    }
    return NextResponse.json({ message: "Your brief has been sent." });
  } catch (error) {
    console.error("Enquiry delivery failed", error);
    return reply("Your brief could not be delivered. Please try again shortly.", 502);
  }
}

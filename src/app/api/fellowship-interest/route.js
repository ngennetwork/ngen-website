import { NextResponse } from "next/server";
import { DEFAULT_APPS_SCRIPT_URL } from "@/lib/appsScriptUrl";
import { validateFellowshipInterest } from "@/lib/fellowshipInterest";

export const runtime = "nodejs";

/**
 * Interest notes for the closed Global Fellowship.
 * Validates here, then forwards to the Apps Script web app as
 * formType "fellowshipInterest". A filled honeypot is treated as success
 * and is not forwarded. If the deployed script does not know this form
 * type yet, the family is asked to email info@ instead.
 */
export async function POST(request) {
  if (!originAllowed(request)) {
    return NextResponse.json({ ok: false, error: "unavailable" }, { status: 403 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "unavailable" }, { status: 400 });
  }

  if (String(body?.company || "").trim()) {
    return NextResponse.json({ ok: true });
  }

  const parsed = validateFellowshipInterest(body || {});
  if (!parsed.ok) {
    return NextResponse.json({ ok: false, error: "invalid", fields: parsed.fields }, { status: 400 });
  }

  const url = process.env.APPS_SCRIPT_URL || process.env.NEXT_PUBLIC_APPS_SCRIPT_URL || DEFAULT_APPS_SCRIPT_URL;
  if (!url) {
    return NextResponse.json({ ok: false, error: "unavailable" }, { status: 503 });
  }

  try {
    const data = await postToAppsScript(url, { formType: "fellowshipInterest", ...parsed.value });
    if (!data || data.ok !== true) {
      return NextResponse.json({ ok: false, error: "unavailable" }, { status: 503 });
    }
  } catch {
    return NextResponse.json({ ok: false, error: "unavailable" }, { status: 503 });
  }

  return NextResponse.json({ ok: true });
}

function originAllowed(request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

async function postToAppsScript(url, payload) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload),
    redirect: "follow",
    signal: AbortSignal.timeout(20000),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok && !data) {
    throw new Error(`Status ${res.status}`);
  }
  return data;
}

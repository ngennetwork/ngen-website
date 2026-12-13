import { normalizeFellowshipLang } from "@/content/site";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** A short token: letters, numbers, dashes, and underscores, or "direct". */
export function sanitizeFellowshipSource(value) {
  const clean = String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, "")
    .slice(0, 40);
  return clean || "direct";
}

/**
 * Server checks for the closed-program interest form.
 * Field keys match the form. Messages stay in the locale files.
 */
export function validateFellowshipInterest(input) {
  const fields = {};
  const parentName = String(input?.parentName || "").trim();
  const parentEmail = String(input?.parentEmail || "").trim();
  const grade = String(input?.grade || "").trim();
  const school = String(input?.school || "").trim();
  const message = String(input?.message || "").trim();

  if (parentName.length < 2 || parentName.length > 120) fields.parentName = true;
  if (!EMAIL.test(parentEmail) || parentEmail.length > 200) fields.parentEmail = true;
  if (grade.length < 1 || grade.length > 40) fields.grade = true;
  if (school.length > 160) fields.school = true;
  if (message.length > 2000) fields.message = true;

  if (Object.keys(fields).length) return { ok: false, fields };

  return {
    ok: true,
    value: {
      parentName,
      parentEmail,
      grade,
      school,
      message,
      language: normalizeFellowshipLang(input?.language),
      page: "/global-fellowship",
      source: sanitizeFellowshipSource(input?.source),
    },
  };
}

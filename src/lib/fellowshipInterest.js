import { normalizeFellowshipLang } from "@/content/site";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

  const page = input?.page === "/startup-challenge" ? "/startup-challenge" : "/global-fellowship";
  return {
    ok: true,
    value: {
      parentName,
      parentEmail,
      grade,
      school,
      message,
      language: normalizeFellowshipLang(input?.language),
      page,
    },
  };
}

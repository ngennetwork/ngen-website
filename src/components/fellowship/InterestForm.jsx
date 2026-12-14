"use client";

import { useState } from "react";
import { site } from "@/content/site";

const FIELD =
  "mt-1.5 w-full min-h-11 rounded-[var(--radius-btn)] bg-[#fbfaf7] px-3 text-base text-[#151815] ring-1 ring-[#151815]/12 outline-none placeholder:text-[#5d625d] focus:ring-[#151815]";
// Native select arrows ignore padding in Safari. A painted chevron sits
// 0.75rem from the right edge, the same inset as the fields' left text padding.
const GRADE_CHEVRON =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8' fill='none'%3E%3Cpath d='M1 1.5 6 6.5 11 1.5' stroke='%23151815' stroke-width='1.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")";

/**
 * The interest note under the closed-program headline. Submits to
 * /api/fellowship-interest. A thank-you replaces the fields. If the
 * Apps Script has not been redeployed, the family is pointed at email.
 */
export default function InterestForm({ copy, lang, page, source }) {
  const [status, setStatus] = useState("idle");
  const [fields, setFields] = useState({});
  const [company, setCompany] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const payload = {
      parentName: form.get("parentName"),
      parentEmail: form.get("parentEmail"),
      grade: form.get("grade"),
      school: form.get("school"),
      message: form.get("message"),
      company,
      language: lang,
      page,
      source: form.get("source") || source,
    };

    setStatus("loading");
    setFields({});
    try {
      const res = await fetch("/api/fellowship-interest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.ok) {
        setStatus("success");
        return;
      }
      if (data?.error === "invalid" && data.fields) {
        setStatus("idle");
        setFields(data.fields);
        return;
      }
      setStatus("unavailable");
    } catch {
      setStatus("unavailable");
    }
  }

  if (status === "success") {
    return (
      <p role="status" className="text-lead text-[#fbfaf7]">
        {copy.thanks}
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full text-left">
      <input type="hidden" name="source" value={source} />
      <div className="absolute -left-[9999px] h-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="fellowship-company">Company</label>
        <input
          id="fellowship-company"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          value={company}
          onChange={(event) => setCompany(event.target.value)}
        />
      </div>
      <Field
        id="fellowship-parent-name"
        name="parentName"
        label={copy.parentName}
        autoComplete="name"
        error={fields.parentName && copy.errors.parentName}
      />
      <Field
        id="fellowship-parent-email"
        name="parentEmail"
        type="email"
        label={copy.parentEmail}
        autoComplete="email"
        error={fields.parentEmail && copy.errors.parentEmail}
      />
      <div className="mb-4">
        <label htmlFor="fellowship-grade" className="text-small text-[#fbfaf7]/80">
          {copy.grade}
        </label>
        <select
          id="fellowship-grade"
          name="grade"
          defaultValue=""
          aria-invalid={fields.grade ? true : undefined}
          aria-describedby={fields.grade ? "fellowship-grade-error" : undefined}
          className={`${FIELD} appearance-none bg-[length:0.75rem_0.5rem] bg-no-repeat pr-9 [background-position:right_0.75rem_center]`}
          style={{ backgroundImage: GRADE_CHEVRON }}
        >
          <option value="" disabled>
            {copy.grade}
          </option>
          {copy.grades.map((grade) => (
            <option key={grade.value} value={grade.value}>
              {grade.label}
            </option>
          ))}
        </select>
        {fields.grade ? (
          <p id="fellowship-grade-error" className="mt-1.5 text-small text-[#f6d7c8]">
            {copy.errors.grade}
          </p>
        ) : null}
      </div>
      <Field
        id="fellowship-school"
        name="school"
        label={copy.school}
        optional={copy.optional}
        autoComplete="organization"
        error={fields.school && copy.errors.school}
      />
      <Field
        id="fellowship-message"
        name="message"
        label={copy.message}
        optional={copy.optional}
        multiline
        error={fields.message && copy.errors.message}
      />
      <button type="submit" disabled={status === "loading"} className="btn mt-2 w-full bg-[#fbfaf7] text-[#151815] hover:bg-white disabled:opacity-60">
        {status === "loading" ? copy.sending : copy.submit}
      </button>
      {status === "unavailable" && (
        <p role="alert" className="mt-4 text-small text-[#fbfaf7]/80">
          {copy.unavailable.split("info@ngennetwork.org")[0]}
          <a href={`mailto:${site.email}`} className="link">
            {site.email}
          </a>
          {copy.unavailable.split("info@ngennetwork.org")[1]}
        </p>
      )}
    </form>
  );
}

function Field({ id, name, label, optional, type = "text", autoComplete, multiline, error }) {
  const inputProps = {
    id,
    name,
    autoComplete,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-error` : undefined,
    className: FIELD,
  };
  return (
    <div className="mb-4">
      <label htmlFor={id} className="text-small text-[#fbfaf7]/80">
        {label}
        {optional ? <span className="text-[#fbfaf7]/55"> ({optional})</span> : null}
      </label>
      {multiline ? <textarea {...inputProps} rows={4} className={`${FIELD} min-h-28 py-2`} /> : <input {...inputProps} type={type} />}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-small text-[#f6d7c8]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

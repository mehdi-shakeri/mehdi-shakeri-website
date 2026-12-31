"use client";

import { useState, type FormEvent } from "react";
import { joinRoles, maxResumeBytes } from "@/lib/join";
import { site } from "@/lib/site";

type Status = "idle" | "sending" | "sent";

export default function JoinForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const resume = data.get("resume");
    if (resume instanceof File && resume.size > maxResumeBytes) {
      setError("Your resume is larger than 4 MB. Please choose a smaller PDF.");
      return;
    }

    setError("");
    setStatus("sending");
    try {
      const response = await fetch("/api/join", { method: "POST", body: data });
      if (response.ok) {
        setStatus("sent");
        return;
      }
      const result = await response.json().catch(() => null);
      setError(
        result?.error ??
          `Your registration was not sent. Please email ${site.email}.`,
      );
    } catch {
      setError("Could not connect. Check your internet and try again.");
    }
    setStatus("idle");
  }

  if (status === "sent") {
    return (
      <div className="about-card join-form" role="status">
        <h2>Thank you, I received your resume.</h2>
        <p>I will contact you by email if there is a good match.</p>
      </div>
    );
  }

  return (
    <form className="about-card join-form" onSubmit={submit}>
      <label>
        Full name
        <input name="name" autoComplete="name" maxLength={100} required />
      </label>

      <label>
        Email
        <input
          name="email"
          type="email"
          autoComplete="email"
          maxLength={200}
          required
        />
      </label>

      <label>
        I am a
        <select name="role" defaultValue="" required>
          <option value="" disabled>
            Choose one
          </option>
          {joinRoles.map((role) => (
            <option key={role}>{role}</option>
          ))}
        </select>
      </label>

      <label>
        Field or skills
        <input name="field" maxLength={200} required />
      </label>

      <label className="join-wide">
        Message (optional)
        <textarea name="message" rows={5} maxLength={3000} />
      </label>

      <label className="join-wide">
        Resume (PDF, up to 4 MB)
        <input name="resume" type="file" accept="application/pdf,.pdf" required />
      </label>

      {/* Hidden from people; automated spam tends to fill it in. */}
      <div className="join-trap" aria-hidden="true">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <label className="join-wide join-consent">
        <input name="consent" type="checkbox" value="yes" required />
        <span>
          I agree that Mehdi Shakeri may keep my details and resume to contact
          me. I can ask for them to be deleted at any time.
        </span>
      </label>

      {error && (
        <p className="join-wide join-error" role="alert">
          {error}
        </p>
      )}

      <button className="button" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Register"}
      </button>
    </form>
  );
}

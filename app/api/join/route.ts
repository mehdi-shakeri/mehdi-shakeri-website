import { joinRoles, maxResumeBytes } from "@/lib/join";
import { site } from "@/lib/site";

function fail(status: number, error: string) {
  return Response.json({ error }, { status });
}

/** Emails a registration and its resume to the site owner. Nothing is stored. */
export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return fail(
      503,
      `Registration is not open yet. Please email your resume to ${site.email}.`,
    );
  }

  // Allow some room for the other fields, and refuse anything clearly larger.
  const length = Number(request.headers.get("content-length"));
  if (length > maxResumeBytes + 100_000) {
    return fail(413, "Your resume is larger than 4 MB.");
  }

  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return fail(400, "The form could not be read. Please try again.");
  }

  const text = (name: string, max: number) => {
    const value = data.get(name);
    return typeof value === "string" ? value.trim().slice(0, max) : "";
  };

  // Pretend success so that spam programs do not try again.
  if (text("website", 10)) return Response.json({ ok: true });

  const name = text("name", 100).replace(/\s+/g, " ");
  const email = text("email", 200);
  const role = text("role", 50);
  const field = text("field", 200);
  const message = text("message", 3000);
  const resume = data.get("resume");

  if (!name || !field || !joinRoles.includes(role)) {
    return fail(400, "Please fill in all required fields.");
  }
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) {
    return fail(400, "Please enter a valid email address.");
  }
  if (text("consent", 5) !== "yes") {
    return fail(400, "Please agree to the use of your details.");
  }
  if (!(resume instanceof File) || resume.size === 0) {
    return fail(400, "Please attach your resume.");
  }
  if (resume.size > maxResumeBytes) {
    return fail(413, "Your resume is larger than 4 MB.");
  }
  const file = Buffer.from(await resume.arrayBuffer());
  if (file.subarray(0, 5).toString("latin1") !== "%PDF-") {
    return fail(400, "Your resume must be a PDF file.");
  }

  const fileName = name.replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from:
          process.env.JOIN_EMAIL_FROM ||
          "Website registration <onboarding@resend.dev>",
        to: [site.email],
        reply_to: email,
        subject: `New registration: ${name}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Role: ${role}`,
          `Field or skills: ${field}`,
          "",
          message || "(No message)",
        ].join("\n"),
        attachments: [
          {
            filename: `resume-${fileName || "applicant"}.pdf`,
            content: file.toString("base64"),
          },
        ],
      }),
      signal: AbortSignal.timeout(20_000),
    });
    if (!response.ok) throw new Error(`Email service: ${response.status}`);
  } catch (error) {
    // Logs the reason only, never the applicant's details.
    console.error("Registration email failed:", (error as Error).message);
    return fail(
      502,
      `Your registration was not sent. Please email your resume to ${site.email}.`,
    );
  }

  return Response.json({ ok: true });
}

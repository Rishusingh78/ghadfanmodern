import { NextResponse } from "next/server";
import { companyEmail } from "@/lib/company";

const services = new Set([
  "Prefabricated steel structures",
  "Pipeline fabrication & installation",
  "Oil refinery support works",
  "Industrial unit solutions",
  "Other industrial enquiry"
]);

const rateLimitWindowMs = 10 * 60 * 1000;
const rateLimitMaxSubmissions = 5;
const submissionWindows = new Map<string, { count: number; resetAt: number }>();
let rateLimitChecks = 0;

function isRateLimited(clientAddress: string, now: number) {
  const currentWindow = submissionWindows.get(clientAddress);
  if (!currentWindow || currentWindow.resetAt <= now) {
    submissionWindows.set(clientAddress, {
      count: 1,
      resetAt: now + rateLimitWindowMs
    });
    return 0;
  }

  if (currentWindow.count >= rateLimitMaxSubmissions) {
    return Math.ceil((currentWindow.resetAt - now) / 1000);
  }

  currentWindow.count += 1;
  return 0;
}

function clearExpiredWindows(now: number) {
  for (const [address, window] of submissionWindows) {
    if (window.resetAt <= now) submissionWindows.delete(address);
  }

  while (submissionWindows.size > 2000) {
    const oldestAddress = submissionWindows.keys().next().value;
    if (!oldestAddress) break;
    submissionWindows.delete(oldestAddress);
  }
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "\"": "&quot;",
      "'": "&#39;"
    };
    return entities[character];
  });
}

export async function POST(request: Request) {
  const forwardedAddress = request.headers.get("x-real-ip")
    ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
    ?? "unknown";
  const now = Date.now();
  const retryAfter = isRateLimited(forwardedAddress, now);
  rateLimitChecks += 1;
  if (rateLimitChecks % 100 === 0 || submissionWindows.size > 2000) {
    clearExpiredWindows(now);
  }
  if (retryAfter > 0) {
    return NextResponse.json(
      { message: "Too many enquiries were submitted. Please try again later." },
      { status: 429, headers: { "Retry-After": String(retryAfter) } }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json({ message: "Please submit a valid form." }, { status: 400 });
    }
  } catch {
    return NextResponse.json({ message: "Please submit a valid form." }, { status: 400 });
  }

  const fields = body as Record<string, unknown>;
  const name = typeof fields.name === "string" ? fields.name.trim() : "";
  const company = typeof fields.company === "string" ? fields.company.trim() : "";
  const email = typeof fields.email === "string" ? fields.email.trim() : "";
  const phone = typeof fields.phone === "string" ? fields.phone.trim() : "";
  const service = typeof fields.service === "string" ? fields.service.trim() : "";
  const subject = typeof fields.subject === "string"
    ? fields.subject.trim().replace(/[\r\n]+/g, " ")
    : "";
  const details = typeof fields.details === "string" ? fields.details.trim() : "";

  if (
    !name ||
    name.length > 120 ||
    (fields.company !== undefined && typeof fields.company !== "string") ||
    company.length > 160 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 254 ||
    !phone ||
    phone.length > 40 ||
    !services.has(service) ||
    !subject ||
    subject.length > 180 ||
    !details ||
    details.length > 5000
  ) {
    return NextResponse.json(
      { message: "Check the required fields and try again." },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim() || companyEmail;
  if (!apiKey || !from) {
    return NextResponse.json(
      { message: "Email delivery is not configured yet. Please call us directly." },
      { status: 503 }
    );
  }

  let upstream: Response;
  try {
    const escaped = {
      name: escapeHtml(name),
      company: escapeHtml(company || "Not provided"),
      email: escapeHtml(email),
      phone: escapeHtml(phone),
      service: escapeHtml(service),
      subject: escapeHtml(subject),
      details: escapeHtml(details)
    };
    const text = [
      "New website enquiry",
      "",
      `Full name: ${name}`,
      `Email address: ${email}`,
      `Phone number: ${phone}`,
      `Company name: ${company || "Not provided"}`,
      `Service interested in: ${service}`,
      `Subject: ${subject}`,
      "",
      "Project details:",
      details,
      "",
      `Submitted: ${new Date(now).toISOString()}`
    ].join("\n");
    const html = `
      <h2>New website enquiry</h2>
      <table cellpadding="8" cellspacing="0" style="border-collapse:collapse;text-align:left">
        <tr><th>Full name</th><td>${escaped.name}</td></tr>
        <tr><th>Email address</th><td>${escaped.email}</td></tr>
        <tr><th>Phone number</th><td>${escaped.phone}</td></tr>
        <tr><th>Company name</th><td>${escaped.company}</td></tr>
        <tr><th>Service interested in</th><td>${escaped.service}</td></tr>
        <tr><th>Subject</th><td>${escaped.subject}</td></tr>
      </table>
      <h3>Project details</h3>
      <p style="white-space:pre-wrap">${escaped.details}</p>
      <p style="color:#667586;font-size:12px">Submitted ${new Date(now).toISOString()}</p>
    `;

    upstream = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Website enquiry: ${subject}`,
        text,
        html
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10000)
    });
  } catch (error) {
    console.error("Could not send the website enquiry to Resend.", error);
    return NextResponse.json(
      { message: "We couldn't reach the enquiry service. Please call us directly." },
      { status: 502 }
    );
  }

  if (!upstream.ok) {
    const errorDetails = (await upstream.text()).slice(0, 500);
    console.error(`Resend returned HTTP ${upstream.status}: ${errorDetails}`);
    return NextResponse.json(
      { message: "We couldn't send your message. Please call us directly." },
      { status: 502 }
    );
  }

  return NextResponse.json({ message: "Thank you. Your enquiry has been sent." });
}

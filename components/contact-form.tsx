"use client";

import { ArrowRight, Check } from "lucide-react";
import { useState, type FormEvent } from "react";

const serviceOptions = [
  "Prefabricated steel structures",
  "Pipeline fabrication & installation",
  "Oil refinery support works",
  "Industrial unit solutions",
  "Other industrial enquiry"
];

export default function ContactForm() {
  const [formState, setFormState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [formMessage, setFormMessage] = useState("");

  async function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormState("loading");
    setFormMessage("");

    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values)
      });
      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        setFormState("error");
        setFormMessage(result.message ?? "We couldn't send your message. Please try again.");
        return;
      }

      setFormState("success");
      setFormMessage(result.message ?? "Your message has been sent.");
      form.reset();
    } catch {
      setFormState("error");
      setFormMessage("A connection error occurred. Please call us directly.");
    }
  }

  return (
    <form className="contact-form" onSubmit={submitEnquiry}>
      <div className="form-heading">
        <div>
          <span className="eyebrow">Project enquiry</span>
          <h2>How can we help?</h2>
        </div>
        <span className="form-required">* Required fields</span>
      </div>
      <div className="form-grid">
        <label>
          Full name <span>*</span>
          <input name="name" autoComplete="name" required maxLength={120} placeholder="Your name" />
        </label>
        <label>
          Company name
          <input name="company" autoComplete="organization" maxLength={160} placeholder="Company (optional)" />
        </label>
        <label>
          Email address <span>*</span>
          <input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@company.com" />
        </label>
        <label>
          Phone number <span>*</span>
          <input name="phone" type="tel" autoComplete="tel" required maxLength={40} placeholder="+968" />
        </label>
        <label className="form-full">
          Service interested in <span>*</span>
          <select name="service" required defaultValue="">
            <option value="" disabled>Select a service</option>
            {serviceOptions.map((service) => <option key={service} value={service}>{service}</option>)}
          </select>
        </label>
        <label className="form-full">
          Subject <span>*</span>
          <input
            name="subject"
            required
            maxLength={180}
            placeholder="Briefly describe your enquiry"
          />
        </label>
        <label className="form-full">
          Project details <span>*</span>
          <textarea
            name="details"
            required
            maxLength={5000}
            rows={5}
            placeholder="Tell us briefly about your project or requirements."
          />
        </label>
      </div>
      <div className="form-submit-row">
        <p>By submitting, you agree to be contacted about your enquiry.</p>
        <button className="button button-blue" type="submit" disabled={formState === "loading"}>
          {formState === "loading" ? "Sending..." : "Send Enquiry"}
          {formState === "loading" ? <span className="button-spinner" /> : <ArrowRight size={16} />}
        </button>
      </div>
      {formMessage && (
        <p
          className={`form-message ${formState === "success" ? "message-success" : "message-error"}`}
          role={formState === "error" ? "alert" : "status"}
        >
          {formState === "success" && <Check size={16} />}
          {formMessage}
        </p>
      )}
    </form>
  );
}

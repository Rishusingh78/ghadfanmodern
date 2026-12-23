import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin, Phone, UserRound } from "lucide-react";
import ContactForm from "@/components/contact-form";
import PageBanner from "@/components/page-banner";
import Reveal from "@/components/reveal";
import {
  companyEmail,
  companyPhone,
  companyPhoneLink,
  contactDesignation,
  contactPerson
} from "@/lib/company";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Ghadfan Modern Trad. Projects Asstd. in Sohar, Oman about industrial project requirements."
};

export default function ContactPage() {
  const formConfigured = Boolean(
    process.env.RESEND_API_KEY?.trim() && process.env.CONTACT_FROM_EMAIL?.trim()
  );

  return (
    <main>
      <PageBanner
        eyebrow="Contact Ghadfan Modern"
        title="Let’s talk about your industrial project."
        description="Reach our team in Sohar, Oman, or send an enquiry using the form below."
      />
      <section className="section contact-page-section">
        <div className="container contact-grid">
          <Reveal className="contact-copy">
            <span className="eyebrow"><span /> Company Information</span>
            <h2 className="section-title">Get in touch with our team.</h2>
            <p className="body-copy">
              For project enquiries, call our team or use the form to share your requirements.
            </p>
            <div className="contact-details">
              <a className="contact-detail" href={companyPhoneLink}>
                <span className="contact-detail-icon"><Phone size={19} /></span>
                <span><small>Phone</small><strong>{companyPhone}</strong></span>
                <ArrowUpRight size={16} />
              </a>
              <a className="contact-detail" href={`mailto:${companyEmail}`}>
                <span className="contact-detail-icon"><Mail size={19} /></span>
                <span><small>Email</small><strong>{companyEmail}</strong></span>
                <ArrowUpRight size={16} />
              </a>
              <div className="contact-detail">
                <span className="contact-detail-icon"><UserRound size={19} /></span>
                <span>
                  <small>Contact person</small>
                  <strong>{contactPerson}<br />{contactDesignation}</strong>
                </span>
              </div>
              <div className="contact-detail">
                <span className="contact-detail-icon"><MapPin size={19} /></span>
                <span>
                  <small>Location</small>
                  <strong>Sohar, Sultanate of Oman<br />P.O. Box 336, Postal Code 325</strong>
                </span>
              </div>
            </div>
          </Reveal>
          <Reveal className="contact-form-wrap" delay={0.08}>
            {!formConfigured && (
              <p className="form-integration-note" role="note">
                Email delivery is not configured yet. Please call us directly if you need
                an immediate response.
              </p>
            )}
            <ContactForm />
          </Reveal>
        </div>
      </section>
      <section className="map-section">
        <div className="container map-heading">
          <span className="eyebrow"><span /> Our Location</span>
          <h2 className="section-title">Sohar, Sultanate of Oman</h2>
        </div>
        <div className="map-frame">
          <iframe
            title="Map showing Sohar, Oman"
            src="https://maps.google.com/maps?q=Sohar%2C%20Oman&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </main>
  );
}

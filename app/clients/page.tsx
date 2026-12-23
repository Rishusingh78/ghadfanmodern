import type { Metadata } from "next";
import ClientPortfolio from "@/components/client-portfolio";
import PageBanner from "@/components/page-banner";

export const metadata: Metadata = {
  title: "Our Clients",
  description:
    "Explore Ghadfan Modern's client portfolio and industry relationships in Sohar, Oman."
};

export default function ClientsPage() {
  return (
    <main>
      <PageBanner
        eyebrow="Client Portfolio"
        title="Our Clients"
        description="Building Professional Relationships Through Industrial Solutions"
      />
      <section className="client-section clients-page-section">
        <div className="container">
          <ClientPortfolio />
        </div>
      </section>
    </main>
  );
}

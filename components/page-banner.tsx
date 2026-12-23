import Image from "next/image";

export default function PageBanner({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-banner">
      <Image
        src="/images/refinery-home-hero.png"
        alt=""
        fill
        sizes="100vw"
        className="cover-image"
      />
      <div className="page-banner-overlay" />
      <div className="container page-banner-content">
        <span className="hero-kicker"><span className="kicker-line" />{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Mail, Menu, Phone, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { companyEmail, companyPhone, companyPhoneLink } from "@/lib/company";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Clients", href: "/clients" },
  { label: "Contact Us", href: "/contact" }
];

function Brand({ eager = false }: { eager?: boolean }) {
  return (
    <Link
      className="brand brand-inverse"
      href="/"
      aria-label="Ghadfan Modern home"
    >
      <Image
        src="/assets/ghadfan-modern-logo.svg"
        alt="Ghadfan Modern Trad. Projects Asstd."
        width={520}
        height={110}
        loading={eager ? "eager" : "lazy"}
        sizes={eager
          ? "(max-width: 420px) 146px, (max-width: 860px) 160px, 206px"
          : "240px"}
        className="brand-logo"
      />
    </Link>
  );
}

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    function updateScrollState() {
      setIsScrolled(window.scrollY > 12);
    }

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <motion.header
        className={`site-header${isScrolled ? " is-scrolled" : ""}`}
        initial={reduceMotion ? false : { opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.35, ease: "easeOut" }}
      >
        <div className="container nav-container">
          <Brand eager />
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
          <nav
            id="main-navigation"
            className={`main-nav ${menuOpen ? "nav-open" : ""}`}
            aria-label="Main navigation"
          >
            {navigation.map(({ label, href }) => {
              const active = pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  onClick={closeMenu}
                >
                  {label}
                </Link>
              );
            })}
            <Link className="button button-blue nav-quote" href="/contact" onClick={closeMenu}>
              Get a Quote <ArrowUpRight size={16} />
            </Link>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={pathname}
          initial={reduceMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
          transition={{ duration: reduceMotion ? 0 : 0.18, ease: "easeOut" }}
        >
          {children}
        </motion.div>
      </AnimatePresence>

      <footer className="footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand-column">
              <Brand />
              <p>
                Industrial project support in Sohar, Oman, with a focus on prefabricated
                steel structures and pipeline systems.
              </p>
              <a href={companyPhoneLink} className="footer-phone">
                <Phone size={15} /> {companyPhone}
              </a>
              <a href={`mailto:${companyEmail}`} className="footer-email">
                <Mail size={15} /> {companyEmail}
              </a>
            </div>
            <div className="footer-column">
              <h3>Explore</h3>
              {navigation.map(({ label, href }) => <Link key={href} href={href}>{label}</Link>)}
            </div>
            <div className="footer-column footer-location">
              <h3>Find Us</h3>
              <p>P.O. Box 336<br />Postal Code 325<br />Sohar, Sultanate of Oman</p>
              <a href="https://maps.google.com/?q=Sohar%2C+Oman" target="_blank" rel="noreferrer">
                Sohar, Oman <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Ghadfan Modern Trad. Projects Asstd. All rights reserved.</span>
            <span className="footer-tagline">Engineering Industrial Excellence.</span>
            <Link href="/">Back to Home <ArrowUpRight size={14} /></Link>
          </div>
        </div>
      </footer>
    </>
  );
}

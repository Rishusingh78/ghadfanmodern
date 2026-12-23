"use client";

import Image from "next/image";
import { useEffect, useRef, useSyncExternalStore, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";

const dismissalKey = "ghadfan-welcome-dismissed";
const subscribers = new Set<() => void>();
let dismissedInMemory = false;

function subscribeToDismissal(callback: () => void) {
  subscribers.add(callback);
  return () => {
    subscribers.delete(callback);
  };
}

function getDismissalSnapshot() {
  try {
    return dismissedInMemory || window.sessionStorage.getItem(dismissalKey) === "true";
  } catch (error) {
    console.warn("Could not read the welcome popup session state.", error);
    return dismissedInMemory;
  }
}

function getServerDismissalSnapshot() {
  return false;
}

export default function WelcomePopup() {
  const isOpen = !useSyncExternalStore(
    subscribeToDismissal,
    getDismissalSnapshot,
    getServerDismissalSnapshot
  );
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      if (previousFocus && previousFocus !== document.body && previousFocus.isConnected) {
        previousFocus.focus();
      } else {
        document.getElementById("home-title")?.focus();
      }
    };
  }, [isOpen]);

  function dismiss() {
    dismissedInMemory = true;
    try {
      window.sessionStorage.setItem(dismissalKey, "true");
    } catch (error) {
      console.warn("Could not save the welcome popup session state.", error);
    }
    subscribers.forEach((subscriber) => subscriber());
  }

  function handleDialogKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      dismiss();
      return;
    }
    if (event.key !== "Tab") return;
    const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    if (!focusable?.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="welcome-backdrop"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.22 }}
        >
          <motion.section
            ref={dialogRef}
            className="welcome-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="welcome-title"
            aria-describedby="welcome-description"
            tabIndex={-1}
            initial={reduceMotion ? false : { opacity: 0, scale: 0.97, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, scale: 0.98, y: 8 }}
            transition={{ duration: reduceMotion ? 0 : 0.28, ease: "easeOut" }}
            onKeyDown={handleDialogKeyDown}
          >
            <button
              ref={closeButtonRef}
              className="welcome-close"
              type="button"
              aria-label="Close welcome dialog"
              onClick={dismiss}
            >
              <X size={20} />
            </button>
            <div className="welcome-logo-panel">
              <Image
                src="/assets/ghadfan-modern-logo.svg"
                alt="Ghadfan Modern Trad. Projects Asstd."
                width={520}
                height={110}
                className="welcome-logo"
              />
            </div>
            <span className="welcome-eyebrow">Industrial project support in Oman</span>
            <h2 id="welcome-title">Welcome to Ghadfan Modern</h2>
            <p className="welcome-subtitle">
              Industrial Solutions Built on Strength &amp; Reliability
            </p>
            <p id="welcome-description" className="welcome-description">
              Discover our industrial services and project support solutions in Sohar, Oman.
            </p>
            <button className="button button-gold welcome-action" type="button" onClick={dismiss}>
              Explore Our Website
            </button>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

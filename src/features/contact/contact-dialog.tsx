"use client";

import { useEffect, useId, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { EnquiryForm } from "./enquiry-form";
import styles from "./contact-dialog.module.css";

export function ContactDialog({ children, onOpen }: { children: ReactNode; onOpen: () => void }) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (!active) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.showModal();
    return () => { document.body.style.overflow = previous; };
  }, [active]);

  function openContact(event: MouseEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = event.target;
    if (!(target instanceof Element)) return;
    const trigger = target.closest<HTMLElement>("[data-contact-trigger]");
    const link = target.closest<HTMLAnchorElement>("a[href]");
    if (!trigger) {
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== "/contact") return;
    }
    event.preventDefault();
    event.stopPropagation();
    opener.current = trigger ?? link;
    onOpen();
    setClosing(false);
    setActive(true);
  }

  function finishClose() {
    dialog.current?.close();
    setActive(false);
    setClosing(false);
    opener.current?.focus({ preventScroll: true });
  }

  return <div onClickCapture={openContact}>
    {children}
    {active && <dialog ref={dialog} className={styles.dialog} data-closing={closing} aria-labelledby={`${id}-title`} aria-describedby={`${id}-description`}
      onCancel={(event) => { event.preventDefault(); setClosing(true); }}
      onClick={(event) => { if (event.target === event.currentTarget) setClosing(true); }}
      onAnimationEnd={(event) => { if (closing && event.target === event.currentTarget) finishClose(); }}>
      <div className={styles.panel}>
        <button type="button" className={styles.close} onClick={() => setClosing(true)} aria-label="Close contact form" autoFocus>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.5" /></svg>
        </button>
        <header className={styles.introduction}>
          <h2 id={`${id}-title`}>Let’s talk about care</h2>
          <p id={`${id}-description`}>Tell us what matters to you and your family. Share your questions or the support you’re looking for using the form below.</p>
        </header>
        <EnquiryForm className={styles.form} showHeading={false} />
      </div>
    </dialog>}
  </div>;
}

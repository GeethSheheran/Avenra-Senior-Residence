"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { ContactDialog } from "@/features/contact/contact-dialog";
import { SiteHeader } from "./site-header";
import { NavigationPanel } from "./navigation-panel";

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}
const getScrolled = () => window.scrollY > 32;
const getServerScrolled = () => false;

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const scrolled = useSyncExternalStore(subscribeToScroll, getScrolled, getServerScrolled);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [open]);

  function closeMenu() {
    setOpen(false);
    toggleRef.current?.focus({ preventScroll: true });
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!open) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeMenu();
    }
    if (event.key !== "Tab") return;
    const controls = Array.from(shellRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex="0"]') ?? [])
      .filter((element) => !element.closest("[inert]") && element.getClientRects().length > 0);
    const first = controls[0];
    const last = controls.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault(); last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault(); first?.focus();
    }
  }

  return (
    <ContactDialog onOpen={() => setOpen(false)}>
    <div ref={shellRef} onKeyDown={handleKeyDown} role={open ? "dialog" : undefined} aria-modal={open || undefined} aria-label={open ? "Site navigation" : undefined}>
      <SiteHeader open={open} scrolled={scrolled || pathname !== "/"} onToggle={() => setOpen((value) => !value)} onClose={closeMenu} toggleRef={toggleRef} />
      <NavigationPanel open={open} onClose={closeMenu} />
      <div inert={open}>{children}</div>
    </div>
    </ContactDialog>
  );
}

"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { careServices } from "@/features/services/content";
import styles from "./enquiry-form.module.css";

const options = ["General enquiry", "Arrange a visit", ...careServices.map((service) => service.title)];

export function ServiceSelect() {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(0);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const search = useRef({ text: "", time: 0 });

  useEffect(() => {
    if (!open) return;
    function closeOutside(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);

  useEffect(() => {
    if (open) document.getElementById(`${id}-option-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active, open, id]);

  function choose(index: number) {
    setSelected(index);
    setActive(index);
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "Tab") { setOpen(false); return; }
    if (event.key === "Escape") { event.preventDefault(); setOpen(false); return; }
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (open) choose(active);
      else { setActive(selected); setOpen(true); }
    } else if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
      event.preventDefault();
      setOpen(true);
      setActive(event.key === "Home" ? 0 : event.key === "End" ? options.length - 1 : Math.max(0, Math.min(options.length - 1, (open ? active : selected) + (event.key === "ArrowDown" ? 1 : -1))));
    } else if (event.key.length === 1) {
      event.preventDefault();
      const now = Date.now();
      search.current = { text: (now - search.current.time < 600 ? search.current.text : "") + event.key.toLowerCase(), time: now };
      const index = options.findIndex((option) => option.toLowerCase().startsWith(search.current.text));
      if (index >= 0) { setOpen(true); setActive(index); }
    }
  }

  return <div ref={root} className={styles.selectField}>
    <span id={`${id}-label`}>How can we help?</span>
    <input type="hidden" name="service" value={options[selected]} />
    <button ref={trigger} type="button" role="combobox" aria-labelledby={`${id}-label`} aria-expanded={open} aria-controls={`${id}-list`} aria-haspopup="listbox" aria-activedescendant={open ? `${id}-option-${active}` : undefined} className={styles.selectTrigger} onKeyDown={onKeyDown} onClick={() => { setActive(selected); setOpen(!open); }}>
      {options[selected]}<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="1.5" /></svg>
    </button>
    {open && <ul id={`${id}-list`} role="listbox" aria-labelledby={`${id}-label`} className={styles.options}>
      {options.map((option, index) => <li id={`${id}-option-${index}`} key={option} role="option" aria-selected={selected === index} data-active={active === index} onPointerDown={(event) => event.preventDefault()} onMouseMove={() => setActive(index)} onClick={() => choose(index)}>
        <span>{option}</span>{selected === index && <span aria-hidden="true">✓</span>}
      </li>)}
    </ul>}
  </div>;
}

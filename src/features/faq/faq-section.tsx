"use client";

import { useState } from "react";
import { OutlineLink } from "@/components/ui/outline-button";
import { ChatDemo } from "./chat-demo";
import { faqs } from "./content";
import styles from "./faq.module.css";

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="questions" className={styles.section} aria-labelledby="faq-heading">
      <div className={styles.container}>
        <header className={styles.heading}>
          <h2 id="faq-heading">Your questions, answered.</h2>
        </header>
        <div className={styles.layout}>
          <div>
            <div className={styles.questions}>
              {faqs.map((faq, index) => (
                <article className={styles.faq} key={faq.question} data-open={open === index}>
                  <h3>
                    <button type="button" id={`faq-question-${index}`} aria-expanded={open === index} aria-controls={`faq-answer-${index}`} onClick={() => setOpen(open === index ? null : index)}>
                      {faq.question}<span aria-hidden="true">{open === index ? "−" : "+"}</span>
                    </button>
                  </h3>
                  <div className={styles.answer} id={`faq-answer-${index}`} role="region" aria-labelledby={`faq-question-${index}`} aria-hidden={open !== index} inert={open !== index}>
                    <div className={styles.answerInner}><p>{faq.answer}</p></div>
                  </div>
                </article>
              ))}
            </div>
            <div className={styles.contact}>
              <OutlineLink href="/contact">Contact our team</OutlineLink>
            </div>
          </div>
          <ChatDemo />
        </div>
      </div>
    </section>
  );
}

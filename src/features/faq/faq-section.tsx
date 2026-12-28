"use client";

import { useState } from "react";
import Image from "next/image";
import { faqs } from "./content";
import styles from "./faq.module.css";

export function FaqSection() {
  const [open, setOpen] = useState(0);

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
                    <button type="button" id={`faq-question-${index}`} aria-expanded={open === index} aria-controls={`faq-answer-${index}`} aria-disabled={open === index} onClick={() => setOpen(index)}>
                      {faq.question}<span aria-hidden="true">{open === index ? "−" : "+"}</span>
                    </button>
                  </h3>
                  <div className={styles.answer} id={`faq-answer-${index}`} role="region" aria-labelledby={`faq-question-${index}`} aria-hidden={open !== index} inert={open !== index}>
                    <div className={styles.answerInner}><p>{faq.answer}</p></div>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className={styles.photo}>
            {faqs.map((faq, index) => (
              <Image
                key={faq.image}
                src={faq.image}
                alt={open === index ? faq.imageAlt : ""}
                aria-hidden={open !== index}
                data-active={open === index}
                fill
                sizes="(max-width: 800px) 86vw, (min-width: 1900px) 740px, 42vw"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

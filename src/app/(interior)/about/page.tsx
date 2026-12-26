import type { Metadata } from "next";
import Image from "next/image";
import { OutlineLink } from "@/components/ui/outline-button";
import { residenceIntroduction } from "@/features/home/content";
import styles from "@/components/sections/interior.module.css";

export const metadata: Metadata = { title: "About us | Avenra Senior Residence", description: "Our approach to senior living: dignity, connection, and a place to feel at home." };

export default function AboutPage() {
  return <>
    <div className={styles.container}>
      <div className={styles.intro}>
        <p className={styles.eyebrow}>About Avenra</p>
        <h1 className={styles.title}>A place to belong.<br />A life to enjoy.</h1>
        <p className={styles.text}>A welcoming community built around the people who call it home.</p>
      </div>
      <section className={styles.split} aria-labelledby="our-story">
        <div className={styles.photo}><Image src="/images/services/community.jpg" alt="Older adults enjoying a conversation together" fill sizes="(max-width: 700px) 86vw, 44vw" /></div>
        <div><h2 id="our-story" className={`section-heading ${styles.heading}`}>Every person. Every story.</h2><p className={styles.text}>{residenceIntroduction.description}</p><p className={styles.text}>{residenceIntroduction.story}</p></div>
      </section>
      <section aria-labelledby="values-title">
        <h2 id="values-title" className={`section-heading ${styles.heading}`} style={{ marginTop: 80 }}>What matters to us</h2>
        <div className={styles.values}>
          {[['Dignity & choice', 'Respect for personal routines, preferences, and the freedom to enjoy each day at your own pace.'], ['Connection & belonging', 'Time for conversation, shared interests, and relationships that make everyday life meaningful.'], ['Care & comfort', 'Thoughtful support for daily living, with attention to each person’s changing needs.']].map(([title, text]) => <article className={styles.value} key={title}><h3>{title}</h3><p className={styles.text}>{text}</p></article>)}
        </div>
      </section>
    </div>
    <section className={styles.cta}><div className={styles.ctaInner}><h2 className={`section-heading ${styles.heading}`}>Support shaped around you</h2><p className={styles.text}>Explore our care services and find out how we can support your next chapter.</p><OutlineLink href="/services">Explore our services</OutlineLink></div></section>
  </>;
}

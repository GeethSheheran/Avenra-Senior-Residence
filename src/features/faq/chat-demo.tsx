"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { demoQuestions, getDemoReply, welcomeMessage } from "./content";
import styles from "./faq.module.css";

type Message = { role: "user" | "assistant"; text: string };
const greeting: Message = { role: "assistant", text: welcomeMessage };
function subscribeMotion(callback: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}
const getReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function ChatDemo({ phone = false }: { phone?: boolean }) {
  const [messages, setMessages] = useState<Message[]>([greeting]);
  const [demoInput, setDemoInput] = useState("");
  const [visible, setVisible] = useState(false);
  const [typing, setTyping] = useState(false);
  const reducedMotion = useSyncExternalStore(subscribeMotion, getReducedMotion, () => true);
  const panelRef = useRef<HTMLDivElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const running = !reducedMotion;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .25 });
    if (panelRef.current) observer.observe(panelRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running || !visible) return;
    let timer: ReturnType<typeof setTimeout>;
    let cancelled = false;
    let questionIndex = 0;
    const later = (callback: () => void, delay: number) => {
      timer = setTimeout(() => { if (!cancelled) callback(); }, delay);
    };
    function startQuestion() {
      if (questionIndex === 0) setMessages([greeting]);
      setTyping(false);
      const question = demoQuestions[questionIndex];
      function sendQuestion() {
        setMessages((current) => [...current, { role: "user", text: question }]);
        setDemoInput("");
        setTyping(true);
        later(() => {
          setMessages((current) => [...current, { role: "assistant", text: getDemoReply(question) }]);
          setTyping(false);
          questionIndex = (questionIndex + 1) % demoQuestions.length;
          later(startQuestion, questionIndex === 0 ? 6000 : 4000);
        }, 1800);
      }
      if (phone) {
        sendQuestion();
        return;
      }
      let character = 0;
      function typeCharacter() {
        character++;
        setDemoInput(question.slice(0, character));
        if (character < question.length) later(typeCharacter, 55);
        else later(sendQuestion, 650);
      }
      typeCharacter();
    }
    later(startQuestion, 1500);
    return () => { cancelled = true; clearTimeout(timer); };
  }, [running, visible, phone]);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTo({ top: log.scrollHeight, behavior: reducedMotion ? "instant" : "smooth" });
  }, [messages, typing, reducedMotion]);

  return (
    <div ref={panelRef} className={`${styles.chat} ${phone ? styles.phoneChat : ""}`} aria-labelledby="chat-heading">
      <div className={styles.chatHeader}>
        <Image src="/images/services/companionship.jpg" alt="" width={52} height={52} className={styles.avatar} />
        <div><h3 id="chat-heading">Avenra guide</h3><p><span className={styles.statusDot} />{phone ? "Conversation preview" : "Online"}</p></div>
      </div>
      <div ref={logRef} className={styles.messages} role="log" aria-label="Conversation with Avenra demo" aria-live={running ? "off" : "polite"} tabIndex={0}>
        {messages.map((message, index) => (
          <div key={index} className={styles.message} data-role={message.role}>
            <span className={styles.srOnly}>{message.role === "user" ? "You" : "Avenra guide"}</span>
            <p>{message.text}</p>
          </div>
        ))}
        {typing && <div className={styles.typing} role="status" aria-label="Avenra guide is typing"><span className={styles.typingDot} aria-hidden="true" /><span className={styles.typingDot} aria-hidden="true" /><span className={styles.typingDot} aria-hidden="true" /></div>}
      </div>
      {!phone && <div className={styles.composer}>
        <div className={styles.inputRow}>
          <label htmlFor="avenra-chat-message" className={styles.srOnly}>Your message</label>
          <input id="avenra-chat-message" value={demoInput} disabled placeholder="Ask us a question…" aria-label="Automatic chat demonstration" />
          <button type="button" aria-label="Send message" disabled>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 12 7-7 7 7M12 5v15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
      </div>}
    </div>
  );
}

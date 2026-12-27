"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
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

export function ChatDemo() {
  const [messages, setMessages] = useState<Message[]>([greeting]);
  const [input, setInput] = useState("");
  const [demoInput, setDemoInput] = useState("");
  const [automatic, setAutomatic] = useState(true);
  const [visible, setVisible] = useState(false);
  const [typing, setTyping] = useState(false);
  const [pending, setPending] = useState<string | null>(null);
  const reducedMotion = useSyncExternalStore(subscribeMotion, getReducedMotion, () => true);
  const panelRef = useRef<HTMLDivElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const manualModeRef = useRef(false);
  const demoTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const running = automatic && !reducedMotion;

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
      timer = setTimeout(() => { if (!cancelled && !manualModeRef.current) callback(); }, delay);
      demoTimerRef.current = timer;
    };
    function startQuestion() {
      if (questionIndex === 0) setMessages([greeting]);
      setTyping(false);
      const question = demoQuestions[questionIndex];
      let character = 0;
      function typeCharacter() {
        character++;
        setDemoInput(question.slice(0, character));
        if (character < question.length) later(typeCharacter, 55);
        else later(() => {
          setMessages((current) => [...current, { role: "user", text: question }]);
          setDemoInput("");
          setTyping(true);
          later(() => {
            setMessages((current) => [...current, { role: "assistant", text: getDemoReply(question) }]);
            setTyping(false);
            questionIndex = (questionIndex + 1) % demoQuestions.length;
            later(startQuestion, questionIndex === 0 ? 6000 : 4000);
          }, 1200);
        }, 650);
      }
      typeCharacter();
    }
    later(startQuestion, 1500);
    return () => { cancelled = true; clearTimeout(timer); };
  }, [running, visible]);

  useEffect(() => {
    if (pending === null) return;
    const timer = setTimeout(() => {
      setMessages((current) => [...current, { role: "assistant", text: getDemoReply(pending) }]);
      setPending(null);
      setTyping(false);
    }, 900);
    return () => clearTimeout(timer);
  }, [pending]);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTo({ top: log.scrollHeight, behavior: reducedMotion ? "instant" : "smooth" });
  }, [messages, typing, reducedMotion]);

  function takeOver() {
    manualModeRef.current = true;
    if (demoTimerRef.current !== null) clearTimeout(demoTimerRef.current);
    if (!automatic) return;
    setAutomatic(false);
    setDemoInput("");
    setTyping(false);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = input.trim();
    if (!message || pending !== null) return;
    takeOver();
    setMessages((current) => [...current, { role: "user", text: message }]);
    setInput("");
    setTyping(true);
    setPending(message);
  }

  return (
    <div ref={panelRef} className={styles.chat} aria-labelledby="chat-heading">
      <div className={styles.chatHeader}>
        <Image src="/images/services/companionship.jpg" alt="" width={52} height={52} className={styles.avatar} />
        <div><h3 id="chat-heading">Avenra guide</h3><p><span className={styles.statusDot} />Online</p></div>
      </div>
      <div ref={logRef} className={styles.messages} role="log" aria-label="Conversation with Avenra demo" aria-live={running ? "off" : "polite"} tabIndex={0}>
        {messages.map((message, index) => (
          <div key={index} className={styles.message} data-role={message.role}>
            <span className={styles.sender}>{message.role === "user" ? "You" : "Avenra guide"}</span>
            <p>{message.text}</p>
          </div>
        ))}
        {typing && <div className={styles.typing} role="status">Avenra guide is typing<span aria-hidden="true"> …</span></div>}
      </div>
      <div className={styles.composer}>
        <form onSubmit={submit}>
          <label htmlFor="avenra-chat-message" className={styles.srOnly}>Your message</label>
          <input id="avenra-chat-message" name="message" value={input} onPointerDown={takeOver} onFocus={takeOver} onChange={(event) => { takeOver(); setInput(event.target.value); }} placeholder={running && demoInput ? demoInput : "Ask us a question…"} maxLength={500} autoComplete="off" />
          <button type="submit" aria-label="Send message" disabled={!input.trim() || pending !== null}>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 12 7-7 7 7M12 5v15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </form>
      </div>
    </div>
  );
}

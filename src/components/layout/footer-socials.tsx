"use client";

import { useState } from "react";
import styles from "./site-footer.module.css";

const networks = [
  { name: "Facebook", path: "M14 21v-8h3l.5-4H14V7c0-1 .3-2 2-2h2V1.5A25 25 0 0 0 15 1c-3 0-5 2-5 5v3H7v4h3v8h4Z" },
  { name: "Instagram", path: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm6-4a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" },
  { name: "LinkedIn", path: "M3 8h4v13H3V8Zm2-6a2.2 2.2 0 1 1 0 4.4A2.2 2.2 0 0 1 5 2Zm5 6h4v2c1-2 2-2.4 4-2.4 3 0 4 2 4 5.4v8h-4v-7c0-2-.5-3-2-3s-2 1-2 3v7h-4V8Z" },
];

export function FooterSocials() {
  const [message, setMessage] = useState("");
  return <div className={styles.socialBlock}>
    <div className={styles.socials} aria-label="Social media">
      {networks.map((network) => <button type="button" key={network.name} aria-label={network.name} title={`${network.name} profile coming soon`} onClick={() => setMessage(`${network.name} profile coming soon.`)}>
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={network.path} /></svg>
      </button>)}
    </div>
    {message && <p className={styles.socialStatus} role="status">{message}</p>}
  </div>;
}

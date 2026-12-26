import type { ReactNode } from "react";
import styles from "@/components/sections/interior.module.css";

export default function InteriorLayout({ children }: { children: ReactNode }) {
  return <main className={styles.page}>{children}</main>;
}

import Link from "next/link";
import type { ComponentProps } from "react";
import styles from "./outline-button.module.css";

export function OutlineButton({ className = "", type = "button", ...props }: ComponentProps<"button">) {
  return <button {...props} type={type} className={`${styles.button} ${className}`} />;
}

export function OutlineLink({ className = "", ...props }: ComponentProps<"a">) {
  return <Link {...props} href={props.href ?? "/"} className={`${styles.button} ${className}`} />;
}

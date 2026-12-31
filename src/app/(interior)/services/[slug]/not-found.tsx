import Link from "next/link";
import styles from "@/components/sections/interior.module.css";

export default function ServiceNotFound() {
  return <div className={styles.container}><h1 className={styles.title}>Service not found</h1><p>This service page could not be found. Explore our care overview to find the support you are looking for.</p><Link href="/services">View all care services →</Link></div>;
}

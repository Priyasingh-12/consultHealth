import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <div className={styles.wrap}>
      <div className={styles.code}>404</div>
      <h1 className={styles.title}>Page not found</h1>
      <p className={styles.desc}>The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
      <Link href="/dashboard" className={styles.btn}>
        Back to Dashboard
      </Link>
    </div>
  );
}

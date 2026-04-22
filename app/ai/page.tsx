import AppShell from "@/components/AppShell";
import styles from "../stub.module.css";

export default function AIPage() {
  return (
    <AppShell>
      <div className={styles.stub}>
        <div className={styles.icon}>🤖</div>
        <h2 className={styles.title}>ConsulTOpen AI</h2>
        <p className={styles.desc}>Ask your career and academic questions to our AI-powered assistant.</p>
      </div>
    </AppShell>
  );
}

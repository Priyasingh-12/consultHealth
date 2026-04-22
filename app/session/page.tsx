import AppShell from "@/components/AppShell";
import styles from "../stub.module.css";
import { CalendarDays } from "lucide-react";

export default function SessionPage() {
  return (
    <AppShell>
      <div className={styles.stub}>
        <div className={styles.icon}>
          <CalendarDays size={40} strokeWidth={1.5} />
        </div>
        <h2 className={styles.title}>Sessions</h2>
        <p className={styles.desc}>
          Your upcoming and past consultation sessions will appear here.
        </p>
      </div>
    </AppShell>
  );
}

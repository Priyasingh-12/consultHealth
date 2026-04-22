import AppShell from "@/components/AppShell";
import styles from "../stub.module.css";
import { CreditCard } from "lucide-react";

export default function SubscriptionPage() {
  return (
    <AppShell>
      <div className={styles.stub}>
        <div className={styles.icon}>
          <CreditCard size={40} strokeWidth={1.5} />
        </div>
        <h2 className={styles.title}>Subscription</h2>
        <p className={styles.desc}>
          Manage your plan, view billing history, and upgrade your membership.
        </p>
      </div>
    </AppShell>
  );
}

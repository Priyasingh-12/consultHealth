import AppShell from "@/components/AppShell";
import styles from "../stub.module.css";
import { Globe } from "lucide-react";

export default function MarketplacePage() {
  return (
    <AppShell>
      <div className={styles.stub}>
        <div className={styles.icon}>
          <Globe size={40} strokeWidth={1.5} />
        </div>
        <h2 className={styles.title}>Consultant Marketplace</h2>
        <p className={styles.desc}>
          Browse and connect with expert consultants, mentors, and career
          advisors.
        </p>
      </div>
    </AppShell>
  );
}

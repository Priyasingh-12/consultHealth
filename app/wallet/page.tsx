import AppShell from "@/components/AppShell";
import styles from "../stub.module.css";
import { Wallet } from "lucide-react";

export default function WalletPage() {
  return (
    <AppShell>
      <div className={styles.stub}>
        <div className={styles.icon}>
          <Wallet size={40} strokeWidth={1.5} />
        </div>
        <h2 className={styles.title}>Wallet &amp; Payments</h2>
        <p className={styles.desc}>
          View your wallet balance, transaction history, and payment methods.
        </p>
      </div>
    </AppShell>
  );
}

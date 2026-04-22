import AppShell from "@/components/AppShell";
import styles from "../stub.module.css";
import { Settings } from "lucide-react";

export default function SettingsPage() {
  return (
    <AppShell>
      <div className={styles.stub}>
        <div className={styles.icon}>
          <Settings size={40} strokeWidth={1.5} />
        </div>
        <h2 className={styles.title}>Settings</h2>
        <p className={styles.desc}>
          Update your profile, notification preferences, and account settings.
        </p>
      </div>
    </AppShell>
  );
}

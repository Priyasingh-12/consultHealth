import AppShell from "@/components/AppShell";
import styles from "../stub.module.css";
import { Heart } from "lucide-react";

export default function MentalWellnessPage() {
  return (
    <AppShell>
      <div className={styles.stub}>
        <div className={styles.icon}>
          <Heart size={40} strokeWidth={1.5} />
        </div>
        <h2 className={styles.title}>Mental Wellness</h2>
        <p className={styles.desc}>
          Track your emotional wellbeing, access therapists, and log your daily
          mood here.
        </p>
      </div>
    </AppShell>
  );
}

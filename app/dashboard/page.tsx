import AppShell from "@/components/AppShell";
import styles from "./page.module.css";
import Link from "next/link";
import {
  Brain,
  Wind,
  Star,
  Zap,
  Target,
  Smile,
  Laugh,
  Meh,
  Frown,
  Bot,
  ChevronRight,
  Clock,
  CheckSquare,
  TrendingUp,
  Map,
  Lock,
  TriangleAlert,
  Dumbbell,
  BookOpen,
  Activity,
} from "lucide-react";

// ─── Sub-components ──────────────────────────────────────────────────────────

function QuoteCard() {
  return (
    <div className={styles.quoteCard}>
      <p className={styles.quoteText}>
        &quot;The future belongs to those who believe in the beauty of their
        dreams.&quot;
      </p>
      <p className={styles.quoteAuthor}>— Eleanor Roosevelt</p>
    </div>
  );
}

function AICard() {
  return (
    <div className={styles.card}>
      <div className={styles.aiHeader}>
        <div className={styles.aiIcon}>
          <Bot size={18} color="white" />
        </div>
        <span className={styles.aiTitle}>ConsulTOpen AI</span>
      </div>
      <div className={styles.aiChips}>
        {[
          "What are the future benefits of choosing PCM in 11th?",
          "How to balance board exams and competitive prep?",
        ].map((q) => (
          <button key={q} className={styles.chip}>
            <ChevronRight size={12} />
            {q}
          </button>
        ))}
      </div>
      <div className={styles.aiInputRow}>
        <input
          className={styles.aiInput}
          type="text"
          placeholder="Type your specific question here..."
        />
        <button className={styles.aiSendBtn} aria-label="Send">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="white">
            <path d="M22 2L11 13" />
            <path d="M22 2L15 22 11 13 2 9l20-7z" />
          </svg>
        </button>
      </div>
    </div>
  );
}

function FocusCard() {
  return (
    <div className={styles.card}>
      <div className={styles.cardLabel}>
        <Clock size={14} />
        Today&apos;s Focus!
      </div>
      <h3 className={styles.focusTitle}>Study Motion and Energy Concepts</h3>
      {[
        "Understand speed, velocity, and acceleration",
        "Solve 5–10 basic numerical problems",
      ].map((item) => (
        <div key={item} className={styles.focusItem}>
          <CheckSquare
            size={14}
            style={{ color: "var(--teal)", flexShrink: 0 }}
          />
          {item}
        </div>
      ))}
    </div>
  );
}

function CalmCard() {
  return (
    <div className={styles.calmCard}>
      <div className={styles.calmEmoji}>
        <Smile size={40} strokeWidth={1.5} />
      </div>
      <h3 className={styles.calmTitle}>You Are Calm Today</h3>
      <p className={styles.calmDesc}>
        Staying calm helps you think clearly and make better decisions. Take a
        deep breath and continue your day with a peaceful mind.
      </p>
    </div>
  );
}

function RoadmapCard() {
  const steps = [
    "Build Basics",
    "Strengthen Concepts",
    "Score in Boards",
    "PCM Stream",
  ];
  return (
    <div className={styles.card}>
      <div className={styles.roadmapSteps}>
        {steps.map((step, i) => (
          <div key={step} className={styles.rmStepWrap}>
            <div
              className={`${styles.rmDot} ${i === 0 ? styles.rmDotDone : ""}`}
            >
              {i === 0 ? (
                <svg viewBox="0 0 24 24" width="12" height="12" fill="white">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              ) : null}
            </div>
            <span
              className={`${styles.rmLabel} ${i === 0 ? styles.rmLabelActive : ""}`}
            >
              {step}
            </span>
            {i < steps.length - 1 && (
              <div
                className={`${styles.rmLine} ${i === 0 ? styles.rmLineDone : ""}`}
              />
            )}
          </div>
        ))}
      </div>
      <div className={styles.rmMilestone}>
        <span className={styles.rmMilestoneText}>
          <CheckSquare size={14} />
          Next Milestone: Strengthen Concepts
        </span>
        <span className={styles.rmPct}>65%</span>
      </div>
    </div>
  );
}

type TaskStatus = "locked" | "pending" | "done";
interface Task {
  name: string;
  tag?: string;
  tagClass?: string;
  status: TaskStatus;
}

const tasks: Task[] = [
  { name: "Study Advanced Topics", status: "locked" },
  { name: "Practice Problems Daily", status: "locked" },
  {
    name: "Study Motion and Energy Concepts",
    tag: "Science",
    tagClass: "tagScience",
    status: "pending",
  },
  {
    name: "Solve 20 Maths Question Daily",
    tag: "Maths",
    tagClass: "tagMaths",
    status: "done",
  },
  {
    name: "Watch a Science Concept Video",
    tag: "Exploration",
    tagClass: "tagExp",
    status: "done",
  },
  {
    name: "Follow a Weekly Study Plan",
    tag: "Habit",
    tagClass: "tagHabit",
    status: "done",
  },
];

function BuildBasics() {
  return (
    <div className={styles.card}>
      <div className={styles.cardLabel}>
        <CheckSquare size={14} />
        Build Basics
      </div>
      {tasks.map((task) => (
        <div key={task.name} className={styles.taskItem}>
          <div className={styles.taskLeft}>
            <div
              className={`${styles.taskCheck} ${task.status === "done" ? styles.taskCheckDone : ""}`}
            >
              {task.status === "done" && (
                <svg viewBox="0 0 24 24" width="10" height="10" fill="white">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              )}
              {task.status === "locked" && <Lock size={10} strokeWidth={2} />}
            </div>
            <div>
              <span
                className={`${styles.taskName} ${task.status === "done" ? styles.taskDone : ""} ${task.status === "locked" ? styles.taskLocked : ""}`}
                style={
                  task.status === "locked"
                    ? { filter: "blur(3px)", userSelect: "none" }
                    : {}
                }
              >
                {task.name}
              </span>
              {task.tag && (
                <span
                  className={`${styles.tag} ${task.tagClass ? styles[task.tagClass as keyof typeof styles] : ""}`}
                >
                  {task.tag}
                </span>
              )}
            </div>
          </div>
          {task.status === "locked" && (
            <span className={styles.lockedBadge}>
              <Lock size={12} strokeWidth={2} />
              Locked
            </span>
          )}
          {task.status === "pending" && (
            <button className={styles.continueBtn}>Continue</button>
          )}
        </div>
      ))}
    </div>
  );
}

const gymItems = [
  {
    icon: <Wind size={24} />,
    name: "Breathing Exercises",
    desc: "Calm and relax",
    time: "3-5 minutes",
    bg: "#dbeafe",
  },
  {
    icon: <Star size={24} />,
    name: "Focus Exercises",
    desc: "Boost concentration",
    time: "5-10 minutes",
    bg: "#fef9c3",
  },
  {
    icon: <Dumbbell size={24} />,
    name: "Muscle Relaxation",
    desc: "Release body tension",
    time: "25-30 minutes",
    bg: "#f0fdf4",
  },
  {
    icon: <Target size={24} />,
    name: "Study Focus Reset",
    desc: "Sharpen your mind",
    time: "3 minutes",
    bg: "#fdf4ff",
  },
];

function MindGym() {
  return (
    <div className={styles.card}>
      <div className={styles.cardLabel}>
        <Brain size={14} />
        Mind Gym
      </div>
      <p className={styles.gymSubtitle}>
        Suggests mindfulness and focus activities to keep your mind sharp and
        calm.
      </p>
      <div className={styles.gymGrid}>
        {gymItems.map((item) => (
          <div key={item.name} className={styles.gymCard}>
            <div className={styles.gymIcon} style={{ background: item.bg }}>
              {item.icon}
            </div>
            <div className={styles.gymName}>{item.name}</div>
            <div className={styles.gymDesc}>{item.desc}</div>
            <div className={styles.gymFooter}>
              <span className={styles.gymTime}>
                <Clock size={12} />
                {item.time}
              </span>
              <button className={styles.gymStart}>Start →</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const moodDayData = [
  { day: "Mon", height: "70%", color: "#9FE1CB", MoodIcon: Smile },
  { day: "Tue", height: "85%", color: "#5DCAA5", MoodIcon: Laugh },
  { day: "Wed", height: "80%", color: "#5DCAA5", MoodIcon: Smile },
  { day: "Thu", height: "75%", color: "#5DCAA5", MoodIcon: Smile },
  { day: "Fri", height: "55%", color: "#F0997B", MoodIcon: Frown },
  { day: "Sat", height: "10%", color: "#e5e7eb", MoodIcon: Meh },
  { day: "Sun", height: "10%", color: "#e5e7eb", MoodIcon: Meh },
];

function MoodCard() {
  return (
    <div className={styles.card}>
      <div className={styles.moodHeader}>
        <span className={styles.cardLabel} style={{ marginBottom: 0 }}>
          <Activity size={14} />
          Mood &amp; Activity Trends
        </span>
        <span className={styles.moodWeek}>This Week</span>
      </div>
      <p className={styles.moodSub}>
        Emotional wellbeing &amp; platform engagement based on your daily
        check-ins.
      </p>
      <div className={styles.moodEmojis}>
        {moodDayData.map(({ day, MoodIcon }) => (
          <span
            key={day}
            style={{
              fontSize: 13,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <MoodIcon size={13} />
          </span>
        ))}
      </div>
      <div className={styles.moodBars}>
        {moodDayData.map((d) => (
          <div key={d.day} className={styles.moodBarWrap}>
            <div
              className={styles.moodBarInner}
              style={{ height: d.height, background: d.color }}
            />
          </div>
        ))}
      </div>
      <div className={styles.moodDays}>
        {moodDayData.map((d) => (
          <span key={d.day} className={styles.moodDay}>
            {d.day}
          </span>
        ))}
      </div>
      <div className={styles.moodAlert}>
        <TriangleAlert
          size={14}
          color="#f59e0b"
          style={{ flexShrink: 0, marginTop: 1 }}
        />
        Your mood this week suggests increased stress related to your future.
      </div>

      {/* Recommendation */}
      <div className={styles.recSection}>
        <p className={styles.recMeta}>Based on mood log</p>
        <span className={styles.recBadge}>Recommended for You</span>
        <div className={styles.recCard}>
          <div className={styles.recProfile}>
            <div className={styles.recAvatar}>PD</div>
            <div>
              <div className={styles.recName}>Pratiksha Dalal</div>
              <div className={styles.recRole}>
                (Student Wellbeing Therapist)
              </div>
              <div className={styles.recRating}>
                <Star size={12} fill="#EF9F27" color="#EF9F27" />
                4.9{" "}
                <span style={{ color: "var(--text3)", fontWeight: 400 }}>
                  (120+ Sessions)
                </span>
              </div>
            </div>
          </div>
          <button className={styles.bookBtn}>
            Book a Therapy Session
            <ChevronRight size={13} strokeWidth={2.5} color="white" />
          </button>
        </div>
      </div>
    </div>
  );
}

function SkillsCard() {
  const skills = [
    {
      name: "Math Problem Solving",
      pct: 80,
      color: "linear-gradient(90deg,var(--purple),#AFA9EC)",
    },
    {
      name: "Science Concepts",
      pct: 70,
      color: "linear-gradient(90deg,var(--amber),#FAC775)",
    },
  ];
  return (
    <div className={styles.card}>
      <div className={styles.cardLabel}>
        <TrendingUp size={14} />
        Skills Progress
      </div>
      {skills.map((s) => (
        <div key={s.name} className={styles.skillRow}>
          <div className={styles.skillNameRow}>
            <span className={styles.skillName}>{s.name}</span>
            <span className={styles.skillPct}>{s.pct}%</span>
          </div>
          <div className={styles.skillBarBg}>
            <div
              className={styles.skillBarFill}
              style={{ width: `${s.pct}%`, background: s.color }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  return (
    <AppShell>
      <div className={styles.content}>
        {/* Greeting */}
        <div>
          <h1 className={styles.greeting}>Good morning, Priya!</h1>
          <QuoteCard />
        </div>

        {/* AI */}
        <AICard />

        {/* Focus + Calm */}
        <div className={styles.twoCol}>
          <FocusCard />
          <CalmCard />
        </div>

        {/* Career Roadmap */}
        <div>
          <div className={styles.sectionHeader}>
            <div className={styles.sectionTitle}>
              <Map size={16} />
              Career Roadmap
            </div>
            <Link href="/career-roadmap" className={styles.viewBtn}>
              View Full Roadmap
            </Link>
          </div>
          <RoadmapCard />
        </div>

        {/* Build Basics + Right Column */}
        <div className={styles.twoCol}>
          <div className={styles.leftStack}>
            <BuildBasics />
            <MindGym />
          </div>
          <div className={styles.rightStack}>
            <MoodCard />
            <SkillsCard />
          </div>
        </div>
      </div>
    </AppShell>
  );
}

import AppShell from "@/components/AppShell";
import styles from "./page.module.css";
import {
  Lock,
  RefreshCw,
  Clock,
  Star,
  ChevronRight,
  BookOpen,
  Play,
  FileText,
  ExternalLink,
  Download,
  Map,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type StageStatus = "active" | "locked";

interface StageTask {
  name: string;
  tag?: string;
  tagStyle?: "science" | "maths" | "video";
  status: "locked" | "pending" | "done";
  score?: number;
  completedLabel?: string;
}

interface Stage {
  title: string;
  status: StageStatus;
  description: string;
  tasksCompleted?: number;
  totalTasks?: number;
  progressPct?: number;
  tasks?: StageTask[];
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const stages: Stage[] = [
  {
    title: "Build Basics",
    status: "active",
    description:
      "You'll build a strong foundation in foundational math and science principles.",
    tasksCompleted: 3,
    totalTasks: 6,
    progressPct: 60,
    tasks: [
      {
        name: "Study Motion and Energy Concepts",
        tag: "Science",
        tagStyle: "science",
        status: "locked",
      },
      {
        name: "Study Motion and Energy Concepts",
        tag: "Science",
        tagStyle: "science",
        status: "locked",
      },
      {
        name: "Study Motion and Energy Concepts",
        tag: "Science",
        tagStyle: "science",
        status: "pending",
      },
      {
        name: "Solve 20 Maths Question Daily",
        tag: "Maths",
        tagStyle: "maths",
        status: "done",
        score: 98,
      },
      {
        name: "Watch a Science Concept Video",
        tag: "Video • 10 Mins",
        tagStyle: "video",
        status: "done",
        completedLabel: "Completed",
      },
    ],
  },
  {
    title: "Strengthen Concepts",
    status: "locked",
    description:
      "Dive deeper into advanced topics to prepare for your board exams.",
  },
  {
    title: "Score in Boards",
    status: "locked",
    description:
      "Achieve target scores in preliminary and final board examinations.",
  },
  {
    title: "PCM Stream Selection",
    status: "locked",
    description: "Finalize stream choice based on aptitude and board results.",
  },
];

// ─── Sub-components ──────────────────────────────────────────────────────────

function CheckIcon({ size = 14 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="white">
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

function StageCard({ stage }: { stage: Stage }) {
  const isActive = stage.status === "active";

  return (
    <div
      className={`${styles.stageCard} ${isActive ? styles.stageCardActive : styles.stageCardLocked}`}
    >
      {/* Header */}
      <div className={styles.stageHeader}>
        <h3
          className={`${styles.stageName} ${!isActive ? styles.stageNameMuted : ""}`}
        >
          {stage.title}
        </h3>
        {isActive ? (
          <span className={`${styles.stageBadge} ${styles.badgeInProgress}`}>
            <RefreshCw size={11} />
            In Progress
          </span>
        ) : (
          <span className={`${styles.stageBadge} ${styles.badgeLocked}`}>
            <Lock size={11} /> Locked
          </span>
        )}
      </div>

      <p className={styles.stageDesc}>{stage.description}</p>

      {/* Progress bar (active only) */}
      {isActive && stage.progressPct !== undefined && (
        <>
          <div className={styles.progressRow}>
            <span className={styles.progressLabel}>
              {stage.tasksCompleted} of {stage.totalTasks} tasks completed
            </span>
            <span className={styles.progressPct}>{stage.progressPct}%</span>
          </div>
          <div className={styles.progressBar}>
            <div
              className={styles.progressFill}
              style={{ width: `${stage.progressPct}%` }}
            />
          </div>
        </>
      )}

      {/* Tasks */}
      {stage.tasks?.map((task, i) => (
        <div key={i} className={styles.taskRow}>
          <div className={styles.taskLeft}>
            {/* Checkbox */}
            <div
              className={`${styles.taskCheck} ${task.status === "done" ? styles.taskCheckDone : ""}`}
            >
              {task.status === "done" && <CheckIcon size={10} />}
              {task.status === "locked" && <Lock size={10} strokeWidth={2} />}
            </div>

            <div>
              <span
                className={`${styles.taskName} ${task.status === "done" ? styles.taskDone : ""} ${task.status === "locked" ? styles.taskNameLocked : ""}`}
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
                  className={`${styles.tag} ${task.tagStyle ? styles[`tag_${task.tagStyle}`] : ""}`}
                >
                  {task.tag}
                </span>
              )}
            </div>
          </div>

          {/* Right action */}
          {task.status === "locked" && (
            <span className={styles.lockedText}>
              <Lock size={12} strokeWidth={2} /> Locked
            </span>
          )}
          {task.status === "pending" && (
            <button className={styles.continueBtn}>Continue</button>
          )}
          {task.status === "done" && task.score && (
            <div className={styles.scoreBadge}>
              <span className={styles.scoreNum}>{task.score}%</span>
              <span className={styles.scoreLabel}>Score</span>
            </div>
          )}
          {task.status === "done" && task.completedLabel && (
            <span className={styles.completedBadge}>{task.completedLabel}</span>
          )}
        </div>
      ))}
    </div>
  );
}

function JourneyCard() {
  const circumference = 2 * Math.PI * 45;
  const dashOffset = circumference * (1 - 0.35);
  return (
    <div className={styles.rightCard}>
      <div className={styles.rightCardLabel}>
        <Clock size={14} style={{ color: "var(--amber)" }} />
        Journey Progress
      </div>
      <div className={styles.donutWrap}>
        <svg
          width="110"
          height="110"
          viewBox="0 0 110 110"
          style={{ transform: "rotate(-90deg)" }}
        >
          <circle
            cx="55"
            cy="55"
            r="45"
            fill="none"
            stroke="#f3f4f6"
            strokeWidth="10"
          />
          <circle
            cx="55"
            cy="55"
            r="45"
            fill="none"
            stroke="#EF9F27"
            strokeWidth="10"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
          />
        </svg>
        <div className={styles.donutCenter}>
          <div className={styles.donutPct}>35%</div>
          <div className={styles.donutSub}>Completed</div>
        </div>
      </div>
      <div className={styles.statsRow}>
        <div className={styles.statItem}>
          <div className={styles.statNum}>3</div>
          <div className={styles.statLabel}>Tasks Done</div>
        </div>
        <div className={styles.statItem}>
          <div className={styles.statNum}>1</div>
          <div className={styles.statLabel}>Milestones</div>
        </div>
      </div>
    </div>
  );
}

function SpecialRecCard() {
  return (
    <div className={styles.rightCard}>
      <div className={styles.rightCardLabel} style={{ color: "var(--teal)" }}>
        <Star size={14} />
        Special Recommendation
      </div>
      <h3 className={styles.specHeadline}>Need Help Planning?</h3>
      <p className={styles.specDesc}>
        Discuss your current progress and board preparation strategy.
      </p>
      <div className={styles.specProfile}>
        <div className={styles.specAvatar}>PD</div>
        <div>
          <div className={styles.specName}>Pratiksha Dalal</div>
          <div className={styles.specRole}>
            (Academic Planner &amp; Counsellor)
          </div>
          <div className={styles.specRating}>
            <Star size={12} fill="#EF9F27" color="#EF9F27" />
            Rating 4.2
          </div>
        </div>
      </div>
      <button className={styles.bookSessionBtn}>
        Book a Session
        <ChevronRight size={13} strokeWidth={2.5} color="white" />
      </button>
    </div>
  );
}

function ResourcesCard() {
  return (
    <div className={styles.rightCard}>
      <div className={styles.rightCardLabel}>
        <BookOpen size={14} />
        Quick Learning Resources
      </div>
      {[
        {
          type: "video",
          name: "Motion & Energy Explained in 10 Minutes",
          sub: "Channel: Khan Academy",
          actionIcon: "external",
        },
        {
          type: "pdf",
          name: "Motion & Energy Pdf",
          sub: "NCERT",
          actionIcon: "download",
        },
      ].map((r) => (
        <div key={r.name} className={styles.resItem}>
          <div className={`${styles.resIcon} ${styles.resIconRed}`}>
            {r.type === "video" ? (
              <Play size={14} color="#dc2626" />
            ) : (
              <FileText size={14} color="#dc2626" />
            )}
          </div>
          <div className={styles.resInfo}>
            <div className={styles.resName}>{r.name}</div>
            <div className={styles.resSub}>{r.sub}</div>
          </div>
          <div className={styles.resAction}>
            {r.actionIcon === "external" ? (
              <ExternalLink
                size={12}
                color="var(--teal-dark)"
                strokeWidth={2}
              />
            ) : (
              <Download size={12} color="var(--teal-dark)" strokeWidth={2} />
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function CareerRoadmapPage() {
  return (
    <AppShell>
      <div className={styles.content}>
        {/* Header */}
        <div className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>
            <Map size={22} style={{ color: "var(--teal)" }} />
            Sessions
          </h1>
          <p className={styles.pageSubtitle}>
            Track your learning milestones and prepare for the PCM stream
            selection.
          </p>
        </div>

        <div className={styles.layout}>
          {/* Timeline */}
          <div className={styles.timeline}>
            {stages.map((stage, i) => (
              <div key={stage.title} className={styles.timelineItem}>
                {/* Dot + line */}
                <div className={styles.timelineCol}>
                  <div
                    className={`${styles.tlDot} ${stage.status === "active" ? styles.tlDotDone : styles.tlDotLocked}`}
                  >
                    {stage.status === "active" ? (
                      <CheckIcon size={14} />
                    ) : (
                      <Lock size={12} strokeWidth={2} />
                    )}
                  </div>
                  {i < stages.length - 1 && (
                    <div
                      className={`${styles.tlLine} ${stage.status === "active" ? styles.tlLineDone : ""}`}
                    />
                  )}
                </div>

                <StageCard stage={stage} />
              </div>
            ))}
          </div>

          {/* Right panel */}
          <div className={styles.rightPanel}>
            <JourneyCard />
            <SpecialRecCard />
            <ResourcesCard />
          </div>
        </div>
      </div>
    </AppShell>
  );
}

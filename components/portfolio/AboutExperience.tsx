"use client";

import { useState } from "react";
import ExperienceTimeline from "./ExperienceTimeline";
import styles from "./portfolio.module.css";

const DEFAULT_YEAR = 2019;

const experiences = [
  {
    start: 2023,
    end: 2026,
    years: "2023　–　2026",
    label: "2023–2026 Anker Innovations",
    company: "安克创新 Anker Innovations",
    role: "资深视觉设计师",
  },
  {
    start: 2021,
    end: 2023,
    years: "2021　–　2023",
    label: "2021–2023 Linsy",
    company: "林氏家居 Linsy",
    role: "创意设计主管（带8人团队）",
  },
  {
    start: 2019,
    end: 2020,
    years: "2019　–　2020",
    label: "2019–2020 Extend",
    company: "熠思霆创意 Extend",
    role: "创意设计组长（带4人团队）",
  },
] as const;

function experienceAt(year: number) {
  return experiences.findIndex(({ start, end }) => year >= start && year <= end);
}

export default function AboutExperience({ desktop = false }: { desktop?: boolean }) {
  const [activeYear, setActiveYear] = useState(DEFAULT_YEAR);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activateYear = (year: number) => {
    setActiveYear(year);
    setActiveIndex(experienceAt(year));
  };

  return (
    <section
      className={`${styles.aboutExperience} ${desktop ? styles.aboutExperienceDesktop : ""}`}
      aria-label="Work experience"
    >
      <div className={styles.experienceRows}>
        {experiences.map((experience, index) => (
          <button
            key={experience.years}
            type="button"
            className={styles.experienceRowTarget}
            aria-label={experience.label}
            aria-current={activeIndex === index ? "true" : undefined}
            onPointerEnter={() => {
              setActiveIndex(index);
              setActiveYear(Math.min(experience.start + 0.5, experience.end));
            }}
            onClick={() => {
              setActiveIndex(index);
              setActiveYear(Math.min(experience.start + 0.5, experience.end));
            }}
            onFocus={() => {
              setActiveIndex(index);
              setActiveYear(Math.min(experience.start + 0.5, experience.end));
            }}
          >
            <span className={styles.experienceArrow} aria-hidden="true">→</span>
            <span className={styles.experienceYears}>{experience.years}</span>
            <strong>{experience.company}</strong>
            <small>{experience.role}</small>
          </button>
        ))}
      </div>

      <div className={styles.aboutTimelineOverlay}>
        <ExperienceTimeline
          activeYear={activeYear}
          onActiveYearChange={activateYear}
          onInteractionStart={() => setActiveIndex(experienceAt(activeYear))}
        />
      </div>
    </section>
  );
}

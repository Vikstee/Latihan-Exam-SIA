"use client";

import React from "react";

interface ProgressDonutProps {
  totalQuestions: number;
  masteredCount: number;
  wrongCount: number;
  quizzesCompleted: number;
  averageScore: number | null;
}

export function ProgressDonut({
  totalQuestions,
  masteredCount,
  wrongCount,
  quizzesCompleted,
  averageScore,
}: ProgressDonutProps) {
  const remaining = Math.max(0, totalQuestions - masteredCount - wrongCount);

  // Build 4 PelajarIn-style visual slices (Blue, Green, Yellow, Red)
  // When user hasn't started yet, show a balanced starter ring so the chart looks crisp & inviting
  const hasActivity = masteredCount > 0 || wrongCount > 0 || quizzesCompleted > 0;

  const segments = hasActivity
    ? [
        { label: "Total Soal", value: Math.max(remaining, 1), color: "#3B82F6" },
        { label: "Dikuasai (Benar)", value: masteredCount, color: "#22C55E" },
        { label: "Quiz Selesai", value: Math.min(quizzesCompleted * 4, 16), color: "#FACC15" },
        { label: "Perlu Diulang", value: wrongCount, color: "#EF4444" },
      ]
    : [
        { label: "Total Soal", value: 42, color: "#3B82F6" },
        { label: "Dikuasai (Benar)", value: 22, color: "#22C55E" },
        { label: "Quiz Selesai", value: 18, color: "#FACC15" },
        { label: "Perlu Diulang", value: 18, color: "#EF4444" },
      ];

  const sum = segments.reduce((acc, s) => acc + s.value, 0) || 1;
  const radius = 38;
  const circumference = 2 * Math.PI * radius;

  let cumulativeOffset = 0;

  const masteryPct =
    totalQuestions > 0 ? Math.round((masteredCount / totalQuestions) * 100) : 0;

  return (
    <div className="flex items-center gap-4 sm:gap-6">
      {/* SVG Multi-segment Donut Chart (PelajarIn signature card left) */}
      <div className="relative w-[104px] h-[104px] sm:w-[116px] sm:h-[116px] shrink-0 flex items-center justify-center">
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full -rotate-90"
          role="img"
          aria-label={`Progres belajar SAP AC010: ${masteryPct}% dikuasai`}
        >
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="var(--surface-muted)"
            strokeWidth="16"
          />
          {segments.map((seg, idx) => {
            if (seg.value <= 0) return null;
            const fraction = seg.value / sum;
            const dashLength = Math.max(0, fraction * circumference - 2.2);
            const dashOffset = -cumulativeOffset;
            cumulativeOffset += fraction * circumference;

            return (
              <circle
                key={idx}
                cx="50"
                cy="50"
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth="16"
                strokeDasharray={`${dashLength} ${circumference}`}
                strokeDashoffset={dashOffset}
                strokeLinecap="butt"
                className="transition-all duration-500 ease-out"
              />
            );
          })}
        </svg>

        {/* Center Metric */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
          <span className="text-lg sm:text-xl font-extrabold leading-none text-[var(--text-primary)]">
            {averageScore !== null ? `${averageScore}%` : `${totalQuestions}`}
          </span>
          <span className="text-[10px] font-semibold text-[var(--text-muted)] mt-0.5">
            {averageScore !== null ? "Rata-rata" : "Total Soal"}
          </span>
        </div>
      </div>

      {/* 4-Row Legend (PelajarIn signature card right) */}
      <div className="flex-1 min-w-0 grid grid-cols-1 gap-2">
        <LegendRow
          dotClass="bg-[#3B82F6] ring-[#3B82F6]/20"
          label="Total soal tersedia"
          value={`${totalQuestions} soal`}
        />
        <LegendRow
          dotClass="bg-[#FACC15] ring-[#FACC15]/25"
          label="Total quiz dikerjakan"
          value={`${quizzesCompleted}x`}
        />
        <LegendRow
          dotClass="bg-[#22C55E] ring-[#22C55E]/20"
          label="Soal dikuasai (benar)"
          value={`${masteredCount}/${totalQuestions}`}
        />
        <LegendRow
          dotClass="bg-[#EF4444] ring-[#EF4444]/20"
          label="Bank soal salah"
          value={`${wrongCount} soal`}
          highlightError={wrongCount > 0}
        />
      </div>
    </div>
  );
}

function LegendRow({
  dotClass,
  label,
  value,
  highlightError = false,
}: {
  dotClass: string;
  label: string;
  value: string;
  highlightError?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-2 text-xs sm:text-[13px]">
      <div className="flex items-center gap-2 min-w-0">
        <span
          className={`w-3 h-3 rounded-[4px] shrink-0 ring-4 ${dotClass}`}
          aria-hidden="true"
        />
        <span className="text-[var(--text-secondary)] truncate font-medium">
          {label}
        </span>
      </div>
      <span
        className={`font-bold shrink-0 tabular-nums ${
          highlightError ? "text-[#EF4444] dark:text-[#F87171]" : "text-[var(--text-primary)]"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

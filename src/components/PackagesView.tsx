"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Play,
  Timer,
  AlertTriangle,
  Sparkles,
} from "lucide-react";
import { QUESTIONS, TOPICS, type TopicId } from "@/data/questions";
import type { QuizHistory, QuizMode } from "@/lib/quiz-utils";
import { TopicIcon } from "./TopicIcon";

interface PackagesViewProps {
  history: QuizHistory;
  onBack: () => void;
  onStartTopic: (topicId: TopicId, mode: QuizMode) => void;
  onStartFull: (mode: QuizMode) => void;
  onStartWrong: () => void;
  onOpenStudyTopic: (topicId: TopicId) => void;
}

type PackageSubTab = "quiz" | "simulasi" | "materi";

export function PackagesView({
  history,
  onBack,
  onStartTopic,
  onStartFull,
  onStartWrong,
  onOpenStudyTopic,
}: PackagesViewProps) {
  const [subTab, setSubTab] = useState<PackageSubTab>("quiz");

  const masteredSet = new Set(history.masteredQuestions);

  return (
    <div className="animate-fade-up">
      {/* PelajarIn Curved Purple Topic Banner (mirrors the top-right screen of the reference image) */}
      <header className="relative overflow-hidden pelajar-gradient text-white rounded-b-[28px] lg:rounded-[28px] px-5 pt-safe pb-7 lg:px-8 lg:py-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-10 w-44 h-44 rounded-full bg-white/10"
        />

        <div className="relative z-10 flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="Kembali ke Beranda"
            className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <div className="min-w-0">
            <h1 className="text-lg sm:text-xl font-extrabold truncate">
              Paket Latihan SAP AC010
            </h1>
            <p className="text-xs text-white/80 font-medium">
              6 Modul Topik • 64 Soal Verified Batch 1 &amp; 2
            </p>
          </div>
        </div>
      </header>

      <div className="px-4 sm:px-6 lg:px-0 mt-5 space-y-5">
        {/* PelajarIn Segmented Tabs (Materi | Simulasi | Quiz) */}
        <div
          role="tablist"
          aria-label="Kategori Paket"
          className="grid grid-cols-3 gap-1.5 p-1.5 rounded-2xl bg-[var(--surface)] border border-[var(--border-subtle)] shadow-sm"
        >
          {(
            [
              { id: "materi", label: "Materi" },
              { id: "simulasi", label: "Simulasi" },
              { id: "quiz", label: "Quiz" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={subTab === tab.id}
              onClick={() => setSubTab(tab.id)}
              className={`min-h-[40px] rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                subTab === tab.id
                  ? "bg-[var(--brand-soft)] text-[#6C4CE6] dark:text-[#C4B5FD] ring-1 ring-[#6C4CE6]/25"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Full 64-Question Package Card */}
        <div className="pelajar-card rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-l-4 border-l-[#6C4CE6]">
          <div className="flex items-center gap-3.5 min-w-0">
            <TopicIcon topicId="all" size="md" />
            <div className="min-w-0">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#6C4CE6] dark:text-[#A78BFA] mb-0.5">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                Paket Lengkap
              </div>
              <h2 className="text-sm sm:text-base font-extrabold text-[var(--text-primary)] truncate">
                Full SAP AC010 Exam (Batch 1 &amp; 2)
              </h2>
              <p className="text-xs text-[var(--text-muted)] font-medium">
                {QUESTIONS.length} Soal • {history.masteredQuestions.length} Dikuasai
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                onStartFull(subTab === "simulasi" ? "exam" : "practice")
              }
              className="flex-1 sm:flex-initial min-h-[42px] inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-xl bg-[#6C4CE6] hover:bg-[#5B3BD6] text-white text-xs sm:text-sm font-bold shadow-sm transition-colors cursor-pointer"
            >
              {subTab === "simulasi" ? (
                <Timer className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              )}
              <span>{subTab === "simulasi" ? "Mulai Ujian" : "Kerjakan"}</span>
            </button>
          </div>
        </div>

        {/* Wrong Questions Card (if any) */}
        {history.wrongQuestions.length > 0 && (
          <div className="pelajar-card rounded-2xl p-4 flex items-center justify-between gap-3 border-l-4 border-l-[#EF4444]">
            <div className="flex items-center gap-3.5 min-w-0">
              <TopicIcon topicId="wrong" size="md" />
              <div className="min-w-0">
                <div className="text-sm font-extrabold text-[var(--text-primary)] truncate">
                  Bank Soal Salah (Remedial)
                </div>
                <div className="text-xs text-[#EF4444] dark:text-[#F87171] font-semibold inline-flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                  {history.wrongQuestions.length} Soal perlu diperbaiki
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onStartWrong}
              className="min-h-[40px] px-4 py-2 rounded-xl bg-[#EF4444] hover:bg-[#DC2626] text-white text-xs font-bold transition-colors cursor-pointer shrink-0"
            >
              Latih
            </button>
          </div>
        )}

        {/* Stacked Topic List Cards (PelajarIn Quiz List style with green check / purple Kerjakan button) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {TOPICS.map((topic) => {
            const topicQs = QUESTIONS.filter((q) => q.topic === topic.id);
            const topicMastered = topicQs.filter((q) =>
              masteredSet.has(q.id)
            ).length;
            const isComplete =
              topicQs.length > 0 && topicMastered === topicQs.length;

            return (
              <div
                key={topic.id}
                className="pelajar-card-interactive rounded-2xl p-4 flex items-center justify-between gap-3.5"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <TopicIcon topicId={topic.id} size="md" />
                  <div className="min-w-0">
                    <h3 className="text-sm font-extrabold text-[var(--text-primary)] truncate">
                      {topic.title}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)] truncate mt-0.5">
                      {topic.subtitle}
                    </p>
                    <div className="mt-1.5 flex items-center gap-2 text-[11px] font-bold">
                      <span className="text-[#6C4CE6] dark:text-[#A78BFA]">
                        {topicQs.length} Soal
                      </span>
                      <span className="text-[var(--text-muted)]">•</span>
                      <span className="text-[var(--text-secondary)]">
                        {topicMastered}/{topicQs.length} benar
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {isComplete && (
                    <CheckCircle2
                      className="w-6 h-6 text-[#22C55E]"
                      aria-label="Topik selesai dikuasai"
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      if (subTab === "materi") {
                        onOpenStudyTopic(topic.id);
                      } else {
                        onStartTopic(
                          topic.id,
                          subTab === "simulasi" ? "exam" : "practice"
                        );
                      }
                    }}
                    className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      isComplete
                        ? "bg-[var(--brand-soft)] hover:bg-[var(--brand-soft-hover)] text-[#6C4CE6] dark:text-[#C4B5FD]"
                        : "bg-[#6C4CE6] hover:bg-[#5B3BD6] text-white shadow-sm"
                    }`}
                  >
                    {subTab === "materi"
                      ? "Baca"
                      : isComplete
                        ? "Ulangi"
                        : "Kerjakan"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

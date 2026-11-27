"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  Trophy,
  Award,
  BookOpen,
  RotateCcw,
  Share2,
  CheckCircle2,
  XCircle,
  Clock,
  RefreshCw,
} from "lucide-react";
import { TOPIC_MAP, type TopicId } from "@/data/questions";
import {
  formatTime,
  type QuizHistory,
  type QuizMode,
  type QuizQuestion,
} from "@/lib/quiz-utils";
import { TopicIcon } from "./TopicIcon";

interface ResultsViewProps {
  questions: QuizQuestion[];
  answers: Record<string, number>;
  mode: QuizMode;
  sessionLabel: string;
  elapsedSec: number;
  history: QuizHistory;
  onRetrySame: () => void;
  onRetryIncorrect: () => void;
  onShare: (summaryText: string) => void;
  onBackHome: () => void;
}

type ReviewFilter = "all" | "correct" | "incorrect";

export function ResultsView({
  questions,
  answers,
  mode,
  sessionLabel,
  elapsedSec,
  history,
  onRetrySame,
  onRetryIncorrect,
  onShare,
  onBackHome,
}: ResultsViewProps) {
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>("all");
  const reviewRef = useRef<HTMLElement | null>(null);

  const stats = useMemo(() => {
    let correct = 0;
    let unanswered = 0;
    const topicBreakdown: Record<string, { correct: number; total: number }> = {};

    for (const q of questions) {
      if (!topicBreakdown[q.topic]) {
        topicBreakdown[q.topic] = { correct: 0, total: 0 };
      }
      topicBreakdown[q.topic].total += 1;

      const userChoice = answers[q.id];
      if (userChoice === undefined) {
        unanswered += 1;
      } else if (q.displayOptions[userChoice]?.originalIdx === q.correctAnswer) {
        correct += 1;
        topicBreakdown[q.topic].correct += 1;
      }
    }

    const total = questions.length;
    const wrong = total - correct;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;

    return {
      correct,
      wrong,
      unanswered,
      total,
      pct,
      timeStr: formatTime(elapsedSec),
      topicBreakdown,
    };
  }, [questions, answers, elapsedSec]);

  const verdict =
    stats.pct >= 85
      ? {
          title: "Excellent Job!",
          subtitle: "Penguasaan materi SAP AC010 sangat kuat",
          Icon: Trophy,
          badgeBg: "bg-[#FEF3C7] text-[#D97706] dark:bg-[#3F2E14] dark:text-[#FBBF24]",
        }
      : stats.pct >= 75
        ? {
            title: "Lulus! (Passed)",
            subtitle: "Skor kamu sudah melampaui ambang kelulusan 75%",
            Icon: Award,
            badgeBg: "bg-[#DCFCE7] text-[#16A34A] dark:bg-[#133325] dark:text-[#4ADE80]",
          }
        : {
            title: "Terus Belajar!",
            subtitle: "Ulangi soal yang salah untuk meningkatkan skormu",
            Icon: BookOpen,
            badgeBg: "bg-[#EDE9FE] text-[#6C4CE6] dark:bg-[#2B2257] dark:text-[#C4B5FD]",
          };

  const VerdictIcon = verdict.Icon;

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      const userChoice = answers[q.id];
      const isRight =
        userChoice !== undefined &&
        q.displayOptions[userChoice]?.originalIdx === q.correctAnswer;
      if (reviewFilter === "correct") return isRight;
      if (reviewFilter === "incorrect") return !isRight;
      return true;
    });
  }, [questions, answers, reviewFilter]);

  const handleShareClick = () => {
    const text = [
      `SAP AC010 Quiz Result — ${sessionLabel}`,
      `Mode: ${mode === "practice" ? "Practice Mode" : "Exam Mode"}`,
      `Score: ${stats.correct}/${stats.total} (${stats.pct}%)`,
      `Time Taken: ${stats.timeStr}`,
      `Latihan SAP AC010 Exam Studio`,
    ].join("\n");
    onShare(text);
  };

  const scrollToReview = () => {
    reviewRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="animate-fade-up">
      {/* PelajarIn Curved Purple "Hasil Quiz" Header */}
      <header className="relative overflow-hidden pelajar-gradient text-white rounded-b-[32px] lg:rounded-[28px] px-5 pt-safe pb-24 lg:px-8 lg:pt-7 lg:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-10 w-44 h-44 rounded-full bg-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 -left-10 w-36 h-36 rounded-full bg-[#4728BF]/35"
        />

        <div className="relative z-10 flex items-center justify-between">
          <button
            type="button"
            onClick={onBackHome}
            aria-label="Kembali ke Beranda"
            className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <h1 className="text-base sm:text-lg font-extrabold">Hasil Quiz</h1>
          <button
            type="button"
            onClick={handleShareClick}
            aria-label="Bagikan hasil quiz"
            className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer"
          >
            <Share2 className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      <div className="px-4 sm:px-6 lg:px-0 space-y-6">
        {/* PelajarIn Overlapping White Result Summary Card */}
        <section className="-mt-16 relative z-20 pelajar-card rounded-[24px] p-5 sm:p-7 text-center">
          {/* Avatar / Badge overlapping top edge like PelajarIn Hasil Quiz */}
          <div className="-mt-12 mb-3 flex justify-center">
            <div
              className={`w-16 h-16 rounded-full ring-4 ring-[var(--surface)] shadow-md flex items-center justify-center ${verdict.badgeBg}`}
            >
              <VerdictIcon className="w-8 h-8" aria-hidden="true" />
            </div>
          </div>

          <h2 className="text-lg sm:text-xl font-extrabold text-[var(--text-primary)]">
            {verdict.title}
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] font-medium mt-0.5">
            {sessionLabel} • {verdict.subtitle}
          </p>

          {/* 3-Column Metrics Row (PelajarIn signature: Poin Jawaban | Jawaban Benar | Jawaban Salah) */}
          <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-4 py-4 border-y border-[var(--border-subtle)]">
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#6C4CE6] dark:text-[#A78BFA] tabular-nums">
                {stats.pct}
              </div>
              <div className="text-[11px] sm:text-xs font-semibold text-[var(--text-muted)] mt-0.5">
                Poin Jawaban
              </div>
            </div>
            <div className="border-x border-[var(--border-subtle)]">
              <div className="text-2xl sm:text-3xl font-extrabold text-[#22C55E] tabular-nums">
                {stats.correct}/{stats.total}
              </div>
              <div className="text-[11px] sm:text-xs font-semibold text-[var(--text-muted)] mt-0.5">
                Jawaban Benar
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#EF4444] tabular-nums">
                {stats.wrong}/{stats.total}
              </div>
              <div className="text-[11px] sm:text-xs font-semibold text-[var(--text-muted)] mt-0.5">
                Jawaban Salah
              </div>
            </div>
          </div>

          {/* 2-Column Summary Row (PelajarIn signature: Total Poin & Waktu / Total Quiz) */}
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div className="p-3 rounded-2xl bg-[var(--surface-subtle)]">
              <div className="text-lg sm:text-xl font-extrabold text-[var(--text-primary)] inline-flex items-center gap-1.5 tabular-nums">
                <Clock className="w-4 h-4 text-[#6C4CE6]" aria-hidden="true" />
                {stats.timeStr}
              </div>
              <div className="text-[11px] sm:text-xs font-semibold text-[var(--text-muted)]">
                Waktu Pengerjaan
              </div>
            </div>
            <div className="p-3 rounded-2xl bg-[var(--surface-subtle)]">
              <div className="text-lg sm:text-xl font-extrabold text-[var(--text-primary)] tabular-nums">
                {history.completed}
              </div>
              <div className="text-[11px] sm:text-xs font-semibold text-[var(--text-muted)]">
                Total Quiz Dikerjakan
              </div>
            </div>
          </div>

          {/* Dual PelajarIn CTA Buttons + Extra Actions */}
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <button
              type="button"
              onClick={onBackHome}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] hover:bg-[var(--surface-muted)] text-[var(--text-primary)] text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              Kembali
            </button>
            <button
              type="button"
              onClick={scrollToReview}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#6C4CE6] hover:bg-[#5B3BD6] text-white text-xs sm:text-sm font-bold shadow-md shadow-[#6C4CE6]/25 transition-colors cursor-pointer"
            >
              Lihat Jawaban
            </button>
            <button
              type="button"
              onClick={onRetrySame}
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--brand-soft)] hover:bg-[var(--brand-soft-hover)] text-[#6C4CE6] dark:text-[#C4B5FD] text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Ulangi Quiz</span>
            </button>
            {stats.wrong > 0 ? (
              <button
                type="button"
                onClick={onRetryIncorrect}
                className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#FEF2F2] dark:bg-[#361923] hover:bg-[#FEE2E2] text-[#EF4444] dark:text-[#FCA5A5] text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" aria-hidden="true" />
                <span>Ulangi Salah ({stats.wrong})</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleShareClick}
                className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--surface-muted)] hover:bg-[var(--border-subtle)] text-[var(--text-primary)] text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4" aria-hidden="true" />
                <span>Bagikan</span>
              </button>
            )}
          </div>
        </section>

        {/* Per-Topic Performance Breakdown (PelajarIn stacked reward-list card style) */}
        <section aria-labelledby="breakdown-heading" className="space-y-3">
          <h3
            id="breakdown-heading"
            className="text-base font-extrabold text-[var(--text-primary)]"
          >
            Ringkasan Per Modul
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {Object.entries(stats.topicBreakdown).map(([tId, data]) => {
              const meta = TOPIC_MAP[tId as TopicId];
              const topicPct = Math.round((data.correct / data.total) * 100);
              return (
                <div
                  key={tId}
                  className="pelajar-card rounded-2xl p-3.5 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <TopicIcon topicId={tId as TopicId} size="sm" />
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[var(--text-primary)] truncate">
                        {meta.title}
                      </div>
                      <div className="text-xs text-[var(--text-muted)]">
                        {data.correct} benar dari {data.total} soal
                      </div>
                    </div>
                  </div>
                  <span
                    className={`text-sm font-extrabold tabular-nums shrink-0 ${
                      topicPct >= 75
                        ? "text-[#22C55E]"
                        : topicPct >= 50
                          ? "text-[#F59E0B]"
                          : "text-[#EF4444]"
                    }`}
                  >
                    {topicPct}%
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Detailed Question Review */}
        <section
          ref={reviewRef}
          aria-labelledby="review-heading"
          className="space-y-4 scroll-mt-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h3
              id="review-heading"
              className="text-base sm:text-lg font-extrabold text-[var(--text-primary)]"
            >
              Review Jawaban &amp; Pembahasan
            </h3>

            <div className="inline-flex p-1 rounded-xl bg-[var(--surface)] border border-[var(--border-subtle)] self-start">
              {(
                [
                  { id: "all", label: `Semua (${stats.total})` },
                  { id: "correct", label: `Benar (${stats.correct})` },
                  { id: "incorrect", label: `Salah (${stats.wrong})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setReviewFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    reviewFilter === tab.id
                      ? "bg-[#6C4CE6] text-white"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3.5">
            {filteredQuestions.map((q) => {
              const originalIndex = questions.findIndex((item) => item.id === q.id);
              const userChoice = answers[q.id];
              const pickedOption =
                userChoice === undefined ? null : q.displayOptions[userChoice];
              const isRight =
                pickedOption !== null &&
                pickedOption.originalIdx === q.correctAnswer;

              return (
                <article
                  key={q.id}
                  className="pelajar-card rounded-2xl p-4 sm:p-5 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="text-sm sm:text-[15px] font-bold text-[var(--text-primary)] leading-snug">
                      <span className="text-[#6C4CE6] dark:text-[#A78BFA] mr-1.5">
                        {originalIndex + 1}.
                      </span>
                      {q.question}
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold shrink-0 ${
                        isRight
                          ? "bg-[#ECFDF3] dark:bg-[#132E23] text-[#16A34A] dark:text-[#4ADE80]"
                          : "bg-[#FEF2F2] dark:bg-[#361923] text-[#EF4444] dark:text-[#F87171]"
                      }`}
                    >
                      {isRight ? (
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      {isRight ? "Benar" : "Salah"}
                    </span>
                  </div>

                  <div className="space-y-1.5 text-xs sm:text-sm">
                    <div
                      className={`px-3 py-2 rounded-xl font-medium ${
                        isRight
                          ? "bg-[#ECFDF3] dark:bg-[#132E23] text-[#15803D] dark:text-[#86EFAC]"
                          : "bg-[#FEF2F2] dark:bg-[#361923] text-[#B91C1C] dark:text-[#FCA5A5]"
                      }`}
                    >
                      <span className="font-bold">Jawaban Kamu: </span>
                      {pickedOption ? pickedOption.text : "Tidak dijawab"}
                    </div>

                    {!isRight && (
                      <div className="px-3 py-2 rounded-xl bg-[var(--highlight-bg)] text-[var(--highlight-text)] border border-[var(--highlight-border)] font-semibold">
                        <span className="font-extrabold">Kunci Jawaban: </span>
                        {q.options[q.correctAnswer]}
                      </div>
                    )}
                  </div>

                  {q.explanation && (
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed border-l-3 border-[#6C4CE6] pl-3">
                      {q.explanation}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}

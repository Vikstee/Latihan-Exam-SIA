"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  CheckCircle2,
  XCircle,
  BookMarked,
  Send,
  LogOut,
  AlertTriangle,
} from "lucide-react";
import { TOPIC_MAP } from "@/data/questions";
import {
  formatTime,
  optionLetter,
  type QuizMode,
  type QuizQuestion,
} from "@/lib/quiz-utils";

interface QuizViewProps {
  questions: QuizQuestion[];
  currentIndex: number;
  mode: QuizMode;
  sessionLabel: string;
  answers: Record<string, number>;
  revealed: Record<string, boolean>;
  elapsedSec: number;
  remainingSec: number;
  onSelectOption: (optionIdx: number) => void;
  onGoToIndex: (index: number) => void;
  onNext: () => void;
  onPrev: () => void;
  onSubmitExam: () => void;
  onQuit: () => void;
}

export function QuizView({
  questions,
  currentIndex,
  mode,
  sessionLabel,
  answers,
  revealed,
  elapsedSec,
  remainingSec,
  onSelectOption,
  onGoToIndex,
  onNext,
  onPrev,
  onSubmitExam,
  onQuit,
}: QuizViewProps) {
  const [confirmQuit, setConfirmQuit] = useState(false);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const pillContainerRef = useRef<HTMLDivElement | null>(null);

  const currentQ = questions[currentIndex];
  const isRevealed = Boolean(currentQ && revealed[currentQ.id]);
  const selectedIdx = currentQ ? answers[currentQ.id] : undefined;
  const answeredCount = Object.keys(answers).length;
  const unansweredCount = Math.max(0, questions.length - answeredCount);

  // Auto-scroll active number pill into view smoothly
  useEffect(() => {
    const container = pillContainerRef.current;
    if (!container) return;
    const activePill = container.querySelector(
      `[data-pill-index="${currentIndex}"]`
    ) as HTMLElement | null;
    if (activePill) {
      activePill.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [currentIndex]);

  // Desktop keyboard shortcuts (A-F / 1-6 to pick option, arrows/Enter to navigate)
  useEffect(() => {
    if (!currentQ || confirmQuit || confirmSubmit) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      const key = e.key.toLowerCase();

      // Number keys 1-6 or letters a-f
      if (/^[1-6]$/.test(key)) {
        const idx = parseInt(key, 10) - 1;
        if (idx < currentQ.displayOptions.length && !(mode === "practice" && isRevealed)) {
          e.preventDefault();
          onSelectOption(idx);
        }
      } else if (/^[a-f]$/.test(key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const idx = key.charCodeAt(0) - 97;
        if (idx < currentQ.displayOptions.length && !(mode === "practice" && isRevealed)) {
          e.preventDefault();
          onSelectOption(idx);
        }
      } else if (e.key === "ArrowRight" || (e.key === "Enter" && mode === "practice" && isRevealed)) {
        if (mode === "exam" && currentIndex < questions.length - 1) {
          e.preventDefault();
          onNext();
        } else if (mode === "practice" && isRevealed) {
          e.preventDefault();
          onNext();
        }
      } else if (e.key === "ArrowLeft" && mode === "exam" && currentIndex > 0) {
        e.preventDefault();
        onPrev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    currentQ,
    currentIndex,
    questions.length,
    mode,
    isRevealed,
    confirmQuit,
    confirmSubmit,
    onSelectOption,
    onNext,
    onPrev,
  ]);

  if (!currentQ) return null;

  const topicMeta = TOPIC_MAP[currentQ.topic];
  const progressPct =
    questions.length > 0
      ? Math.round(
          ((currentIndex + (mode === "practice" && isRevealed ? 1 : 0)) /
            questions.length) *
            100
        )
      : 0;
  const isWarningTime = mode === "exam" && remainingSec < 60;

  return (
    <div className="animate-fade-up">
      {/* PelajarIn Curved Purple Quiz Header */}
      <header className="relative overflow-hidden pelajar-gradient text-white rounded-b-[26px] lg:rounded-[26px] px-4 sm:px-6 pt-safe pb-5 lg:py-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-8 w-40 h-40 rounded-full bg-white/10"
        />
        <div className="relative z-10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setConfirmQuit(true)}
              aria-label="Keluar dari quiz"
              className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-base font-extrabold truncate">
                {sessionLabel}
              </h1>
              <p className="text-xs text-white/80 font-medium">
                {mode === "exam" ? "Exam Mode" : "Practice Mode"} • Soal{" "}
                {currentIndex + 1} dari {questions.length}
              </p>
            </div>
          </div>

          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs sm:text-sm font-extrabold tabular-nums shrink-0 ${
              isWarningTime
                ? "bg-[#EF4444] text-white animate-pulse"
                : "bg-white/20 backdrop-blur-sm text-white"
            }`}
            aria-label={mode === "exam" ? "Sisa waktu ujian" : "Waktu berjalan"}
          >
            <Clock className="w-4 h-4" aria-hidden="true" />
            <span>{formatTime(mode === "exam" ? remainingSec : elapsedSec)}</span>
          </div>
        </div>

        {/* Smooth Progress Bar */}
        <div className="relative z-10 mt-4">
          <div className="w-full h-2 rounded-full bg-white/20 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#FACC15] transition-all duration-300 ease-out"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </header>

      <div className="px-4 sm:px-6 lg:px-0 mt-4 space-y-4">
        {/* PelajarIn Numbered Question Pills Strip (1 2 3 4 5 ...) */}
        <div
          ref={pillContainerRef}
          aria-label="Navigasi Nomor Soal"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1"
        >
          {questions.map((q, idx) => {
            const isActive = idx === currentIndex;
            const userChoice = answers[q.id];
            const isAnswered = userChoice !== undefined;
            const qRevealed = Boolean(revealed[q.id]);
            const isCorrect =
              isAnswered &&
              q.displayOptions[userChoice]?.originalIdx === q.correctAnswer;

            let pillClass =
              "bg-[var(--surface)] text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:border-[#6C4CE6]";

            if (isActive) {
              pillClass =
                "bg-[#6C4CE6] text-white border border-[#6C4CE6] shadow-md shadow-[#6C4CE6]/30";
            } else if (mode === "practice" && qRevealed) {
              pillClass = isCorrect
                ? "bg-[#ECFDF3] dark:bg-[#132E23] text-[#16A34A] dark:text-[#4ADE80] border border-[#22C55E]/40"
                : "bg-[#FEF2F2] dark:bg-[#361923] text-[#EF4444] dark:text-[#F87171] border border-[#EF4444]/40";
            } else if (isAnswered) {
              pillClass =
                "bg-[var(--brand-soft)] text-[#6C4CE6] dark:text-[#C4B5FD] border border-[#6C4CE6]/30";
            }

            const canJump = mode === "exam" || qRevealed || idx <= currentIndex;

            return (
              <button
                key={q.id}
                type="button"
                data-pill-index={idx}
                disabled={!canJump}
                onClick={() => canJump && onGoToIndex(idx)}
                className={`min-w-[40px] h-10 px-2.5 rounded-xl text-xs font-extrabold tabular-nums transition-all shrink-0 ${pillClass} ${
                  canJump ? "cursor-pointer" : "opacity-55 cursor-not-allowed"
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        {/* Question Card */}
        <article className="pelajar-card rounded-[24px] p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${topicMeta.badgeBg}`}
            >
              {topicMeta.shortTitle}
            </span>
            <span className="text-xs font-bold text-[var(--text-muted)]">
              Bank Soal #{currentQ.number} • {currentQ.id.toUpperCase()}
            </span>
          </div>

          <h2 className="text-base sm:text-lg lg:text-[19px] font-bold leading-relaxed text-[var(--text-primary)] max-w-[72ch]">
            {currentQ.question}
          </h2>

          {/* Answer Options List */}
          <div className="space-y-3" role="radiogroup" aria-label="Pilihan Jawaban">
            {currentQ.displayOptions.map((opt, idx) => {
              const isSelected = selectedIdx === idx;
              const isRightOption = opt.originalIdx === currentQ.correctAnswer;

              let cardState =
                "bg-[var(--surface)] border-[var(--border-subtle)] hover:border-[#6C4CE6] hover:bg-[var(--brand-soft)]/50";
              let badgeState =
                "bg-[var(--surface-muted)] text-[var(--text-secondary)]";

              if (isRevealed) {
                if (isRightOption) {
                  cardState =
                    "bg-[#ECFDF3] dark:bg-[#132E23] border-[#22C55E] ring-1 ring-[#22C55E]/30";
                  badgeState = "bg-[#22C55E] text-white";
                } else if (isSelected) {
                  cardState =
                    "bg-[#FEF2F2] dark:bg-[#361923] border-[#EF4444] ring-1 ring-[#EF4444]/30";
                  badgeState = "bg-[#EF4444] text-white";
                } else {
                  cardState =
                    "bg-[var(--surface)] border-[var(--border-subtle)] opacity-70";
                }
              } else if (isSelected) {
                cardState =
                  "bg-[var(--brand-soft)] border-[#6C4CE6] ring-2 ring-[#6C4CE6]/20";
                badgeState = "bg-[#6C4CE6] text-white";
              }

              return (
                <button
                  key={`${currentQ.id}-${idx}`}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={mode === "practice" && isRevealed}
                  onClick={() => onSelectOption(idx)}
                  className={`w-full min-h-[54px] text-left p-3.5 sm:p-4 rounded-2xl border-2 flex items-start gap-3.5 transition-all ${cardState} ${
                    mode === "practice" && isRevealed
                      ? "cursor-default"
                      : "cursor-pointer active:scale-[0.992]"
                  } focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6C4CE6]`}
                >
                  <span
                    className={`w-8 h-8 rounded-xl text-xs sm:text-sm font-extrabold flex items-center justify-center shrink-0 transition-colors ${badgeState}`}
                  >
                    {optionLetter(idx)}
                  </span>

                  <span className="flex-1 text-sm sm:text-[15px] font-semibold leading-snug text-[var(--text-primary)] pt-1">
                    {opt.text}
                  </span>

                  {isRevealed && isRightOption && (
                    <CheckCircle2
                      className="w-5 h-5 text-[#22C55E] shrink-0 mt-1"
                      aria-label="Jawaban benar"
                    />
                  )}
                  {isRevealed && isSelected && !isRightOption && (
                    <XCircle
                      className="w-5 h-5 text-[#EF4444] shrink-0 mt-1"
                      aria-label="Jawaban salah"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Practice Mode Instant Explanation & Verified Yellow Highlight */}
          {mode === "practice" && isRevealed && (
            <div className="rounded-2xl p-4 sm:p-5 bg-[var(--surface-subtle)] border border-[var(--border-strong)] space-y-2.5 animate-fade-up">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-[#6C4CE6] dark:text-[#C4B5FD]">
                <BookMarked className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Pembahasan &amp; Kunci Jawaban (PDF Highlight)</span>
              </div>
              <div className="text-sm text-[var(--text-primary)] leading-relaxed">
                Jawaban yang benar:{" "}
                <span className="inline-block px-2 py-0.5 rounded-md font-bold bg-[var(--highlight-bg)] text-[var(--highlight-text)] border border-[var(--highlight-border)]">
                  {currentQ.options[currentQ.correctAnswer]}
                </span>
              </div>
              {currentQ.explanation && (
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {currentQ.explanation}
                </p>
              )}
            </div>
          )}

          {/* Action Bar */}
          <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setConfirmQuit(true)}
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--surface-muted)] hover:bg-[#FEF2F2] dark:hover:bg-[#361923] text-[var(--text-secondary)] hover:text-[#EF4444] text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>Keluar</span>
            </button>

            <div className="flex items-center gap-2.5 ml-auto">
              {mode === "exam" && (
                <>
                  <button
                    type="button"
                    disabled={currentIndex === 0}
                    onClick={onPrev}
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--surface-muted)] hover:bg-[var(--brand-soft)] text-[var(--text-primary)] disabled:opacity-40 disabled:cursor-not-allowed text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>Prev</span>
                  </button>

                  {currentIndex < questions.length - 1 ? (
                    <button
                      type="button"
                      onClick={onNext}
                      className="min-h-[44px] inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#6C4CE6] hover:bg-[#5B3BD6] text-white text-xs sm:text-sm font-bold shadow-md shadow-[#6C4CE6]/20 transition-colors cursor-pointer"
                    >
                      <span>Lanjut</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmSubmit(true)}
                      className="min-h-[44px] inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-white text-xs sm:text-sm font-bold shadow-md shadow-[#22C55E]/20 transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Kumpulkan</span>
                    </button>
                  )}
                </>
              )}

              {mode === "practice" && (
                <button
                  type="button"
                  disabled={!isRevealed}
                  onClick={onNext}
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-[#6C4CE6] hover:bg-[#5B3BD6] disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-bold shadow-md shadow-[#6C4CE6]/20 transition-all cursor-pointer"
                >
                  <span>
                    {currentIndex < questions.length - 1
                      ? "Soal Berikutnya"
                      : "Lihat Hasil"}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </article>

        {/* Subtle desktop keyboard hint */}
        <p className="hidden lg:block text-center text-xs text-[var(--text-muted)]">
          Tips keyboard: tekan <kbd className="px-1.5 py-0.5 rounded bg-[var(--surface-muted)] font-mono text-[11px]">A–F</kbd> atau{" "}
          <kbd className="px-1.5 py-0.5 rounded bg-[var(--surface-muted)] font-mono text-[11px]">1–6</kbd> untuk memilih jawaban, dan{" "}
          <kbd className="px-1.5 py-0.5 rounded bg-[var(--surface-muted)] font-mono text-[11px]">→</kbd> /{" "}
          <kbd className="px-1.5 py-0.5 rounded bg-[var(--surface-muted)] font-mono text-[11px]">Enter</kbd> untuk lanjut.
        </p>
      </div>

      {/* Quit Confirmation Modal */}
      {confirmQuit && (
        <ConfirmModal
          title="Keluar dari Sesi Quiz?"
          description="Progres pengerjaan pada sesi ini tidak akan disimpan jika kamu keluar sekarang."
          confirmLabel="Ya, Keluar"
          confirmDanger
          onCancel={() => setConfirmQuit(false)}
          onConfirm={() => {
            setConfirmQuit(false);
            onQuit();
          }}
        />
      )}

      {/* Exam Submit Confirmation Modal */}
      {confirmSubmit && (
        <ConfirmModal
          title="Kumpulkan Ujian Sekarang?"
          description={
            unansweredCount > 0
              ? `Kamu sudah menjawab ${answeredCount} dari ${questions.length} soal (${unansweredCount} soal belum dijawab). Yakin ingin mengumpulkan sekarang?`
              : `Seluruh ${questions.length} soal sudah terjawab. Siap melihat hasil simulasi ujianmu?`
          }
          confirmLabel="Kumpulkan Ujian"
          onCancel={() => setConfirmSubmit(false)}
          onConfirm={() => {
            setConfirmSubmit(false);
            onSubmitExam();
          }}
        />
      )}
    </div>
  );
}

function ConfirmModal({
  title,
  description,
  confirmLabel,
  confirmDanger = false,
  onCancel,
  onConfirm,
}: {
  title: string;
  description: string;
  confirmLabel: string;
  confirmDanger?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#110F22]/60 backdrop-blur-xs"
    >
      <div className="w-full max-w-sm pelajar-card rounded-[24px] p-6 space-y-4 animate-fade-up">
        <div className="w-12 h-12 rounded-2xl bg-[#FEF2F2] dark:bg-[#361923] text-[#EF4444] flex items-center justify-center">
          <AlertTriangle className="w-6 h-6" aria-hidden="true" />
        </div>
        <div>
          <h3 id="modal-title" className="text-base font-extrabold text-[var(--text-primary)]">
            {title}
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1 leading-relaxed">
            {description}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2.5 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[44px] rounded-xl bg-[var(--surface-muted)] hover:bg-[var(--border-subtle)] text-[var(--text-primary)] text-sm font-bold cursor-pointer transition-colors"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`min-h-[44px] rounded-xl text-white text-sm font-bold cursor-pointer transition-colors ${
              confirmDanger
                ? "bg-[#EF4444] hover:bg-[#DC2626]"
                : "bg-[#6C4CE6] hover:bg-[#5B3BD6]"
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

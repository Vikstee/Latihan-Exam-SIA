"use client";

import React from "react";
import {
  Search,
  Moon,
  Sun,
  Play,
  Timer,
  BookOpen,
  SlidersHorizontal,
  Sparkles,
  AlertCircle,
  ChevronRight,
  GraduationCap,
} from "lucide-react";
import { QUESTIONS, TOPICS, type TopicId } from "@/data/questions";
import type { QuizHistory, QuizMode } from "@/lib/quiz-utils";
import { ProgressDonut } from "./ProgressDonut";
import { TopicIcon } from "./TopicIcon";

interface DashboardViewProps {
  history: QuizHistory;
  mode: QuizMode;
  onChangeMode: (m: QuizMode) => void;
  shuffleQuestions: boolean;
  onToggleShuffleQuestions: (v: boolean) => void;
  shuffleOptions: boolean;
  onToggleShuffleOptions: (v: boolean) => void;
  wrongOnly: boolean;
  onToggleWrongOnly: (v: boolean) => void;
  onStartFullQuiz: (overrideMode?: QuizMode) => void;
  onStartTopicQuiz: (topicId: TopicId, mode?: QuizMode) => void;
  onStartWrongQuiz: () => void;
  onOpenStudy: () => void;
  onOpenPackages: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function DashboardView({
  history,
  mode,
  onChangeMode,
  shuffleQuestions,
  onToggleShuffleQuestions,
  shuffleOptions,
  onToggleShuffleOptions,
  wrongOnly,
  onToggleWrongOnly,
  onStartFullQuiz,
  onStartTopicQuiz,
  onStartWrongQuiz,
  onOpenStudy,
  onOpenPackages,
  isDark,
  onToggleTheme,
}: DashboardViewProps) {
  const totalQuestions = QUESTIONS.length;
  const averageScore =
    history.completed > 0
      ? Math.round(history.totalScore / history.completed)
      : null;

  const activeQuestionCount =
    wrongOnly && history.wrongQuestions.length > 0
      ? history.wrongQuestions.length
      : totalQuestions;

  return (
    <div className="animate-fade-up">
      {/* PelajarIn Curved Purple Header */}
      <header className="relative overflow-hidden pelajar-gradient text-white rounded-b-[30px] lg:rounded-[28px] px-5 pt-safe pb-20 lg:px-8 lg:pt-7 lg:pb-16">
        {/* Organic Decorative Shapes (inspired by PelajarIn waves/blobs) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-10 w-48 h-48 rounded-full bg-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-14 -left-12 w-36 h-36 rounded-full bg-[#4728BF]/30"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 right-1/4 w-56 h-56 rounded-full bg-white/[0.06]"
        />

        <div className="relative z-10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm ring-2 ring-white/40 flex items-center justify-center shrink-0">
              <GraduationCap className="w-6 h-6 text-white" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-white/80">
                Selamat Datang di
              </p>
              <h1 className="text-lg sm:text-xl lg:text-2xl font-extrabold tracking-tight truncate">
                SAP AC010 Exam Studio
              </h1>
              <p className="text-xs text-white/80 font-medium truncate">
                Batch 1 &amp; 2 • {totalQuestions} Soal Terverifikasi
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenStudy}
              aria-label="Cari soal di Bank Materi"
              className="w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              <Search className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? "Ganti ke mode terang" : "Ganti ke mode gelap"}
              className="lg:hidden w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              {isDark ? (
                <Sun className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Moon className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <div className="px-4 sm:px-6 lg:px-0 space-y-6">
        {/* Overlapping White Donut Stats Card (PelajarIn signature overlap) */}
        <section
          aria-label="Ringkasan Statistik Belajar"
          className="-mt-14 lg:-mt-10 relative z-20 pelajar-card rounded-[22px] p-4 sm:p-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            <div className="md:col-span-7 lg:col-span-8">
              <ProgressDonut
                totalQuestions={totalQuestions}
                masteredCount={history.masteredQuestions.length}
                wrongCount={history.wrongQuestions.length}
                quizzesCompleted={history.completed}
                averageScore={averageScore}
              />
            </div>

            {/* Quick CTA on right (Tablet & Desktop) / Bottom bar on Mobile */}
            <div className="md:col-span-5 lg:col-span-4 flex flex-row md:flex-col gap-2.5 pt-3 md:pt-0 border-t md:border-t-0 md:border-l border-[var(--border-subtle)] md:pl-5">
              <button
                type="button"
                onClick={() => onStartFullQuiz("practice")}
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#6C4CE6] hover:bg-[#5B3BD6] text-white text-xs sm:text-sm font-bold shadow-md shadow-[#6C4CE6]/20 transition-all cursor-pointer active:scale-[0.98]"
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>Mulai Latihan</span>
              </button>
              <button
                type="button"
                onClick={onOpenStudy}
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--brand-soft)] hover:bg-[var(--brand-soft-hover)] text-[#6C4CE6] dark:text-[#C4B5FD] text-xs sm:text-sm font-bold transition-all cursor-pointer active:scale-[0.98]"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>Study Guide</span>
              </button>
            </div>
          </div>
        </section>

        {/* PelajarIn 4x2 Subject/Topic Grid ("Pelajaran Sekolah" -> "Modul SAP AC010") */}
        <section aria-labelledby="modules-heading">
          <div className="flex items-center justify-between mb-3.5">
            <div>
              <h2
                id="modules-heading"
                className="text-base sm:text-lg font-extrabold text-[var(--text-primary)]"
              >
                Modul SAP AC010
              </h2>
              <p className="text-xs text-[var(--text-muted)] font-medium">
                Pilih topik untuk latihan terfokus atau semua 64 soal
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenPackages}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#6C4CE6] dark:text-[#A78BFA] hover:underline cursor-pointer py-1.5 px-2 rounded-lg"
            >
              Lihat Semua
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-8 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
            {TOPICS.map((topic) => {
              const count = QUESTIONS.filter((q) => q.topic === topic.id).length;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => onStartTopicQuiz(topic.id, "practice")}
                  className="pelajar-card-interactive rounded-2xl p-2.5 sm:p-3.5 flex flex-col items-center text-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6C4CE6]"
                >
                  <TopicIcon topicId={topic.id} size="md" />
                  <div className="min-w-0 w-full">
                    <div className="text-[11px] sm:text-xs font-bold text-[var(--text-primary)] truncate">
                      {topic.shortTitle}
                    </div>
                    <div className="text-[10px] sm:text-[11px] font-semibold text-[var(--text-muted)]">
                      {count} Soal
                    </div>
                  </div>
                </button>
              );
            })}

            {/* Tile 7: Bank Soal Salah */}
            <button
              type="button"
              onClick={onStartWrongQuiz}
              className="pelajar-card-interactive rounded-2xl p-2.5 sm:p-3.5 flex flex-col items-center text-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6C4CE6]"
            >
              <div className="relative">
                <TopicIcon topicId="wrong" size="md" />
                {history.wrongQuestions.length > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-[#EF4444] text-white text-[10px] font-extrabold flex items-center justify-center shadow-sm">
                    {history.wrongQuestions.length}
                  </span>
                )}
              </div>
              <div className="min-w-0 w-full">
                <div className="text-[11px] sm:text-xs font-bold text-[var(--text-primary)] truncate">
                  Soal Salah
                </div>
                <div className="text-[10px] sm:text-[11px] font-semibold text-[var(--text-muted)]">
                  {history.wrongQuestions.length} Item
                </div>
              </div>
            </button>

            {/* Tile 8: Semua Paket */}
            <button
              type="button"
              onClick={onOpenPackages}
              className="pelajar-card-interactive rounded-2xl p-2.5 sm:p-3.5 flex flex-col items-center text-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6C4CE6]"
            >
              <TopicIcon topicId="all" size="md" />
              <div className="min-w-0 w-full">
                <div className="text-[11px] sm:text-xs font-bold text-[var(--text-primary)] truncate">
                  Lainnya
                </div>
                <div className="text-[10px] sm:text-[11px] font-semibold text-[var(--text-muted)]">
                  64 Soal
                </div>
              </div>
            </button>
          </div>
        </section>

        {/* PelajarIn "Live Kelas / Tryout" Featured Cards + Quiz Settings Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left Column: Featured Tryout & Study Cards (PelajarIn Live Kelas Banner Style) */}
          <section className="lg:col-span-7 space-y-4" aria-labelledby="modes-heading">
            <h2
              id="modes-heading"
              className="text-base sm:text-lg font-extrabold text-[var(--text-primary)]"
            >
              Mode Latihan &amp; Simulasi
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Card 1: Tryout / Exam Mode (Purple Banner like "TRYOUT UTBK") */}
              <div className="pelajar-card-interactive rounded-[20px] overflow-hidden flex flex-col">
                <div className="relative h-28 pelajar-gradient p-4 text-white flex flex-col justify-between overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="absolute -right-6 -bottom-6 w-28 h-28 rounded-full bg-white/15"
                  />
                  <span className="inline-flex self-start items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider bg-white/20 backdrop-blur-sm px-2.5 py-1 rounded-full">
                    <Timer className="w-3 h-3" aria-hidden="true" />
                    Simulasi Ujian
                  </span>
                  <div>
                    <div className="text-base font-extrabold leading-tight">
                      TRYOUT SAP AC010
                    </div>
                    <div className="text-[11px] text-white/85 font-medium">
                      64 Soal • Batas Waktu 48 Menit
                    </div>
                  </div>
                </div>
                <div className="p-4 flex items-center justify-between gap-3 flex-1">
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[var(--text-primary)] truncate">
                      Exam Simulation
                    </div>
                    <div className="text-xs text-[var(--text-muted)]">
                      45 detik / soal • Skor akhir
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onStartFullQuiz("exam")}
                    className="min-h-[38px] px-4 py-1.5 rounded-xl bg-[#6C4CE6] hover:bg-[#5B3BD6] text-white text-xs font-bold shadow-sm transition-colors cursor-pointer shrink-0"
                  >
                    Ikuti
                  </button>
                </div>
              </div>

              {/* Card 2: Practice Mode (Coral-Orange Banner like "Siap Ujian" in PelajarIn) */}
              <div className="pelajar-card-interactive rounded-[20px] overflow-hidden flex flex-col">
                <div className="relative h-28 bg-gradient-to-br from-[#F97316] via-[#EF4444] to-[#E11D48] p-4 text-white flex flex-col justify-between overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="absolute -right-6 -bottom-6 w-28 h-28 rounded-full bg-white/15"
                  />
                  <span className="inline-flex self-start items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider bg-white/20 backdrop-blur-sm px-2.5 py-1 rounded-full">
                    <Sparkles className="w-3 h-3" aria-hidden="true" />
                    Mode Belajar
                  </span>
                  <div>
                    <div className="text-base font-extrabold leading-tight">
                      PRACTICE + PEMBAHASAN
                    </div>
                    <div className="text-[11px] text-white/90 font-medium">
                      Jawaban &amp; Highlight PDF Langsung
                    </div>
                  </div>
                </div>
                <div className="p-4 flex items-center justify-between gap-3 flex-1">
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[var(--text-primary)] truncate">
                      Practice Mode
                    </div>
                    <div className="text-xs text-[var(--text-muted)]">
                      Feedback &amp; penjelasan instan
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onStartFullQuiz("practice")}
                    className="min-h-[38px] px-4 py-1.5 rounded-xl bg-[#6C4CE6] hover:bg-[#5B3BD6] text-white text-xs font-bold shadow-sm transition-colors cursor-pointer shrink-0"
                  >
                    Mulai
                  </button>
                </div>
              </div>
            </div>

            {/* Study Center Quick Banner */}
            <button
              type="button"
              onClick={onOpenStudy}
              className="w-full pelajar-card-interactive rounded-[20px] p-4 flex items-center gap-4 text-left cursor-pointer"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#FEF08A] dark:bg-[#4A3D0B] text-[#854D0E] dark:text-[#FEF08A] flex items-center justify-center shrink-0">
                <BookOpen className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-extrabold text-[var(--text-primary)]">
                  Bank Soal &amp; Highlight Kunci Jawaban
                </div>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5 line-clamp-2">
                  Pelajari seluruh 64 soal SAP AC010 lengkap dengan highlight kuning PDF dan penjelasan konsep.
                </p>
              </div>
              <ChevronRight
                className="w-5 h-5 text-[var(--text-muted)] shrink-0"
                aria-hidden="true"
              />
            </button>
          </section>

          {/* Right Column: Quiz Settings Panel (full feature parity with reference app) */}
          <section className="lg:col-span-5" aria-labelledby="settings-heading">
            <h2
              id="settings-heading"
              className="text-base sm:text-lg font-extrabold text-[var(--text-primary)] mb-4"
            >
              Pengaturan Quiz
            </h2>

            <div className="pelajar-card rounded-[22px] p-5 space-y-4">
              {/* Mode Segmented Picker */}
              <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-[var(--surface-muted)]">
                <button
                  type="button"
                  onClick={() => {
                    onChangeMode("practice");
                    onToggleWrongOnly(false);
                  }}
                  className={`min-h-[40px] rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    mode === "practice"
                      ? "bg-[#6C4CE6] text-white shadow-sm"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  Practice Mode
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onChangeMode("exam");
                    onToggleWrongOnly(false);
                  }}
                  className={`min-h-[40px] rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    mode === "exam"
                      ? "bg-[#6C4CE6] text-white shadow-sm"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  Exam Mode
                </button>
              </div>

              {/* Toggles */}
              <div className="divide-y divide-[var(--border-subtle)]">
                <SettingToggle
                  id="toggle-shuffle-q"
                  label="Acak Urutan Soal"
                  description="Mengacak daftar soal setiap mulai"
                  checked={shuffleQuestions}
                  onChange={onToggleShuffleQuestions}
                />
                <SettingToggle
                  id="toggle-shuffle-opt"
                  label="Acak Pilihan (A/B/C/D)"
                  description="Aman untuk opsi 'All of the above'"
                  checked={shuffleOptions}
                  onChange={onToggleShuffleOptions}
                />
                {history.wrongQuestions.length > 0 && (
                  <SettingToggle
                    id="toggle-wrong-only"
                    label="Hanya Soal Pernah Salah"
                    description={`Latih ulang ${history.wrongQuestions.length} soal gagal`}
                    checked={wrongOnly}
                    onChange={onToggleWrongOnly}
                    danger
                  />
                )}
              </div>

              {history.wrongQuestions.length > 0 && !wrongOnly && (
                <div className="flex items-center gap-2 text-xs text-[#B45309] dark:text-[#FCD34D] bg-[#FEF3C7]/70 dark:bg-[#3F2E14]/60 px-3 py-2 rounded-xl font-medium">
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    Ada {history.wrongQuestions.length} soal di Bank Salah yang bisa kamu ulang.
                  </span>
                </div>
              )}

              <button
                type="button"
                onClick={() => onStartFullQuiz()}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-2xl pelajar-gradient text-white text-sm font-extrabold shadow-lg shadow-[#6C4CE6]/25 hover:opacity-95 active:scale-[0.98] transition-all cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
                <span>
                  Mulai {mode === "exam" ? "Simulasi" : "Latihan"} ({activeQuestionCount} Soal)
                </span>
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function SettingToggle({
  id,
  label,
  description,
  checked,
  onChange,
  danger = false,
}: {
  id: string;
  label: string;
  description: string;
  checked: boolean;
  onChange: (val: boolean) => void;
  danger?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-1">
      <label htmlFor={id} className="cursor-pointer min-w-0">
        <div
          className={`text-sm font-bold ${
            danger
              ? "text-[#EF4444] dark:text-[#F87171]"
              : "text-[var(--text-primary)]"
          }`}
        >
          {label}
        </div>
        <div className="text-xs text-[var(--text-muted)]">{description}</div>
      </label>

      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6C4CE6] ${
          checked ? "bg-[#6C4CE6]" : "bg-[var(--border-strong)]"
        }`}
      >
        <span
          className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform ${
            checked ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </button>
    </div>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  Search,
  X,
  CheckCircle2,
  BookOpen,
  AlertCircle,
} from "lucide-react";
import { QUESTIONS, TOPICS, TOPIC_MAP, type TopicId } from "@/data/questions";
import { optionLetter } from "@/lib/quiz-utils";

interface StudyCenterViewProps {
  wrongQuestionIds: string[];
  initialTopic?: TopicId | "all";
  onBack: () => void;
}

export function StudyCenterView({
  wrongQuestionIds,
  initialTopic = "all",
  onBack,
}: StudyCenterViewProps) {
  const [query, setQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<TopicId | "all" | "wrong">(
    initialTopic
  );

  const wrongSet = useMemo(() => new Set(wrongQuestionIds), [wrongQuestionIds]);

  const filteredQuestions = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    return QUESTIONS.filter((item) => {
      if (selectedTopic === "wrong" && !wrongSet.has(item.id)) return false;
      if (
        selectedTopic !== "all" &&
        selectedTopic !== "wrong" &&
        item.topic !== selectedTopic
      ) {
        return false;
      }
      if (!qLower) return true;
      return (
        item.question.toLowerCase().includes(qLower) ||
        item.options.some((opt) => opt.toLowerCase().includes(qLower)) ||
        item.explanation.toLowerCase().includes(qLower) ||
        `#${item.number}`.includes(qLower) ||
        item.id.toLowerCase().includes(qLower)
      );
    });
  }, [query, selectedTopic, wrongSet]);

  return (
    <div className="animate-fade-up">
      {/* PelajarIn Curved Purple Search Header */}
      <header className="relative overflow-hidden pelajar-gradient text-white rounded-b-[28px] lg:rounded-[28px] px-5 pt-safe pb-7 lg:px-8 lg:py-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-8 w-44 h-44 rounded-full bg-white/10"
        />

        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-3">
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
                Bank Soal &amp; Study Guide
              </h1>
              <p className="text-xs text-white/80 font-medium">
                {QUESTIONS.length} Soal SAP AC010 • Kunci jawaban disorot kuning sesuai PDF
              </p>
            </div>
          </div>

          {/* Search Input */}
          <div className="relative">
            <Search
              className="w-5 h-5 text-[#6C4CE6] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari soal, pilihan jawaban, atau pembahasan..."
              aria-label="Cari soal SAP AC010"
              className="w-full min-h-[48px] pl-11 pr-11 rounded-2xl bg-white dark:bg-[#1A1731] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-sm font-medium shadow-lg shadow-[#351F96]/15 focus:outline-2 focus:outline-white"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Hapus pencarian"
                className="w-8 h-8 rounded-full hover:bg-[var(--surface-muted)] text-[var(--text-muted)] flex items-center justify-center absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="px-4 sm:px-6 lg:px-0 mt-5 space-y-5">
        {/* Horizontal Topic Filter Chips */}
        <div
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
          role="group"
          aria-label="Filter berdasarkan modul"
        >
          <FilterChip
            active={selectedTopic === "all"}
            onClick={() => setSelectedTopic("all")}
            label={`Semua (${QUESTIONS.length})`}
          />
          {wrongQuestionIds.length > 0 && (
            <FilterChip
              active={selectedTopic === "wrong"}
              onClick={() => setSelectedTopic("wrong")}
              label={`Pernah Salah (${wrongQuestionIds.length})`}
              danger
            />
          )}
          {TOPICS.map((t) => {
            const count = QUESTIONS.filter((q) => q.topic === t.id).length;
            return (
              <FilterChip
                key={t.id}
                active={selectedTopic === t.id}
                onClick={() => setSelectedTopic(t.id)}
                label={`${t.shortTitle} (${count})`}
              />
            );
          })}
        </div>

        {/* Result Count */}
        <div className="flex items-center justify-between text-xs font-bold text-[var(--text-muted)]">
          <span>
            Menampilkan {filteredQuestions.length} dari {QUESTIONS.length} soal
          </span>
          {(query || selectedTopic !== "all") && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedTopic("all");
              }}
              className="text-[#6C4CE6] dark:text-[#A78BFA] hover:underline cursor-pointer"
            >
              Reset Filter
            </button>
          )}
        </div>

        {/* Study Question Cards */}
        {filteredQuestions.length > 0 ? (
          <div className="space-y-4">
            {filteredQuestions.map((item) => {
              const topicMeta = TOPIC_MAP[item.topic];
              const isWrongBefore = wrongSet.has(item.id);

              return (
                <article
                  key={item.id}
                  className="pelajar-card rounded-[22px] p-4 sm:p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-extrabold bg-[#6C4CE6] text-white">
                        Soal {item.number}
                      </span>
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold ${topicMeta.badgeBg}`}
                      >
                        {topicMeta.shortTitle}
                      </span>
                      {isWrongBefore && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#FEF2F2] dark:bg-[#361923] text-[#EF4444] dark:text-[#FCA5A5]">
                          <AlertCircle className="w-3 h-3" aria-hidden="true" />
                          Perlu Diulang
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] font-bold text-[var(--text-muted)] uppercase">
                      ID: {item.id}
                    </span>
                  </div>

                  <h2 className="text-sm sm:text-base font-bold text-[var(--text-primary)] leading-relaxed">
                    {item.question}
                  </h2>

                  <div className="space-y-2">
                    {item.options.map((opt, idx) => {
                      const isCorrect = idx === item.correctAnswer;
                      return (
                        <div
                          key={idx}
                          className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm flex items-start gap-2.5 transition-colors ${
                            isCorrect
                              ? "bg-[var(--highlight-bg)] text-[var(--highlight-text)] border border-[var(--highlight-border)] font-bold shadow-xs"
                              : "bg-[var(--surface-muted)]/60 text-[var(--text-secondary)] font-medium"
                          }`}
                        >
                          <span className="font-extrabold shrink-0">
                            {optionLetter(idx)}.
                          </span>
                          <span className="flex-1 leading-snug">{opt}</span>
                          {isCorrect && (
                            <CheckCircle2
                              className="w-4 h-4 text-[#854D0E] dark:text-[#FEF08A] shrink-0 mt-0.5"
                              aria-label="Kunci jawaban"
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {item.explanation && (
                    <div className="pt-3 border-t border-[var(--border-subtle)] flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      <BookOpen
                        className="w-4 h-4 text-[#6C4CE6] dark:text-[#A78BFA] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <span className="font-extrabold text-[var(--text-primary)]">
                          Concept Explanation:{" "}
                        </span>
                        {item.explanation}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        ) : (
          <div className="pelajar-card rounded-[24px] p-10 text-center space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-[var(--brand-soft)] text-[#6C4CE6] flex items-center justify-center mx-auto">
              <Search className="w-7 h-7" aria-hidden="true" />
            </div>
            <h3 className="text-base font-extrabold text-[var(--text-primary)]">
              Soal tidak ditemukan
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)]">
              Coba kata kunci lain atau ubah filter modul di atas.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedTopic("all");
              }}
              className="min-h-[42px] px-5 py-2 rounded-xl bg-[#6C4CE6] hover:bg-[#5B3BD6] text-white text-xs sm:text-sm font-bold cursor-pointer"
            >
              Tampilkan Semua Soal
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  label,
  danger = false,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
        active
          ? danger
            ? "bg-[#EF4444] text-white shadow-sm"
            : "bg-[#6C4CE6] text-white shadow-sm"
          : danger
            ? "bg-[#FEF2F2] dark:bg-[#361923] text-[#EF4444] dark:text-[#FCA5A5] border border-[#EF4444]/30"
            : "bg-[var(--surface)] text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:border-[#6C4CE6]"
      }`}
    >
      {label}
    </button>
  );
}

"use client";

import React from "react";
import {
  Home,
  Layers,
  BookOpenCheck,
  Timer,
  Moon,
  Sun,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import type { AppTab } from "@/lib/quiz-utils";

interface NavigationShellProps {
  activeTab: AppTab;
  onNavigate: (tab: AppTab) => void;
  onQuickExam: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  masteredCount: number;
  totalQuestions: number;
  wrongCount: number;
  children: React.ReactNode;
}

export function NavigationShell({
  activeTab,
  onNavigate,
  onQuickExam,
  isDark,
  onToggleTheme,
  masteredCount,
  totalQuestions,
  wrongCount,
  children,
}: NavigationShellProps) {
  const isQuizFocus = activeTab === "quiz";
  const masteryPct =
    totalQuestions > 0 ? Math.round((masteredCount / totalQuestions) * 100) : 0;

  return (
    <div className="min-h-[100dvh] flex flex-col lg:flex-row bg-[var(--app-bg)]">
      {/* Desktop Sidebar (Windows / macOS / Large Tablet Landscape) */}
      <aside className="hidden lg:flex lg:flex-col lg:w-72 lg:fixed lg:inset-y-0 lg:left-0 bg-[var(--surface)] border-r border-[var(--border-subtle)] z-30">
        {/* Brand Banner */}
        <div className="p-6">
          <button
            type="button"
            onClick={() => onNavigate("home")}
            className="w-full flex items-center gap-3 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6C4CE6] rounded-2xl"
          >
            <div className="w-11 h-11 rounded-2xl pelajar-gradient flex items-center justify-center text-white shadow-md shadow-[#6C4CE6]/25 group-hover:scale-105 transition-transform">
              <GraduationCap className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <div className="text-lg font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
                SAP AC010
              </div>
              <div className="text-xs font-semibold text-[#6C4CE6] dark:text-[#A78BFA]">
                Exam Practice Studio
              </div>
            </div>
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 space-y-1.5" aria-label="Navigasi Utama">
          <SidebarButton
            active={activeTab === "home"}
            onClick={() => onNavigate("home")}
            icon={<Home className="w-5 h-5" aria-hidden="true" />}
            label="Beranda"
          />
          <SidebarButton
            active={activeTab === "packages"}
            onClick={() => onNavigate("packages")}
            icon={<Layers className="w-5 h-5" aria-hidden="true" />}
            label="Paket Latihan"
            badge={`${totalQuestions} Soal`}
          />
          <SidebarButton
            active={activeTab === "study"}
            onClick={() => onNavigate("study")}
            icon={<BookOpenCheck className="w-5 h-5" aria-hidden="true" />}
            label="Bank Soal & Materi"
          />

          <div className="pt-4 mt-4 border-t border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={onQuickExam}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl pelajar-gradient text-white font-bold text-sm shadow-lg shadow-[#6C4CE6]/25 hover:opacity-95 active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6C4CE6]"
            >
              <Timer className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span className="flex-1 text-left">Simulasi Ujian</span>
              <span className="text-[11px] bg-white/20 px-2 py-0.5 rounded-full font-semibold">
                48m
              </span>
            </button>
          </div>
        </nav>

        {/* Mastery Progress Card + Theme Switch */}
        <div className="p-4 space-y-3">
          <div className="p-4 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)]">
            <div className="flex items-center justify-between text-xs font-bold mb-2">
              <span className="inline-flex items-center gap-1.5 text-[#6C4CE6] dark:text-[#A78BFA]">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                Progres Penguasaan
              </span>
              <span className="text-[var(--text-primary)]">{masteryPct}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-[var(--surface-muted)] overflow-hidden">
              <div
                className="h-full rounded-full pelajar-gradient transition-all duration-500"
                style={{ width: `${masteryPct}%` }}
              />
            </div>
            <div className="mt-2 flex items-center justify-between text-[11px] text-[var(--text-muted)] font-medium">
              <span>{masteredCount} dikuasai</span>
              <span>{wrongCount} perlu diulang</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-[var(--surface-muted)] hover:bg-[var(--brand-soft)] text-[var(--text-secondary)] hover:text-[#6C4CE6] dark:hover:text-[#C4B5FD] text-xs font-semibold transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-2">
              {isDark ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
              {isDark ? "Mode Terang" : "Mode Gelap"}
            </span>
            <span className="text-[10px] uppercase tracking-wider opacity-75">
              {isDark ? "Light" : "Dark"}
            </span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main
        className={`flex-1 min-w-0 lg:pl-72 ${
          isQuizFocus ? "pb-6" : "pb-24 lg:pb-10"
        }`}
      >
        <div className="w-full max-w-5xl mx-auto lg:px-8 lg:py-6">{children}</div>
      </main>

      {/* Mobile & Tablet Bottom Tab Bar (PelajarIn signature 4-tab bottom bar) */}
      {!isQuizFocus && (
        <nav
          aria-label="Navigasi Bawah"
          className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[var(--surface)]/95 backdrop-blur-md border-t border-[var(--border-subtle)] shadow-[0_-6px_24px_rgba(29,26,56,0.06)] pb-safe"
        >
          <div className="max-w-lg mx-auto grid grid-cols-4 px-2 pt-2">
            <MobileTabButton
              active={activeTab === "home"}
              onClick={() => onNavigate("home")}
              icon={<Home className="w-5 h-5" aria-hidden="true" />}
              label="Home"
            />
            <MobileTabButton
              active={activeTab === "packages"}
              onClick={() => onNavigate("packages")}
              icon={<Layers className="w-5 h-5" aria-hidden="true" />}
              label="Latihan"
            />
            <MobileTabButton
              active={false}
              onClick={onQuickExam}
              icon={<Timer className="w-5 h-5" aria-hidden="true" />}
              label="Simulasi"
            />
            <MobileTabButton
              active={activeTab === "study"}
              onClick={() => onNavigate("study")}
              icon={<BookOpenCheck className="w-5 h-5" aria-hidden="true" />}
              label="Materi"
            />
          </div>
        </nav>
      )}
    </div>
  );
}

function SidebarButton({
  active,
  onClick,
  icon,
  label,
  badge,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  badge?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6C4CE6] ${
        active
          ? "bg-[var(--brand-soft)] text-[#6C4CE6] dark:text-[#C4B5FD]"
          : "text-[var(--text-secondary)] hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]"
      }`}
    >
      <span className="shrink-0">{icon}</span>
      <span className="flex-1 text-left truncate">{label}</span>
      {badge && (
        <span
          className={`text-[11px] px-2 py-0.5 rounded-full font-semibold ${
            active
              ? "bg-[#6C4CE6] text-white"
              : "bg-[var(--surface-muted)] text-[var(--text-muted)]"
          }`}
        >
          {badge}
        </span>
      )}
    </button>
  );
}

function MobileTabButton({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`min-h-[48px] flex flex-col items-center justify-center gap-1 rounded-xl px-1 py-1 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6C4CE6] ${
        active
          ? "text-[#6C4CE6] dark:text-[#A78BFA]"
          : "text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
      }`}
    >
      <span
        className={`flex items-center justify-center w-10 h-7 rounded-full transition-colors ${
          active ? "bg-[var(--brand-soft)]" : ""
        }`}
      >
        {icon}
      </span>
      <span className={`text-[11px] leading-none ${active ? "font-bold" : "font-medium"}`}>
        {label}
      </span>
    </button>
  );
}

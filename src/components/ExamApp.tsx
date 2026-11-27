"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { CheckCircle2, Info } from "lucide-react";
import { QUESTIONS, TOPIC_MAP, type Question, type TopicId } from "@/data/questions";
import {
  DEFAULT_HISTORY,
  prepareQuizQuestion,
  shuffleArray,
  type AppTab,
  type QuizHistory,
  type QuizMode,
  type QuizQuestion,
} from "@/lib/quiz-utils";
import { NavigationShell } from "./NavigationShell";
import { DashboardView } from "./DashboardView";
import { PackagesView } from "./PackagesView";
import { QuizView } from "./QuizView";
import { ResultsView } from "./ResultsView";
import { StudyCenterView } from "./StudyCenterView";
import { ConfettiCanvas } from "./ConfettiCanvas";

const HISTORY_STORAGE_KEY = "sap_quiz_history";
const THEME_STORAGE_KEY = "sap_ac010_theme";

export function ExamApp() {
  const [isDark, setIsDark] = useState(false);
  const [activeTab, setActiveTab] = useState<AppTab>("home");
  const [studyInitialTopic, setStudyInitialTopic] = useState<TopicId | "all">("all");

  // Quiz Settings
  const [mode, setMode] = useState<QuizMode>("practice");
  const [shuffleQuestions, setShuffleQuestions] = useState(true);
  const [shuffleOptions, setShuffleOptions] = useState(true);
  const [wrongOnly, setWrongOnly] = useState(false);

  // Active Quiz State
  const [sessionQuestions, setSessionQuestions] = useState<QuizQuestion[]>([]);
  const [sessionLabel, setSessionLabel] = useState("Full SAP AC010 Exam");
  const [sessionSourcePool, setSessionSourcePool] = useState<Question[]>(QUESTIONS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [elapsedSec, setElapsedSec] = useState(0);
  const [remainingSec, setRemainingSec] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  // Persistent History
  const [history, setHistory] = useState<QuizHistory>(DEFAULT_HISTORY);
  const [hydrated, setHydrated] = useState(false);

  // Toast Notification
  const [toast, setToast] = useState<{
    message: string;
    tone: "success" | "info";
  } | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback(
    (message: string, tone: "success" | "info" = "info") => {
      setToast({ message, tone });
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      toastTimerRef.current = setTimeout(() => setToast(null), 3200);
    },
    []
  );

  // Hydrate theme & history from localStorage on client
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      const darkPref = savedTheme === "dark";
      setIsDark(darkPref);
      document.documentElement.classList.toggle("dark", darkPref);

      const savedHistoryRaw = localStorage.getItem(HISTORY_STORAGE_KEY);
      if (savedHistoryRaw) {
        const parsed = JSON.parse(savedHistoryRaw);
        setHistory({
          ...DEFAULT_HISTORY,
          ...parsed,
          wrongQuestions: Array.isArray(parsed.wrongQuestions)
            ? parsed.wrongQuestions
            : [],
          masteredQuestions: Array.isArray(parsed.masteredQuestions)
            ? parsed.masteredQuestions
            : [],
          completedTopics: Array.isArray(parsed.completedTopics)
            ? parsed.completedTopics
            : [],
          recentSessions: Array.isArray(parsed.recentSessions)
            ? parsed.recentSessions
            : [],
        });
      }
    } catch {
      // Ignore storage errors in restricted environments
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persist history changes
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage quota errors
    }
  }, [history, hydrated]);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next ? "dark" : "light");
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  // Finalize Quiz & Record History
  const finishQuiz = useCallback(
    (
      finalQuestions: QuizQuestion[],
      finalAnswers: Record<string, number>,
      finalElapsed: number,
      autoSubmitted = false
    ) => {
      setIsRunning(false);
      if (autoSubmitted) {
        showToast("Waktu habis! Ujian otomatis dikumpulkan.", "info");
      }

      let correctCount = 0;
      const rightIds: string[] = [];
      const wrongIds: string[] = [];

      for (const q of finalQuestions) {
        const chosenIdx = finalAnswers[q.id];
        const picked =
          chosenIdx === undefined ? null : q.displayOptions[chosenIdx];
        if (picked && picked.originalIdx === q.correctAnswer) {
          correctCount += 1;
          rightIds.push(q.id);
        } else {
          wrongIds.push(q.id);
        }
      }

      const pct =
        finalQuestions.length > 0
          ? Math.round((correctCount / finalQuestions.length) * 100)
          : 0;

      setHistory((prev) => {
        const nextWrong = new Set(prev.wrongQuestions);
        const nextMastered = new Set(prev.masteredQuestions);

        for (const id of rightIds) {
          nextWrong.delete(id);
          nextMastered.add(id);
        }
        for (const id of wrongIds) {
          nextWrong.add(id);
          nextMastered.delete(id);
        }

        const record = {
          id: `${Date.now()}`,
          date: new Date().toISOString(),
          mode,
          label: sessionLabel,
          correct: correctCount,
          total: finalQuestions.length,
          pct,
          durationSec: finalElapsed,
        };

        return {
          ...prev,
          completed: prev.completed + 1,
          totalScore: prev.totalScore + pct,
          totalPoints: prev.totalPoints + correctCount * 10,
          wrongQuestions: Array.from(nextWrong),
          masteredQuestions: Array.from(nextMastered),
          recentSessions: [record, ...prev.recentSessions].slice(0, 12),
        };
      });

      if (pct >= 75) {
        setShowConfetti(true);
      }
      setActiveTab("results");
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [mode, sessionLabel, showToast]
  );

  // Refs to avoid stale closures in exam timer auto-submit
  const latestQuizRef = useRef({
    questions: sessionQuestions,
    answers,
    elapsedSec,
    finishQuiz,
  });
  latestQuizRef.current = {
    questions: sessionQuestions,
    answers,
    elapsedSec,
    finishQuiz,
  };

  // Live Quiz Timer
  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setElapsedSec((prev) => prev + 1);
      if (mode === "exam") {
        setRemainingSec((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            const snap = latestQuizRef.current;
            snap.finishQuiz(snap.questions, snap.answers, snap.elapsedSec + 1, true);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, mode]);

  // Start a Quiz Session
  const startQuiz = useCallback(
    (
      pool: Question[],
      label: string,
      selectedMode: QuizMode = mode
    ) => {
      if (pool.length === 0) {
        showToast("Tidak ada soal yang sesuai dengan filter saat ini.", "info");
        return;
      }

      const ordered = shuffleQuestions ? shuffleArray(pool) : [...pool];
      const prepared = ordered.map((q) =>
        prepareQuizQuestion(q, shuffleOptions)
      );

      setMode(selectedMode);
      setSessionLabel(label);
      setSessionSourcePool(pool);
      setSessionQuestions(prepared);
      setCurrentIndex(0);
      setAnswers({});
      setRevealed({});
      setElapsedSec(0);
      setRemainingSec(selectedMode === "exam" ? prepared.length * 45 : 0);
      setShowConfetti(false);
      setIsRunning(true);
      setActiveTab("quiz");
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [mode, shuffleQuestions, shuffleOptions, showToast]
  );

  const handleStartFullQuiz = useCallback(
    (overrideMode?: QuizMode) => {
      const targetMode = overrideMode ?? mode;
      const pool =
        !overrideMode && wrongOnly && history.wrongQuestions.length > 0
          ? QUESTIONS.filter((q) => history.wrongQuestions.includes(q.id))
          : QUESTIONS;
      const label =
        !overrideMode && wrongOnly && history.wrongQuestions.length > 0
          ? "Bank Soal Salah (Remedial)"
          : "Full SAP AC010 Exam";
      startQuiz(pool, label, targetMode);
    },
    [mode, wrongOnly, history.wrongQuestions, startQuiz]
  );

  const handleStartTopicQuiz = useCallback(
    (topicId: TopicId, targetMode: QuizMode = "practice") => {
      const topicQs = QUESTIONS.filter((q) => q.topic === topicId);
      startQuiz(topicQs, TOPIC_MAP[topicId].title, targetMode);
    },
    [startQuiz]
  );

  const handleStartWrongQuiz = useCallback(() => {
    if (history.wrongQuestions.length === 0) {
      showToast(
        "Belum ada soal di Bank Salah! Mulai latihan untuk melacak progresmu.",
        "info"
      );
      return;
    }
    const wrongPool = QUESTIONS.filter((q) =>
      history.wrongQuestions.includes(q.id)
    );
    startQuiz(wrongPool, "Bank Soal Salah (Remedial)", "practice");
  }, [history.wrongQuestions, startQuiz, showToast]);

  const handleSelectOption = useCallback(
    (optionIdx: number) => {
      const currentQ = sessionQuestions[currentIndex];
      if (!currentQ) return;
      if (mode === "practice" && revealed[currentQ.id]) return;

      setAnswers((prev) => ({ ...prev, [currentQ.id]: optionIdx }));
      if (mode === "practice") {
        setRevealed((prev) => ({ ...prev, [currentQ.id]: true }));
      }
    },
    [sessionQuestions, currentIndex, mode, revealed]
  );

  const handleNextQuestion = useCallback(() => {
    if (currentIndex < sessionQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      finishQuiz(sessionQuestions, answers, elapsedSec, false);
    }
  }, [currentIndex, sessionQuestions, answers, elapsedSec, finishQuiz]);

  const handleRetryIncorrect = useCallback(() => {
    const failedPool = sessionQuestions
      .filter((q) => {
        const chosenIdx = answers[q.id];
        const picked =
          chosenIdx === undefined ? null : q.displayOptions[chosenIdx];
        return !picked || picked.originalIdx !== q.correctAnswer;
      })
      .map((q) => QUESTIONS.find((base) => base.id === q.id))
      .filter((q): q is Question => Boolean(q));

    startQuiz(failedPool, "Ulangi Soal Salah", "practice");
  }, [sessionQuestions, answers, startQuiz]);

  const handleShareResults = useCallback(
    (summaryText: string) => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(summaryText)
          .then(() => showToast("Ringkasan hasil disalin ke clipboard!", "success"))
          .catch(() => showToast("Gagal menyalin ke clipboard.", "info"));
      } else {
        showToast("Clipboard tidak tersedia di browser ini.", "info");
      }
    },
    [showToast]
  );

  const handleNavigate = useCallback((tab: AppTab) => {
    setIsRunning(false);
    setShowConfetti(false);
    if (tab === "study") {
      setStudyInitialTopic("all");
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <>
      <ConfettiCanvas active={showConfetti} />

      <NavigationShell
        activeTab={activeTab}
        onNavigate={handleNavigate}
        onQuickExam={() => handleStartFullQuiz("exam")}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        masteredCount={history.masteredQuestions.length}
        totalQuestions={QUESTIONS.length}
        wrongCount={history.wrongQuestions.length}
      >
        {activeTab === "home" && (
          <DashboardView
            history={history}
            mode={mode}
            onChangeMode={setMode}
            shuffleQuestions={shuffleQuestions}
            onToggleShuffleQuestions={setShuffleQuestions}
            shuffleOptions={shuffleOptions}
            onToggleShuffleOptions={setShuffleOptions}
            wrongOnly={wrongOnly}
            onToggleWrongOnly={setWrongOnly}
            onStartFullQuiz={handleStartFullQuiz}
            onStartTopicQuiz={handleStartTopicQuiz}
            onStartWrongQuiz={handleStartWrongQuiz}
            onOpenStudy={() => handleNavigate("study")}
            onOpenPackages={() => handleNavigate("packages")}
            isDark={isDark}
            onToggleTheme={toggleTheme}
          />
        )}

        {activeTab === "packages" && (
          <PackagesView
            history={history}
            onBack={() => handleNavigate("home")}
            onStartTopic={handleStartTopicQuiz}
            onStartFull={(m) => handleStartFullQuiz(m)}
            onStartWrong={handleStartWrongQuiz}
            onOpenStudyTopic={(topicId) => {
              setStudyInitialTopic(topicId);
              setActiveTab("study");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        )}

        {activeTab === "quiz" && (
          <QuizView
            questions={sessionQuestions}
            currentIndex={currentIndex}
            mode={mode}
            sessionLabel={sessionLabel}
            answers={answers}
            revealed={revealed}
            elapsedSec={elapsedSec}
            remainingSec={remainingSec}
            onSelectOption={handleSelectOption}
            onGoToIndex={(idx) => {
              setCurrentIndex(idx);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onNext={handleNextQuestion}
            onPrev={() => {
              setCurrentIndex((prev) => Math.max(0, prev - 1));
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onSubmitExam={() =>
              finishQuiz(sessionQuestions, answers, elapsedSec, false)
            }
            onQuit={() => handleNavigate("home")}
          />
        )}

        {activeTab === "results" && (
          <ResultsView
            questions={sessionQuestions}
            answers={answers}
            mode={mode}
            sessionLabel={sessionLabel}
            elapsedSec={elapsedSec}
            history={history}
            onRetrySame={() => startQuiz(sessionSourcePool, sessionLabel, mode)}
            onRetryIncorrect={handleRetryIncorrect}
            onShare={handleShareResults}
            onBackHome={() => handleNavigate("home")}
          />
        )}

        {activeTab === "study" && (
          <StudyCenterView
            wrongQuestionIds={history.wrongQuestions}
            initialTopic={studyInitialTopic}
            onBack={() => handleNavigate("home")}
          />
        )}
      </NavigationShell>

      {/* Accessible Floating Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 lg:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-3 rounded-2xl bg-[#1D1A38] dark:bg-[#F4F2FF] text-white dark:text-[#1D1A38] text-xs sm:text-sm font-bold shadow-xl flex items-center gap-2 max-w-[90vw] animate-fade-up"
        >
          {toast.tone === "success" ? (
            <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" aria-hidden="true" />
          ) : (
            <Info className="w-4 h-4 text-[#A78BFA] dark:text-[#6C4CE6] shrink-0" aria-hidden="true" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </>
  );
}

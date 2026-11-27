"use client";

import React from "react";
import {
  Building2,
  ReceiptText,
  Users,
  Landmark,
  Wallet,
  CalendarCheck2,
  AlertTriangle,
  LayoutGrid,
} from "lucide-react";
import type { TopicId } from "@/data/questions";

interface TopicIconProps {
  topicId: TopicId | "wrong" | "all";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_MAP = {
  sm: { box: "w-10 h-10 rounded-xl", icon: "w-5 h-5" },
  md: { box: "w-12 h-12 rounded-2xl", icon: "w-6 h-6" },
  lg: { box: "w-14 h-14 rounded-2xl", icon: "w-7 h-7" },
};

const ICON_CONFIG: Record<
  TopicId | "wrong" | "all",
  {
    Icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
    bg: string;
    color: string;
  }
> = {
  "org-gl": {
    Icon: Building2,
    bg: "bg-[#EFEBFF] dark:bg-[#2B2257]",
    color: "text-[#6C4CE6] dark:text-[#B49BFF]",
  },
  "accounts-payable": {
    Icon: ReceiptText,
    bg: "bg-[#FFF3DF] dark:bg-[#3C2B12]",
    color: "text-[#EA7B1A] dark:text-[#FBBF24]",
  },
  "accounts-receivable": {
    Icon: Users,
    bg: "bg-[#E6F2FF] dark:bg-[#172B47]",
    color: "text-[#2563EB] dark:text-[#60A5FA]",
  },
  "asset-accounting": {
    Icon: Landmark,
    bg: "bg-[#E6F9EE] dark:bg-[#133325]",
    color: "text-[#16A34A] dark:text-[#4ADE80]",
  },
  "bank-cash": {
    Icon: Wallet,
    bg: "bg-[#FFEBEF] dark:bg-[#3B1826]",
    color: "text-[#E11D48] dark:text-[#FB7185]",
  },
  "closing-valuation": {
    Icon: CalendarCheck2,
    bg: "bg-[#EAEFFF] dark:bg-[#1E254D]",
    color: "text-[#4F46E5] dark:text-[#818CF8]",
  },
  wrong: {
    Icon: AlertTriangle,
    bg: "bg-[#FEF2F2] dark:bg-[#3B1822]",
    color: "text-[#EF4444] dark:text-[#FCA5A5]",
  },
  all: {
    Icon: LayoutGrid,
    bg: "bg-[#EFEBFF] dark:bg-[#2B2257]",
    color: "text-[#6C4CE6] dark:text-[#C4B5FD]",
  },
};

export function TopicIcon({ topicId, size = "md", className = "" }: TopicIconProps) {
  const cfg = ICON_CONFIG[topicId];
  const sz = SIZE_MAP[size];
  const IconComp = cfg.Icon;

  return (
    <div
      className={`inline-flex items-center justify-center shrink-0 ${sz.box} ${cfg.bg} ${cfg.color} ${className}`}
      aria-hidden="true"
    >
      <IconComp className={sz.icon} strokeWidth={2} />
    </div>
  );
}

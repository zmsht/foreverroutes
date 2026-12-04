"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, Download } from "lucide-react";
import type { GeneratedGuide } from "@/types/guide";
import { InstallModal } from "@/components/InstallModal";

interface GuideActionsProps {
  guide: GeneratedGuide;
}

export function GuideActions({ guide }: GuideActionsProps) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={guide.addonDownloadUrl}
        download={guide.addonFileName}
        onClick={() => setModalOpen(true)}
        className="gold-button inline-flex cursor-pointer items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold"
      >
        <Download className="h-4 w-4" strokeWidth={2.4} />
        Download Addon (.zip)
      </a>

      <Link
        href="/how-to-install"
        className="inline-flex items-center gap-2 rounded-xl border border-slate-700/90 bg-[#0e1422] px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-amber-500/45 hover:text-amber-300"
      >
        <BookOpen className="h-4 w-4 text-amber-400" />
        How to Install
      </Link>

      <InstallModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        fileName={guide.addonFileName}
      />
    </div>
  );
}

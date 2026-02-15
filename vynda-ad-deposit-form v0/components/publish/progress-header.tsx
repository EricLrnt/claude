"use client";

import { X, ChevronLeft } from "lucide-react";
import Link from "next/link";
import { usePublishStore, STEPS } from "@/lib/publish-store";
import { useState } from "react";

export function ProgressHeader() {
  const { currentStep } = usePublishStore();
  const [showConfirm, setShowConfirm] = useState(false);
  const totalSteps = usePublishStore((s) => s.totalSteps);
  const progress = (currentStep / totalSteps) * 100;
  const stepInfo = STEPS[currentStep - 1];

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[#E5E7EB] bg-white shadow-sm">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2adfb2]">
                <span className="text-lg font-bold text-white">V</span>
              </div>
              <span className="hidden text-xl font-bold text-[#0B1520] sm:block">
                Vynda
              </span>
            </Link>
          </div>

          <span className="text-sm font-semibold text-[#0B1520]">
            Déposer une annonce
          </span>

          <button
            type="button"
            onClick={() => setShowConfirm(true)}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#6B7280] transition-colors hover:bg-[#F3F4F6]"
            aria-label="Fermer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mx-auto max-w-7xl px-4 pb-3">
          <div className="mb-1 flex items-center justify-between">
            <span className="text-sm font-medium text-[#0B1520]">
              Étape {currentStep}/{totalSteps} : {stepInfo.label}
            </span>
            <span className="text-xs font-medium text-[#6B7280]">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
            <div
              className="h-full rounded-full transition-all duration-500 ease-out"
              style={{
                width: `${progress}%`,
                background: "linear-gradient(90deg, #2adfb2, #0EFBC0)",
              }}
            />
          </div>
        </div>
      </header>

      {showConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <h3 className="mb-2 text-lg font-bold text-[#0B1520]">
              Quitter le formulaire ?
            </h3>
            <p className="mb-6 text-sm text-[#6B7280]">
              Votre progression sera sauvegardée automatiquement en brouillon.
              Vous pourrez reprendre plus tard.
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setShowConfirm(false)}
                className="flex-1 rounded-xl border-2 border-[#E5E7EB] bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1520] transition-colors hover:bg-[#F9FAFB]"
              >
                Continuer
              </button>
              <Link
                href="/"
                className="flex flex-1 items-center justify-center rounded-xl bg-[#2adfb2] px-4 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
              >
                Sauvegarder & Quitter
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

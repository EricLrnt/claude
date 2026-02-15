"use client";

import { ChevronLeft, ChevronRight, Check } from "lucide-react";
import { usePublishStore } from "@/lib/publish-store";
import { formatDistanceToNow } from "date-fns";
import { fr } from "date-fns/locale";

interface StepActionsProps {
  onNext?: () => boolean;
  showBack?: boolean;
}

export function StepActions({ onNext, showBack = true }: StepActionsProps) {
  const { currentStep, totalSteps, nextStep, prevStep, lastSaved } =
    usePublishStore();
  const isLast = currentStep === totalSteps;

  const handleNext = () => {
    if (onNext) {
      const valid = onNext();
      if (!valid) return;
    }
    if (!isLast) nextStep();
  };

  return (
    <div className="mt-8 border-t border-[#E5E7EB] pt-6">
      <div className="flex items-center justify-between">
        {showBack && currentStep > 1 ? (
          <button
            type="button"
            onClick={prevStep}
            className="flex items-center gap-2 rounded-xl border-2 border-[#E5E7EB] bg-white px-5 py-3 text-sm font-semibold text-[#4B5563] transition-all duration-200 hover:border-[#D1D5DB] hover:bg-[#F9FAFB]"
          >
            <ChevronLeft className="h-4 w-4" />
            Retour
          </button>
        ) : (
          <div />
        )}

        {!isLast && (
          <button
            type="button"
            onClick={handleNext}
            className="flex items-center gap-2 rounded-xl bg-[#2adfb2] px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:scale-[1.02] hover:shadow-lg"
          >
            Continuer
            <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>

      {lastSaved && (
        <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-[#9CA3AF]">
          <Check className="h-3.5 w-3.5" />
          <span>
            Sauvegardé{" "}
            {formatDistanceToNow(lastSaved, { addSuffix: true, locale: fr })}
          </span>
        </div>
      )}
    </div>
  );
}

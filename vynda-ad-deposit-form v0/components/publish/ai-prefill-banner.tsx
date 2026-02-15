"use client";

import { Sparkles, Check, RotateCcw } from "lucide-react";
import { usePublishStore } from "@/lib/publish-store";

interface AiPrefillBannerProps {
  fieldKeys: string[];
}

export function AiPrefillBanner({ fieldKeys }: AiPrefillBannerProps) {
  const { formData, isAiProcessing } = usePublishStore();
  const prefilledKeys = fieldKeys.filter(
    (k) => formData.aiPreFilled[k]
  );
  const hasPreFilled = prefilledKeys.length > 0;

  if (!hasPreFilled && !isAiProcessing) return null;

  return (
    <div className="mb-6 overflow-hidden rounded-2xl border-2 border-[#2adfb2]/30 bg-gradient-to-r from-[#2adfb2]/5 via-[#0EFBC0]/5 to-transparent">
      <div className="flex items-start gap-3 p-4">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#2adfb2]/15">
          <Sparkles className="h-4 w-4 text-[#2adfb2]" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-[#0B1520]">
            Pré-rempli par IA
          </p>
          <p className="mt-0.5 text-xs text-[#6B7280]">
            {isAiProcessing
              ? "Analyse de votre description en cours..."
              : `${prefilledKeys.length} champ${prefilledKeys.length > 1 ? "s" : ""} pré-rempli${prefilledKeys.length > 1 ? "s" : ""} depuis votre description. Vérifiez et ajustez si nécessaire.`}
          </p>
        </div>
        {hasPreFilled && (
          <div className="flex h-6 items-center gap-1 rounded-full bg-[#2adfb2]/10 px-2">
            <Check className="h-3 w-3 text-[#2adfb2]" />
            <span className="text-[10px] font-bold text-[#2adfb2]">IA</span>
          </div>
        )}
      </div>
    </div>
  );
}

export function AiFieldBadge({ fieldKey }: { fieldKey: string }) {
  const aiPreFilled = usePublishStore((s) => s.formData.aiPreFilled);
  if (!aiPreFilled[fieldKey]) return null;

  return (
    <span className="ml-2 inline-flex items-center gap-0.5 rounded-full bg-[#2adfb2]/10 px-1.5 py-0.5 text-[10px] font-bold text-[#2adfb2]">
      <Sparkles className="h-2.5 w-2.5" />
      IA
    </span>
  );
}

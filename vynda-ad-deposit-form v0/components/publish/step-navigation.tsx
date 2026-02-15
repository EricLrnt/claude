"use client";

import {
  CheckCircle2,
  ArrowRight,
  Circle,
  MessageSquare,
  Phone,
} from "lucide-react";
import { usePublishStore, STEPS } from "@/lib/publish-store";

export function StepNavigation() {
  const { currentStep, setStep } = usePublishStore();

  return (
    <aside className="hidden w-[280px] shrink-0 lg:block">
      <div className="sticky top-[110px]">
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-4">
          <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-[#6B7280]">
            Navigation
          </h3>

          <nav className="flex flex-col gap-1" aria-label="Étapes du formulaire">
            {STEPS.map((step) => {
              const isCompleted = step.id < currentStep;
              const isActive = step.id === currentStep;
              const isUpcoming = step.id > currentStep;

              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => isCompleted && setStep(step.id)}
                  disabled={isUpcoming}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-left transition-all duration-200 ${
                    isActive
                      ? "border-l-[3px] border-[#2adfb2] bg-[#2adfb2]/5"
                      : isCompleted
                        ? "cursor-pointer hover:bg-[#F3F4F6]"
                        : "cursor-default opacity-60"
                  }`}
                  aria-current={isActive ? "step" : undefined}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#22c55e]" />
                  ) : isActive ? (
                    <ArrowRight className="h-5 w-5 shrink-0 text-[#2adfb2]" />
                  ) : (
                    <Circle className="h-5 w-5 shrink-0 text-[#D1D5DB]" />
                  )}

                  <div className="min-w-0">
                    <span
                      className={`block text-sm leading-tight ${
                        isActive
                          ? "font-semibold text-[#2adfb2]"
                          : isCompleted
                            ? "font-medium text-[#4B5563]"
                            : "text-[#9CA3AF]"
                      }`}
                    >
                      {step.label}
                    </span>
                    <span className="mt-0.5 block text-xs text-[#9CA3AF]">
                      {isCompleted
                        ? "Complété"
                        : isActive
                          ? "En cours"
                          : "À venir"}
                    </span>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-4 rounded-2xl border border-[#E5E7EB] bg-white p-4">
          <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#6B7280]">
            Aide
          </h3>
          <div className="flex flex-col gap-2">
            <button
              type="button"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-[#4B5563] transition-colors hover:bg-[#F3F4F6]"
            >
              <MessageSquare className="h-4 w-4" />
              Chat support
            </button>
            <a
              href="tel:+376123456"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-[#4B5563] transition-colors hover:bg-[#F3F4F6]"
            >
              <Phone className="h-4 w-4" />
              +376 XXX XXX
            </a>
          </div>
        </div>
      </div>
    </aside>
  );
}

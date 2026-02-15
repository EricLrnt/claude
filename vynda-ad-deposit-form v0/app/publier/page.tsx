"use client";

import { usePublishStore } from "@/lib/publish-store";
import { ProgressHeader } from "@/components/publish/progress-header";
import { StepNavigation } from "@/components/publish/step-navigation";
import { Step1Type } from "@/components/publish/step1-type";
import { Step2Description } from "@/components/publish/step2-description";
import { Step2Location as Step3Location } from "@/components/publish/step2-location";
import { Step3Characteristics as Step4Characteristics } from "@/components/publish/step3-characteristics";
import { Step4Photos as Step5Photos } from "@/components/publish/step4-photos";
import { Step6Price } from "@/components/publish/step6-price";
import { Step7Review } from "@/components/publish/step7-review";

function StepContent({ step }: { step: number }) {
  switch (step) {
    case 1:
      return <Step1Type />;
    case 2:
      return <Step2Description />;
    case 3:
      return <Step3Location />;
    case 4:
      return <Step4Characteristics />;
    case 5:
      return <Step5Photos />;
    case 6:
      return <Step6Price />;
    case 7:
      return <Step7Review />;
    default:
      return <Step1Type />;
  }
}

export default function PublierPage() {
  const { currentStep } = usePublishStore();

  return (
    <div className="min-h-screen bg-[#F9FAFB] font-sans">
      <ProgressHeader />

      <div className="mx-auto flex max-w-7xl gap-8 px-4 py-8">
        <StepNavigation />

        <main className="mx-auto w-full max-w-[800px] flex-1">
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm sm:p-8">
            <StepContent step={currentStep} />
          </div>
        </main>
      </div>
    </div>
  );
}

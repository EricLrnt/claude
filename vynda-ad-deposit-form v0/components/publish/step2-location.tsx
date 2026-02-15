"use client";

import { Info, MapPin } from "lucide-react";
import { usePublishStore, PAROISSES } from "@/lib/publish-store";
import { StepActions } from "./step-actions";
import { AiPrefillBanner, AiFieldBadge } from "./ai-prefill-banner";

export function Step2Location() {
  const { formData, updateForm } = usePublishStore();

  return (
    <div>
      <h2 className="mb-2 text-2xl font-bold text-[#0B1520]">
        Où se trouve votre bien ?
      </h2>
      <p className="mb-6 text-sm text-[#6B7280]">
        Indiquez l'emplacement précis de votre propriété
      </p>

      <AiPrefillBanner fieldKeys={["paroisse"]} />

      <div className="flex flex-col gap-5">
        {/* Paroisse */}
        <div>
          <label
            htmlFor="paroisse"
            className="mb-1.5 block text-sm font-semibold text-[#0B1520]"
          >
            Paroisse <span className="text-[#2adfb2]">*</span>
            <AiFieldBadge fieldKey="paroisse" />
          </label>
          <select
            id="paroisse"
            value={formData.paroisse}
            onChange={(e) => updateForm({ paroisse: e.target.value })}
            className="h-12 w-full rounded-xl border-2 border-[#E5E7EB] bg-white px-4 text-base text-[#0B1520] transition-all duration-200 focus:border-[#2adfb2] focus:shadow-[0_0_0_3px_rgba(42,223,178,0.1)] focus:outline-none"
          >
            <option value="">Sélectionnez une paroisse</option>
            {PAROISSES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        {/* Adresse */}
        <div>
          <label
            htmlFor="address"
            className="mb-1.5 block text-sm font-semibold text-[#0B1520]"
          >
            Adresse complète <span className="text-[#2adfb2]">*</span>
          </label>
          <input
            id="address"
            type="text"
            value={formData.address}
            onChange={(e) => updateForm({ address: e.target.value })}
            placeholder="Ex: Av. Meritxell, 87"
            className="h-12 w-full rounded-xl border-2 border-[#E5E7EB] bg-white px-4 text-base text-[#0B1520] placeholder:text-[#9CA3AF] transition-all duration-200 focus:border-[#2adfb2] focus:shadow-[0_0_0_3px_rgba(42,223,178,0.1)] focus:outline-none"
          />
        </div>

        {/* Code postal + Quartier */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="postalCode"
              className="mb-1.5 block text-sm font-semibold text-[#0B1520]"
            >
              Code postal
            </label>
            <input
              id="postalCode"
              type="text"
              value={formData.postalCode}
              onChange={(e) => updateForm({ postalCode: e.target.value })}
              placeholder="AD500"
              className="h-12 w-full rounded-xl border-2 border-[#E5E7EB] bg-white px-4 text-base text-[#0B1520] placeholder:text-[#9CA3AF] transition-all duration-200 focus:border-[#2adfb2] focus:shadow-[0_0_0_3px_rgba(42,223,178,0.1)] focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="quartier"
              className="mb-1.5 block text-sm font-semibold text-[#0B1520]"
            >
              Quartier / Zone{" "}
              <span className="font-normal text-[#9CA3AF]">(optionnel)</span>
            </label>
            <input
              id="quartier"
              type="text"
              value={formData.quartier}
              onChange={(e) => updateForm({ quartier: e.target.value })}
              placeholder="Ex: Centre-ville, Caldea..."
              className="h-12 w-full rounded-xl border-2 border-[#E5E7EB] bg-white px-4 text-base text-[#0B1520] placeholder:text-[#9CA3AF] transition-all duration-200 focus:border-[#2adfb2] focus:shadow-[0_0_0_3px_rgba(42,223,178,0.1)] focus:outline-none"
            />
          </div>
        </div>

        {/* Map placeholder */}
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-[#0B1520]">
            Positionnez votre bien sur la carte
          </label>
          <div className="relative flex h-[300px] items-center justify-center overflow-hidden rounded-2xl border-2 border-[#E5E7EB] bg-[#F3F4F6] sm:h-[400px]">
            <div className="flex flex-col items-center gap-2 text-[#9CA3AF]">
              <MapPin className="h-10 w-10 text-[#2adfb2]" />
              <span className="text-sm font-medium text-[#6B7280]">
                Carte interactive
              </span>
              <span className="text-xs text-[#9CA3AF]">
                Centré sur Andorre (42.5063, 1.5218)
              </span>
            </div>
            {/* Decorative grid */}
            <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: 'linear-gradient(#2adfb2 1px, transparent 1px), linear-gradient(90deg, #2adfb2 1px, transparent 1px)',
              backgroundSize: '40px 40px'
            }} />
          </div>
        </div>

        {/* Info confidentialité */}
        <div className="flex gap-3 rounded-xl border-l-[3px] border-[#3b82f6] bg-[#EFF6FF] p-4">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#3b82f6]" />
          <p className="text-sm leading-relaxed text-[#1E3A5F]">
            L'adresse exacte ne sera pas publique. Seule la zone approximative
            (~500m) sera visible aux acheteurs.
          </p>
        </div>
      </div>

      <StepActions />
    </div>
  );
}

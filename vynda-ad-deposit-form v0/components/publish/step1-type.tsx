"use client";

import React from "react"

import {
  Building2,
  Home,
  TreePine,
  ParkingCircle,
  Store,
  Briefcase,
} from "lucide-react";
import {
  usePublishStore,
  type TransactionType,
  type PropertyType,
} from "@/lib/publish-store";
import { StepActions } from "./step-actions";

const TRANSACTIONS: { value: TransactionType; label: string }[] = [
  { value: "vendre", label: "Vendre" },
  { value: "louer", label: "Louer" },
  { value: "colocation", label: "Louer en colocation" },
];

const PROPERTY_TYPES: {
  value: PropertyType;
  label: string;
  icon: React.ElementType;
}[] = [
  { value: "appartement", label: "Appartement", icon: Building2 },
  { value: "maison", label: "Maison", icon: Home },
  { value: "terrain", label: "Terrain", icon: TreePine },
  { value: "parking", label: "Parking/Box", icon: ParkingCircle },
  { value: "commerce", label: "Commerce", icon: Store },
  { value: "bureau", label: "Bureau", icon: Briefcase },
];

const SUBTYPES_APPARTEMENT = [
  "Studio",
  "T1",
  "T2",
  "T3",
  "T4+",
  "Duplex",
  "Loft",
];
const SUBTYPES_MAISON = [
  "Villa",
  "Chalet",
  "Maison de ville",
  "Campagne",
  "Mas",
];

export function Step1Type() {
  const { formData, updateForm } = usePublishStore();

  const toggleSubType = (sub: string) => {
    const current = formData.propertySubTypes;
    const updated = current.includes(sub)
      ? current.filter((s) => s !== sub)
      : [...current, sub];
    updateForm({ propertySubTypes: updated });
  };

  const subTypes =
    formData.propertyType === "appartement"
      ? SUBTYPES_APPARTEMENT
      : formData.propertyType === "maison"
        ? SUBTYPES_MAISON
        : [];

  return (
    <div>
      <h2 className="mb-2 text-2xl font-bold text-[#0B1520]">
        Que souhaitez-vous faire ?
      </h2>
      <p className="mb-6 text-sm text-[#6B7280]">
        Sélectionnez le type de transaction pour votre bien
      </p>

      <div className="mb-8 flex flex-wrap gap-3">
        {TRANSACTIONS.map((t) => (
          <button
            key={t.value}
            type="button"
            onClick={() =>
              updateForm({ transactionType: t.value, propertySubTypes: [] })
            }
            className={`rounded-xl border-2 px-6 py-3 text-base font-semibold transition-all duration-200 ${
              formData.transactionType === t.value
                ? "border-[#2adfb2] bg-[#2adfb2]/10 text-[#0B1520]"
                : "border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#2adfb2]/50"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <h3 className="mb-2 text-lg font-bold text-[#0B1520]">
        Quel type de bien ?
      </h3>
      <p className="mb-4 text-sm text-[#6B7280]">
        Choisissez la catégorie qui correspond le mieux
      </p>

      <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {PROPERTY_TYPES.map((pt) => {
          const Icon = pt.icon;
          const isActive = formData.propertyType === pt.value;
          return (
            <button
              key={pt.value}
              type="button"
              onClick={() =>
                updateForm({ propertyType: pt.value, propertySubTypes: [] })
              }
              className={`flex flex-col items-center justify-center rounded-2xl border-2 p-6 transition-all duration-200 ${
                isActive
                  ? "scale-[1.02] border-[#2adfb2] shadow-[0_4px_12px_rgba(42,223,178,0.2)]"
                  : "border-[#E5E7EB] bg-white hover:border-[#2adfb2]/50"
              }`}
              style={
                isActive
                  ? {
                      background:
                        "linear-gradient(135deg, rgba(42,223,178,0.08), rgba(14,251,192,0.04))",
                    }
                  : undefined
              }
            >
              <Icon
                className={`mb-2 h-8 w-8 ${isActive ? "text-[#2adfb2]" : "text-[#6B7280]"}`}
              />
              <span
                className={`text-sm font-medium ${isActive ? "text-[#0B1520]" : "text-[#4B5563]"}`}
              >
                {pt.label}
              </span>
            </button>
          );
        })}
      </div>

      {subTypes.length > 0 && (
        <div className="mb-8 animate-in fade-in slide-in-from-top-2 duration-300">
          <h3 className="mb-3 text-base font-semibold text-[#0B1520]">
            Type spécifique{" "}
            {formData.propertyType === "appartement"
              ? "d'appartement"
              : "de maison"}{" "}
            :
          </h3>
          <div className="flex flex-wrap gap-2">
            {subTypes.map((sub) => {
              const isActive = formData.propertySubTypes.includes(sub);
              return (
                <button
                  key={sub}
                  type="button"
                  onClick={() => toggleSubType(sub)}
                  className={`rounded-full border-2 px-4 py-2 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "border-[#2adfb2] bg-[#2adfb2] text-white"
                      : "border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#2adfb2]/50"
                  }`}
                >
                  {sub}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <StepActions showBack={false} />
    </div>
  );
}

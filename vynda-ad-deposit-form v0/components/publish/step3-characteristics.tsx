"use client";

import React from "react";

import { useState, useCallback } from "react";
import { ChevronDown, Minus, Plus } from "lucide-react";
import { usePublishStore } from "@/lib/publish-store";
import { StepActions } from "./step-actions";
import { AiPrefillBanner } from "./ai-prefill-banner";

// Accordion Section component
function Section({
  title,
  defaultOpen = false,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-[#E5E7EB] last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between px-5 py-4 text-left"
      >
        <span className="text-base font-semibold text-[#0B1520]">{title}</span>
        <ChevronDown
          className={`h-5 w-5 text-[#6B7280] transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="animate-in slide-in-from-top-1 fade-in px-5 pb-6 duration-200">
          {children}
        </div>
      )}
    </div>
  );
}

// Number stepper component
function NumberStepper({
  label,
  value,
  onChange,
  min = 0,
  max = 20,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="min-w-[100px] text-sm font-medium text-[#4B5563]">
        {label}
      </span>
      <div className="flex items-center gap-1 rounded-xl border-2 border-[#E5E7EB]">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          className="flex h-10 w-10 items-center justify-center rounded-l-lg text-[#6B7280] transition-colors hover:bg-[#F3F4F6]"
          aria-label={`Diminuer ${label}`}
        >
          <Minus className="h-4 w-4" />
        </button>
        <span className="flex h-10 w-10 items-center justify-center text-sm font-semibold text-[#0B1520]">
          {value}
        </span>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          className="flex h-10 w-10 items-center justify-center rounded-r-lg text-[#6B7280] transition-colors hover:bg-[#F3F4F6]"
          aria-label={`Augmenter ${label}`}
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

// Custom checkbox
function CheckboxItem({
  label,
  checked,
  onChange,
  children,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  children?: React.ReactNode;
}) {
  return (
    <div>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className="flex w-full cursor-pointer items-center gap-3 text-left"
      >
        <div
          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-all duration-200 ${checked ? "border-[#2adfb2] bg-[#2adfb2]" : "border-[#D1D5DB] bg-white"}`}
        >
          {checked && (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path
                d="M2 6L5 9L10 3"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </div>
        <span className="text-sm font-medium text-[#4B5563]">{label}</span>
      </button>
      {checked && children && (
        <div className="ml-8 mt-2 border-l-2 border-[#2adfb2]/20 pl-4 animate-in slide-in-from-top-1 duration-200">
          {children}
        </div>
      )}
    </div>
  );
}

const ETATS = [
  "Neuf",
  "Excellent \u00e9tat",
  "Bon \u00e9tat",
  "\u00c0 r\u00e9nover",
  "\u00c0 rafra\u00eechir",
  "En construction",
];

const VUES = [
  "Vue montagne",
  "Vue lac/vall\u00e9e",
  "Vue mer",
  "Vue parc/nature",
  "Vue d\u00e9gag\u00e9e",
  "Sans vis-\u00e0-vis",
];

const EQUIPEMENTS = [
  "Cuisine \u00e9quip\u00e9e",
  "Cuisine ouverte",
  "Baignoire",
  "Douche italienne",
  "Dressing",
  "Bureau am\u00e9nag\u00e9",
  "Acc\u00e8s PMR",
  "Fibre optique",
  "Double vitrage",
  "Volets \u00e9lectriques",
  "Alarme",
  "Vid\u00e9ophone",
  "Digicode",
];

const DPE_CLASSES = [
  { label: "A", color: "#22c55e" },
  { label: "B", color: "#65a30d" },
  { label: "C", color: "#eab308" },
  { label: "D", color: "#f59e0b" },
  { label: "E", color: "#f97316" },
  { label: "F", color: "#ef4444" },
  { label: "G", color: "#dc2626" },
];

const EXTERIEUR_LABELS: Record<string, string> = {
  terrasse: "Terrasse",
  balcon: "Balcon",
  jardin: "Jardin",
  terrain: "Terrain",
};

const PISCINE_LABELS: Record<string, string> = {
  piscine: "Piscine",
  spa: "Spa / Jacuzzi",
  sauna: "Sauna",
  hammam: "Hammam",
  sallesport: "Salle de sport",
  massage: "Salle de massage",
};

const RANGEMENT_LABELS: Record<string, string> = {
  cave: "Cave",
  cellier: "Cellier",
  caveVin: "Cave \u00e0 vin",
  sousSol: "Sous-sol",
  grenier: "Grenier",
  buanderie: "Buanderie",
};

const CHAUFFAGE_LABELS: Record<string, string> = {
  cheminee: "Chemin\u00e9e",
  poele: "Po\u00eale",
  chauffageCentral: "Chauffage central",
  plancherChauffant: "Plancher chauffant",
  climatisation: "Climatisation",
};

export function Step3Characteristics() {
  const { formData, updateForm } = usePublishStore();

  const toggleArrayItem = useCallback(
    (key: "vues" | "equipements" | "exposition", item: string) => {
      const arr = formData[key] as string[];
      const updated = arr.includes(item)
        ? arr.filter((i) => i !== item)
        : [...arr, item];
      updateForm({ [key]: updated });
    },
    [formData, updateForm],
  );

  const toggleExterieur = useCallback(
    (key: string) => {
      const ext = { ...formData.exterieurs };
      ext[key] = { ...ext[key], checked: !ext[key].checked };
      updateForm({ exterieurs: ext });
    },
    [formData, updateForm],
  );

  const updateExtSurface = useCallback(
    (key: string, val: string) => {
      const ext = { ...formData.exterieurs };
      ext[key] = { ...ext[key], surface: val };
      updateForm({ exterieurs: ext });
    },
    [formData, updateForm],
  );

  const toggleBoolRecord = useCallback(
    (
      recordKey: "piscineWellness" | "rangements" | "chauffage",
      fieldKey: string,
    ) => {
      const record = { ...formData[recordKey] };
      record[fieldKey] = !record[fieldKey];
      updateForm({ [recordKey]: record });
    },
    [formData, updateForm],
  );

  return (
    <div>
      <h2 className="mb-2 text-2xl font-bold text-[#0B1520]">
        {"Caract\u00e9ristiques du bien"}
      </h2>
      <p className="mb-6 text-sm text-[#6B7280]">
        {"Plus vous renseignez de d\u00e9tails, plus votre annonce sera attractive"}
      </p>

      <AiPrefillBanner
        fieldKeys={[
          "surface",
          "chambres",
          "sallesEau",
          "etat",
          "vues",
          "equipements",
          "exposition",
          "piscineWellness",
          "exterieurs",
        ]}
      />

      <div className="rounded-2xl border border-[#E5E7EB] bg-white">
        {/* Principales */}
        <Section title="Caract\u00e9ristiques principales" defaultOpen>
          <div className="flex flex-col gap-5">
            <div>
              <label
                htmlFor="surface"
                className="mb-1.5 block text-sm font-semibold text-[#0B1520]"
              >
                {"Surface habitable"} <span className="text-[#2adfb2]">*</span>
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="surface"
                  type="number"
                  value={formData.surface}
                  onChange={(e) => updateForm({ surface: e.target.value })}
                  placeholder="70"
                  className="h-12 w-32 rounded-xl border-2 border-[#E5E7EB] bg-white px-4 text-base text-[#0B1520] placeholder:text-[#9CA3AF] transition-all duration-200 focus:border-[#2adfb2] focus:shadow-[0_0_0_3px_rgba(42,223,178,0.1)] focus:outline-none"
                />
                <span className="text-sm font-medium text-[#6B7280]">{"\u00b2"}</span>
              </div>
            </div>

            <div>
              <label className="mb-3 block text-sm font-semibold text-[#0B1520]">
                {"Nombre de pi\u00e8ces"} <span className="text-[#2adfb2]">*</span>
              </label>
              <div className="flex flex-wrap gap-4">
                <NumberStepper
                  label="Chambres"
                  value={formData.chambres}
                  onChange={(v) => updateForm({ chambres: v })}
                />
                <NumberStepper
                  label="Salles d'eau"
                  value={formData.sallesEau}
                  onChange={(v) => updateForm({ sallesEau: v })}
                />
                <NumberStepper
                  label="WC"
                  value={formData.wc}
                  onChange={(v) => updateForm({ wc: v })}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="etat"
                className="mb-1.5 block text-sm font-semibold text-[#0B1520]"
              >
                {"\u00c9tat du bien"} <span className="text-[#2adfb2]">*</span>
              </label>
              <select
                id="etat"
                value={formData.etat}
                onChange={(e) => updateForm({ etat: e.target.value })}
                className="h-12 w-full rounded-xl border-2 border-[#E5E7EB] bg-white px-4 text-base text-[#0B1520] transition-all duration-200 focus:border-[#2adfb2] focus:shadow-[0_0_0_3px_rgba(42,223,178,0.1)] focus:outline-none"
              >
                <option value="">{"S\u00e9lectionnez l'\u00e9tat"}</option>
                {ETATS.map((e) => (
                  <option key={e} value={e}>
                    {e}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="annee"
                className="mb-1.5 block text-sm font-semibold text-[#0B1520]"
              >
                {"Ann\u00e9e de construction"}
              </label>
              <input
                id="annee"
                type="number"
                value={formData.anneeConstruction}
                onChange={(e) =>
                  updateForm({ anneeConstruction: e.target.value })
                }
                placeholder="2020"
                className="h-12 w-32 rounded-xl border-2 border-[#E5E7EB] bg-white px-4 text-base text-[#0B1520] placeholder:text-[#9CA3AF] transition-all duration-200 focus:border-[#2adfb2] focus:shadow-[0_0_0_3px_rgba(42,223,178,0.1)] focus:outline-none"
              />
            </div>
          </div>
        </Section>

        {/* Ext\u00e9rieurs */}
        <Section title="Ext\u00e9rieurs">
          <div className="flex flex-col gap-4">
            {Object.entries(formData.exterieurs).map(([key, val]) => (
              <CheckboxItem
                key={key}
                label={EXTERIEUR_LABELS[key] || key}
                checked={val.checked}
                onChange={() => toggleExterieur(key)}
              >
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={val.surface}
                    onChange={(e) => updateExtSurface(key, e.target.value)}
                    placeholder="Surface"
                    className="h-10 w-24 rounded-lg border-2 border-[#E5E7EB] bg-white px-3 text-sm text-[#0B1520] placeholder:text-[#9CA3AF] focus:border-[#2adfb2] focus:outline-none"
                  />
                  <span className="text-sm text-[#6B7280]">{"\u00b2"}</span>
                </div>
              </CheckboxItem>
            ))}
          </div>
        </Section>

        {/* Vues & Cadre */}
        <Section title="Vues & Cadre">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {VUES.map((vue) => (
              <CheckboxItem
                key={vue}
                label={vue}
                checked={formData.vues.includes(vue)}
                onChange={() => toggleArrayItem("vues", vue)}
              />
            ))}
          </div>
        </Section>

        {/* Piscine & Wellness */}
        <Section title="Piscine & Wellness">
          <div className="flex flex-col gap-3">
            {Object.entries(formData.piscineWellness).map(([key, val]) => (
              <CheckboxItem
                key={key}
                label={PISCINE_LABELS[key] || key}
                checked={val}
                onChange={() => toggleBoolRecord("piscineWellness", key)}
              />
            ))}
          </div>
        </Section>

        {/* Rangements */}
        <Section title="Rangements">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {Object.entries(formData.rangements).map(([key, val]) => (
              <CheckboxItem
                key={key}
                label={RANGEMENT_LABELS[key] || key}
                checked={val}
                onChange={() => toggleBoolRecord("rangements", key)}
              />
            ))}
          </div>
        </Section>

        {/* Chauffage & Climatisation */}
        <Section title="Chauffage & Climatisation">
          <div className="flex flex-col gap-3">
            {Object.entries(formData.chauffage).map(([key, val]) => (
              <CheckboxItem
                key={key}
                label={CHAUFFAGE_LABELS[key] || key}
                checked={val}
                onChange={() => toggleBoolRecord("chauffage", key)}
              />
            ))}
          </div>
        </Section>

        {/* \u00c9quipements int\u00e9rieurs */}
        <Section title="\u00c9quipements int\u00e9rieurs">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {EQUIPEMENTS.map((eq) => (
              <CheckboxItem
                key={eq}
                label={eq}
                checked={formData.equipements.includes(eq)}
                onChange={() => toggleArrayItem("equipements", eq)}
              />
            ))}
          </div>
        </Section>

        {/* Parking & Garage */}
        <Section title="Parking & Garage">
          <div className="flex flex-col gap-5">
            {/* Parking */}
            <CheckboxItem
              label="Parking"
              checked={formData.hasParking}
              onChange={() =>
                updateForm({ hasParking: !formData.hasParking })
              }
            >
              <div className="flex items-center gap-2">
                <label
                  htmlFor="parkingPlaces"
                  className="text-sm font-medium text-[#4B5563]"
                >
                  Nombre de places
                </label>
                <input
                  id="parkingPlaces"
                  type="number"
                  min="1"
                  value={formData.parkingPlaces}
                  onChange={(e) =>
                    updateForm({ parkingPlaces: e.target.value })
                  }
                  placeholder="1"
                  className="h-10 w-20 rounded-lg border-2 border-[#E5E7EB] bg-white px-3 text-center text-sm text-[#0B1520] focus:border-[#2adfb2] focus:outline-none"
                />
              </div>
            </CheckboxItem>

            {/* Garage */}
            <CheckboxItem
              label="Garage"
              checked={formData.hasGarage}
              onChange={() =>
                updateForm({ hasGarage: !formData.hasGarage })
              }
            >
              <div className="flex items-center gap-2">
                <label
                  htmlFor="garagePlaces"
                  className="text-sm font-medium text-[#4B5563]"
                >
                  Nombre de places
                </label>
                <input
                  id="garagePlaces"
                  type="number"
                  min="1"
                  value={formData.garagePlaces}
                  onChange={(e) =>
                    updateForm({ garagePlaces: e.target.value })
                  }
                  placeholder="1"
                  className="h-10 w-20 rounded-lg border-2 border-[#E5E7EB] bg-white px-3 text-center text-sm text-[#0B1520] focus:border-[#2adfb2] focus:outline-none"
                />
              </div>
            </CheckboxItem>
          </div>
        </Section>

        {/* Exposition & \u00c9nergie */}
        <Section title="Exposition & \u00c9nergie">
          <div className="flex flex-col gap-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#0B1520]">
                Exposition
              </label>
              <div className="flex flex-wrap gap-2">
                {["Nord", "Sud", "Est", "Ouest"].map((dir) => (
                  <button
                    key={dir}
                    type="button"
                    onClick={() => toggleArrayItem("exposition", dir)}
                    className={`rounded-full border-2 px-4 py-2 text-sm font-medium transition-all duration-200 ${
                      formData.exposition.includes(dir)
                        ? "border-[#2adfb2] bg-[#2adfb2] text-white"
                        : "border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#2adfb2]/50"
                    }`}
                  >
                    {dir}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#0B1520]">
                {"DPE (Classe \u00e9nerg\u00e9tique)"}
              </label>
              <div className="flex flex-wrap gap-2">
                {DPE_CLASSES.map((dpe) => (
                  <button
                    key={dpe.label}
                    type="button"
                    onClick={() => updateForm({ dpe: dpe.label })}
                    className={`flex h-10 w-10 items-center justify-center rounded-lg border-2 text-sm font-bold transition-all duration-200 ${
                      formData.dpe === dpe.label
                        ? "scale-110 border-current text-white"
                        : "border-[#E5E7EB] bg-white hover:scale-105"
                    }`}
                    style={
                      formData.dpe === dpe.label
                        ? {
                            backgroundColor: dpe.color,
                            borderColor: dpe.color,
                          }
                        : { color: dpe.color }
                    }
                  >
                    {dpe.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Section>
      </div>

      <StepActions />
    </div>
  );
}

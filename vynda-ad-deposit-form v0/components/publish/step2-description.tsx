"use client";

import { useState } from "react";
import {
  Sparkles,
  Wand2,
  X,
  Plus,
  Lightbulb,
  AlertTriangle,
  Tag,
  Loader2,
  Brain,
  ChevronRight,
} from "lucide-react";
import { usePublishStore } from "@/lib/publish-store";
import { StepActions } from "./step-actions";

const QUICK_SUGGESTIONS = [
  "Proche commerces",
  "Garage 2 places",
  "DPE A",
  "Vue panoramique",
  "Quartier calme",
];

export function Step2Description() {
  const { formData, updateForm, isAiProcessing, runAiPreFill } =
    usePublishStore();
  const [newPointFort, setNewPointFort] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [newTag, setNewTag] = useState("");
  const [showAiHint, setShowAiHint] = useState(false);

  const addPointFort = (text?: string) => {
    const value = text || newPointFort.trim();
    if (!value || formData.pointsForts.length >= 5) return;
    if (formData.pointsForts.includes(value)) return;
    updateForm({ pointsForts: [...formData.pointsForts, value] });
    setNewPointFort("");
  };

  const removePointFort = (idx: number) => {
    updateForm({
      pointsForts: formData.pointsForts.filter((_, i) => i !== idx),
    });
  };

  const removeTag = (tag: string) => {
    updateForm({ tags: formData.tags.filter((t) => t !== tag) });
  };

  const addTag = () => {
    if (!newTag.trim() || formData.tags.length >= 15) return;
    updateForm({ tags: [...formData.tags, newTag.trim()] });
    setNewTag("");
  };

  const handleAiPreFill = () => {
    if (formData.description.length < 30) return;
    runAiPreFill();
    setShowAiHint(true);
  };

  const descLength = formData.description.length;
  const hasEnoughForAi = descLength >= 30;

  return (
    <div>
      <h2 className="mb-2 text-2xl font-bold text-[#0B1520]">
        Décrivez votre bien
      </h2>
      <p className="mb-2 text-sm text-[#6B7280]">
        Un titre accrocheur et une description détaillée attirent plus
        d'acheteurs
      </p>

      {/* AI hint banner */}
      <div className="mb-6 flex items-start gap-3 rounded-2xl border-2 border-[#2adfb2]/20 bg-gradient-to-r from-[#2adfb2]/5 to-transparent p-4">
        <Brain className="mt-0.5 h-5 w-5 shrink-0 text-[#2adfb2]" />
        <div>
          <p className="text-sm font-semibold text-[#0B1520]">
            La description alimente l'IA
          </p>
          <p className="mt-0.5 text-xs text-[#6B7280]">
            Plus votre description est riche, plus les étapes suivantes
            (localisation, caractéristiques, prix...) seront pré-remplies
            automatiquement par notre IA.
          </p>
        </div>
      </div>

      {/* Title */}
      <div className="mb-6">
        <label
          htmlFor="title"
          className="mb-1.5 block text-sm font-semibold text-[#0B1520]"
        >
          Titre de votre annonce <span className="text-[#2adfb2]">*</span>
        </label>
        <input
          id="title"
          type="text"
          maxLength={70}
          value={formData.title}
          onChange={(e) => updateForm({ title: e.target.value })}
          placeholder="Villa moderne avec vue montagne spectaculaire"
          className="h-12 w-full rounded-xl border-2 border-[#E5E7EB] bg-white px-4 text-base text-[#0B1520] placeholder:text-[#9CA3AF] transition-all duration-200 focus:border-[#2adfb2] focus:shadow-[0_0_0_3px_rgba(42,223,178,0.1)] focus:outline-none"
        />
        <p className="mt-1 text-right text-xs text-[#9CA3AF]">
          <span
            className={formData.title.length > 63 ? "text-[#f97316]" : ""}
          >
            {formData.title.length}
          </span>{" "}
          / 70 caractères
        </p>

        <div className="mt-2 flex gap-2 rounded-xl border-l-[3px] border-[#2adfb2] bg-[#2adfb2]/5 p-3">
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#2adfb2]" />
          <p className="text-xs text-[#4B5563]">
            {'Conseil : Soyez précis et attractif. Ex: "Villa 5ch, piscine chauffée, vue Pyrénées"'}
          </p>
        </div>
      </div>

      {/* Description */}
      <div className="mb-6 border-t border-[#E5E7EB] pt-6">
        <label
          htmlFor="description"
          className="mb-1.5 block text-sm font-semibold text-[#0B1520]"
        >
          Description détaillée <span className="text-[#2adfb2]">*</span>
        </label>
        <textarea
          id="description"
          maxLength={3000}
          rows={10}
          value={formData.description}
          onChange={(e) => updateForm({ description: e.target.value })}
          placeholder={`Décrivez votre bien en détail pour que l'IA pré-remplisse les étapes suivantes.\n\nExemple : "Magnifique villa de 250m² à Escaldes-Engordany avec 5 chambres, 3 salles de bain, piscine chauffée et vue panoramique sur les Pyrénées. Terrasse de 40m², jardin de 200m², exposition plein sud. Cuisine équipée, douche italienne, dressing. État neuf, DPE A. Prix : 890 000€"`}
          className="min-h-[280px] w-full resize-y rounded-xl border-2 border-[#E5E7EB] bg-white p-4 text-base leading-relaxed text-[#0B1520] placeholder:text-[#9CA3AF] transition-all duration-200 focus:border-[#2adfb2] focus:shadow-[0_0_0_3px_rgba(42,223,178,0.1)] focus:outline-none"
        />
        <div className="mt-1 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {!hasEnoughForAi && descLength > 0 && (
              <span className="text-xs text-[#f97316]">
                Encore {30 - descLength} caractères pour activer l'IA
              </span>
            )}
            {hasEnoughForAi && (
              <span className="flex items-center gap-1 text-xs text-[#2adfb2]">
                <Sparkles className="h-3 w-3" />
                IA activable
              </span>
            )}
          </div>
          <span className="text-xs text-[#9CA3AF]">
            <span
              className={descLength > 2700 ? "text-[#f97316]" : ""}
            >
              {descLength}
            </span>{" "}
            / 3000
          </span>
        </div>

        {/* AI Buttons */}
        <div className="mt-3 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              setIsGenerating(true);
              setTimeout(() => setIsGenerating(false), 2000);
            }}
            disabled={isGenerating}
            className="flex items-center gap-2 rounded-xl border-2 border-[#2adfb2] bg-transparent px-4 py-2 text-sm font-medium text-[#2adfb2] transition-colors hover:bg-[#2adfb2]/5 disabled:opacity-50"
          >
            {isGenerating ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4" />
            )}
            Générer texte
          </button>
          <button
            type="button"
            className="flex items-center gap-2 rounded-xl border-2 border-[#2adfb2] bg-transparent px-4 py-2 text-sm font-medium text-[#2adfb2] transition-colors hover:bg-[#2adfb2]/5"
          >
            <Wand2 className="h-4 w-4" />
            Améliorer mon texte
          </button>
        </div>
      </div>

      {/* Points forts */}
      <div className="mb-6 border-t border-[#E5E7EB] pt-6">
        <h3 className="mb-3 text-base font-semibold text-[#0B1520]">
          Points forts{" "}
          <span className="font-normal text-[#9CA3AF]">(optionnel)</span>
        </h3>

        <div className="flex flex-col gap-2">
          {formData.pointsForts.map((pf, idx) => (
            <div key={pf} className="flex items-center gap-2">
              <span className="text-[#2adfb2]">{"•"}</span>
              <span className="flex-1 text-sm text-[#4B5563]">{pf}</span>
              <button
                type="button"
                onClick={() => removePointFort(idx)}
                className="flex h-6 w-6 items-center justify-center rounded text-[#9CA3AF] transition-colors hover:text-[#ef4444]"
                aria-label="Supprimer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        {formData.pointsForts.length < 5 && (
          <div className="mt-2 flex gap-2">
            <input
              type="text"
              value={newPointFort}
              onChange={(e) => setNewPointFort(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addPointFort()}
              placeholder="Ajouter un point fort"
              className="h-10 flex-1 rounded-lg border-2 border-dashed border-[#E5E7EB] bg-white px-3 text-sm text-[#0B1520] placeholder:text-[#9CA3AF] focus:border-[#2adfb2] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => addPointFort()}
              className="flex h-10 items-center gap-1 rounded-lg border-2 border-dashed border-[#2adfb2] bg-transparent px-3 text-sm font-medium text-[#2adfb2] transition-colors hover:bg-[#2adfb2]/5"
            >
              <Plus className="h-4 w-4" />
              Ajouter
            </button>
          </div>
        )}

        <div className="mt-3">
          <p className="mb-2 flex items-center gap-1 text-xs text-[#6B7280]">
            <Lightbulb className="h-3.5 w-3.5" />
            Suggestions rapides :
          </p>
          <div className="flex flex-wrap gap-2">
            {QUICK_SUGGESTIONS.filter(
              (s) => !formData.pointsForts.includes(s)
            ).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => addPointFort(s)}
                className="rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-xs font-medium text-[#4B5563] transition-all hover:border-[#2adfb2] hover:bg-[#2adfb2]/5"
              >
                + {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tags */}
      <div className="mb-6 border-t border-[#E5E7EB] pt-6">
        <h3 className="mb-3 text-base font-semibold text-[#0B1520]">
          Tags{" "}
          <span className="font-normal text-[#9CA3AF]">(optionnel)</span>
        </h3>

        {formData.tags.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-2">
            {formData.tags.map((tag) => (
              <span
                key={tag}
                className="flex items-center gap-1 rounded-full bg-[#2adfb2]/10 px-3 py-1 text-xs font-medium text-[#0B1520] transition-transform hover:scale-105"
              >
                {tag}
                <button
                  type="button"
                  onClick={() => removeTag(tag)}
                  className="ml-0.5 text-[#9CA3AF] hover:text-[#ef4444]"
                  aria-label={`Supprimer tag ${tag}`}
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
        )}

        {formData.tags.length < 15 && (
          <div className="flex gap-2">
            <input
              type="text"
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTag()}
              placeholder="Ajouter un tag"
              className="h-9 flex-1 rounded-full border border-[#E5E7EB] bg-white px-3 text-xs text-[#0B1520] focus:border-[#2adfb2] focus:outline-none"
            />
            <button
              type="button"
              onClick={addTag}
              className="rounded-full bg-[#2adfb2] px-3 py-1.5 text-xs font-medium text-white"
            >
              + Ajouter
            </button>
          </div>
        )}
        <p className="mt-2 text-right text-xs text-[#9CA3AF]">
          {formData.tags.length}/15 tags
        </p>
      </div>

      {/* AI Pre-fill CTA */}
      <div className="border-t border-[#E5E7EB] pt-6">
        <h3 className="mb-2 flex items-center gap-2 text-base font-semibold text-[#0B1520]">
          <Brain className="h-5 w-5 text-[#2adfb2]" />
          Pré-remplissage IA
        </h3>
        <p className="mb-4 text-sm text-[#6B7280]">
          Lancez l'analyse de votre description pour pré-remplir
          automatiquement les étapes suivantes.
        </p>

        <button
          type="button"
          onClick={handleAiPreFill}
          disabled={!hasEnoughForAi || isAiProcessing}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2adfb2] py-4 text-base font-bold text-white shadow-lg transition-all duration-200 hover:scale-[1.02] hover:shadow-xl disabled:scale-100 disabled:opacity-50 disabled:shadow-none"
        >
          {isAiProcessing ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Analyse en cours...
            </>
          ) : (
            <>
              <Sparkles className="h-5 w-5" />
              Analyser et pré-remplir les étapes
            </>
          )}
        </button>

        {!hasEnoughForAi && (
          <p className="mt-2 text-center text-xs text-[#9CA3AF]">
            Ajoutez au moins 30 caractères de description pour activer l'IA
          </p>
        )}

        {showAiHint && !isAiProcessing && (
          <div className="mt-4 flex items-start gap-3 rounded-xl border-l-[3px] border-[#2adfb2] bg-[#2adfb2]/5 p-4 animate-in fade-in duration-500">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#2adfb2]" />
            <div>
              <p className="text-sm font-medium text-[#0B1520]">
                Analyse terminée
              </p>
              <p className="mt-0.5 text-xs text-[#6B7280]">
                Les champs détectés dans votre description ont été
                pré-remplis. Continuez pour vérifier et compléter chaque
                étape.
              </p>
            </div>
          </div>
        )}
      </div>

      <StepActions />
    </div>
  );
}

"use client";

import { useState } from "react";
import {
  Rocket,
  Save,
  ChevronLeft,
  Eye,
  CheckCircle2,
  Star,
  RefreshCw,
  BadgeCheck,
  Info,
  ExternalLink,
  Loader2,
} from "lucide-react";
import { usePublishStore } from "@/lib/publish-store";
import { DetailPreview } from "./detail-preview";

export function Step7Review() {
  const { formData, updateForm, prevStep } = usePublishStore();
  const [showSuccess, setShowSuccess] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [showDetail, setShowDetail] = useState(false);

  const canPublish = formData.acceptCGU && formData.certifieExact;

  const handlePublish = () => {
    if (!canPublish) return;
    setIsPublishing(true);
    setTimeout(() => {
      setIsPublishing(false);
      setShowSuccess(true);
    }, 2500);
  };

  const displayPrice =
    formData.transactionType === "vendre"
      ? formData.prixVente
        ? `${formData.prixVente} EUR`
        : "Non renseigné"
      : formData.loyerMensuel
        ? `${formData.loyerMensuel} EUR/mois`
        : "Non renseigné";

  return (
    <div>
      <h2 className="mb-2 text-2xl font-bold text-[#0B1520]">
        Révision & Publication
      </h2>
      <p className="mb-6 text-sm text-[#6B7280]">
        Vérifiez votre annonce avant publication
      </p>

      {/* Preview card */}
      <div className="mb-6 rounded-2xl border border-[#E5E7EB] bg-white p-6">
        <h3 className="mb-4 text-base font-semibold text-[#0B1520]">
          Prévisualisation
        </h3>
        <div className="mx-auto max-w-[400px]">
          <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] shadow-sm">
            <div className="relative aspect-[4/3] bg-gradient-to-br from-[#F3F4F6] to-[#E5E7EB]">
              {formData.photos[0] ? (
                <img
                  src={formData.photos[0].url || "/placeholder.svg"}
                  alt="Couverture"
                  className="h-full w-full object-cover"
                  crossOrigin="anonymous"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-[#9CA3AF]">
                  <span className="text-sm">Aucune photo</span>
                </div>
              )}
              {formData.boostUne && (
                <div className="absolute left-3 top-3 rounded-full bg-[#2adfb2] px-3 py-1 text-xs font-bold text-white shadow">
                  A LA UNE
                </div>
              )}
              {formData.boostVerifie && (
                <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-[#22c55e] px-2 py-1 text-[10px] font-bold text-white shadow">
                  <BadgeCheck className="h-3 w-3" />
                  VERIFIE
                </div>
              )}
            </div>
            <div className="p-4">
              <p className="text-lg font-bold text-[#0B1520]">
                {displayPrice}
              </p>
              <p className="mt-1 line-clamp-2 text-sm font-medium text-[#0B1520]">
                {formData.title || "Titre non renseigné"}
              </p>
              <p className="mt-1 text-xs text-[#6B7280]">
                {[
                  formData.surface ? `${formData.surface} m²` : null,
                  formData.chambres > 0 ? `${formData.chambres} ch` : null,
                  formData.paroisse || null,
                ]
                  .filter(Boolean)
                  .join(" - ") || "Détails à compléter"}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={() => setShowDetail(true)}
            className="flex items-center gap-2 rounded-xl border-2 border-[#E5E7EB] bg-white px-4 py-2 text-sm font-medium text-[#4B5563] transition-colors hover:border-[#2adfb2] hover:bg-[#F9FAFB] hover:text-[#2adfb2]"
          >
            <Eye className="h-4 w-4" />
            {"Voir en mode d\u00e9tail"}
          </button>
        </div>
      </div>

      {/* Contact */}
      <div className="mb-6 rounded-2xl border border-[#E5E7EB] bg-white p-6">
        <h3 className="mb-4 text-base font-semibold text-[#0B1520]">
          Vos coordonnées de contact
        </h3>
        <div className="flex flex-col gap-4">
          <div>
            <label
              htmlFor="contactNom"
              className="mb-1.5 block text-sm font-semibold text-[#0B1520]"
            >
              Nom affiché publiquement
            </label>
            <input
              id="contactNom"
              type="text"
              value={formData.contactNom}
              onChange={(e) => updateForm({ contactNom: e.target.value })}
              placeholder="Jean Dupont"
              className="h-12 w-full rounded-xl border-2 border-[#E5E7EB] bg-white px-4 text-base text-[#0B1520] placeholder:text-[#9CA3AF] focus:border-[#2adfb2] focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="contactEmail"
              className="mb-1.5 block text-sm font-semibold text-[#0B1520]"
            >
              Email de contact
            </label>
            <input
              id="contactEmail"
              type="email"
              value={formData.contactEmail}
              onChange={(e) => updateForm({ contactEmail: e.target.value })}
              placeholder="jean.dupont@email.com"
              className="h-12 w-full rounded-xl border-2 border-[#E5E7EB] bg-white px-4 text-base text-[#0B1520] placeholder:text-[#9CA3AF] focus:border-[#2adfb2] focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="contactTel"
              className="mb-1.5 block text-sm font-semibold text-[#0B1520]"
            >
              Téléphone
            </label>
            <input
              id="contactTel"
              type="tel"
              value={formData.contactTel}
              onChange={(e) => updateForm({ contactTel: e.target.value })}
              placeholder="+376 XXX XXX"
              className="h-12 w-full rounded-xl border-2 border-[#E5E7EB] bg-white px-4 text-base text-[#0B1520] placeholder:text-[#9CA3AF] focus:border-[#2adfb2] focus:outline-none"
            />
          </div>
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={formData.masquerNumero}
              onChange={() =>
                updateForm({ masquerNumero: !formData.masquerNumero })
              }
              className="sr-only"
            />
            <div
              className={`flex h-5 w-5 items-center justify-center rounded-md border-2 transition-all ${formData.masquerNumero ? "border-[#2adfb2] bg-[#2adfb2]" : "border-[#E5E7EB]"}`}
            >
              {formData.masquerNumero && (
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
            <span className="text-sm text-[#4B5563]">
              Masquer mon numéro (contact uniquement par message)
            </span>
          </label>
        </div>
      </div>

      {/* Boost options */}
      <div className="mb-6 rounded-2xl border border-[#E5E7EB] bg-white p-6">
        <h3 className="mb-4 text-base font-semibold text-[#0B1520]">
          Options de boost{" "}
          <span className="font-normal text-[#9CA3AF]">(optionnel)</span>
        </h3>
        <div className="flex flex-col gap-3">
          {/* Une */}
          <label
            className={`flex cursor-pointer gap-4 rounded-xl border-2 p-5 transition-all duration-200 hover:scale-[1.01] ${formData.boostUne ? "border-[#2adfb2] bg-[#2adfb2]/10" : "border-[#2adfb2]/20 bg-[#2adfb2]/5"}`}
          >
            <input
              type="checkbox"
              checked={formData.boostUne}
              onChange={() => updateForm({ boostUne: !formData.boostUne })}
              className="sr-only"
            />
            <div
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-all ${formData.boostUne ? "border-[#2adfb2] bg-[#2adfb2]" : "border-[#2adfb2]/40"}`}
            >
              {formData.boostUne && (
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
            <div>
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 text-[#2adfb2]" />
                <span className="font-semibold text-[#0B1520]">
                  Annonce à la Une
                </span>
                <span className="text-sm font-bold text-[#2adfb2]">
                  29EUR / semaine
                </span>
              </div>
              <p className="mt-1 text-sm text-[#6B7280]">
                {"Affichage prioritaire en haut des résultats avec badge \"A LA UNE\""}
              </p>
            </div>
          </label>

          {/* Vérifié */}
          <label
            className={`flex cursor-pointer gap-4 rounded-xl border-2 p-5 transition-all duration-200 hover:scale-[1.01] ${formData.boostVerifie ? "border-[#22c55e] bg-[#22c55e]/10" : "border-[#22c55e]/20 bg-[#F0FDF4]"}`}
          >
            <input
              type="checkbox"
              checked={formData.boostVerifie}
              onChange={() =>
                updateForm({ boostVerifie: !formData.boostVerifie })
              }
              className="sr-only"
            />
            <div
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-all ${formData.boostVerifie ? "border-[#22c55e] bg-[#22c55e]" : "border-[#22c55e]/40"}`}
            >
              {formData.boostVerifie && (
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
            <div>
              <div className="flex items-center gap-2">
                <BadgeCheck className="h-4 w-4 text-[#22c55e]" />
                <span className="font-semibold text-[#0B1520]">
                  Badge Vérifié
                </span>
                <span className="text-sm font-bold text-[#22c55e]">
                  15EUR
                </span>
              </div>
              <p className="mt-1 text-sm text-[#6B7280]">
                {"Vérification identité + bien - +40% de confiance acheteurs"}
              </p>
            </div>
          </label>

          {/* Refresh */}
          <label
            className={`flex cursor-pointer gap-4 rounded-xl border-2 p-5 transition-all duration-200 hover:scale-[1.01] ${formData.boostRefresh ? "border-[#3b82f6] bg-[#3b82f6]/10" : "border-[#3b82f6]/20 bg-[#EFF6FF]"}`}
          >
            <input
              type="checkbox"
              checked={formData.boostRefresh}
              onChange={() =>
                updateForm({ boostRefresh: !formData.boostRefresh })
              }
              className="sr-only"
            />
            <div
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-all ${formData.boostRefresh ? "border-[#3b82f6] bg-[#3b82f6]" : "border-[#3b82f6]/40"}`}
            >
              {formData.boostRefresh && (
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
            <div>
              <div className="flex items-center gap-2">
                <RefreshCw className="h-4 w-4 text-[#3b82f6]" />
                <span className="font-semibold text-[#0B1520]">
                  Refresh automatique
                </span>
                <span className="text-sm font-bold text-[#3b82f6]">
                  19EUR / mois
                </span>
              </div>
              <p className="mt-1 text-sm text-[#6B7280]">
                Annonce remontée tous les 3 jours dans les résultats récents
              </p>
            </div>
          </label>
        </div>
      </div>

      {/* CGU */}
      <div className="mb-6 rounded-2xl border border-[#E5E7EB] bg-white p-6">
        <h3 className="mb-4 text-base font-semibold text-[#0B1520]">
          Conditions & Validation
        </h3>
        <div className="flex flex-col gap-3">
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={formData.acceptCGU}
              onChange={() => updateForm({ acceptCGU: !formData.acceptCGU })}
              className="sr-only"
            />
            <div
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-all ${formData.acceptCGU ? "border-[#2adfb2] bg-[#2adfb2]" : "border-[#E5E7EB]"}`}
            >
              {formData.acceptCGU && (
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
            <span className="text-sm text-[#4B5563]">
              {"J'accepte les "}
              <a href="#" className="font-medium text-[#2adfb2] underline">
                {"Conditions Générales d'Utilisation"}
              </a>{" "}
              <span className="text-[#2adfb2]">*</span>
            </span>
          </label>

          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={formData.certifieExact}
              onChange={() =>
                updateForm({ certifieExact: !formData.certifieExact })
              }
              className="sr-only"
            />
            <div
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-all ${formData.certifieExact ? "border-[#2adfb2] bg-[#2adfb2]" : "border-[#E5E7EB]"}`}
            >
              {formData.certifieExact && (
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
            <span className="text-sm text-[#4B5563]">
              {"Je certifie l'exactitude des informations fournies"}{" "}
              <span className="text-[#2adfb2]">*</span>
            </span>
          </label>

          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={formData.acceptNewsletter}
              onChange={() =>
                updateForm({ acceptNewsletter: !formData.acceptNewsletter })
              }
              className="sr-only"
            />
            <div
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-all ${formData.acceptNewsletter ? "border-[#2adfb2] bg-[#2adfb2]" : "border-[#E5E7EB]"}`}
            >
              {formData.acceptNewsletter && (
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
            <span className="text-sm text-[#4B5563]">
              {"J'accepte de recevoir des conseils par email "}
              <span className="text-[#9CA3AF]">(optionnel)</span>
            </span>
          </label>
        </div>

        <div className="mt-4 flex gap-2 rounded-xl border-l-[3px] border-[#3b82f6] bg-[#EFF6FF] p-4">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#3b82f6]" />
          <p className="text-sm text-[#1E3A5F]">
            Votre annonce sera vérifiée sous 24h avant publication. Vous
            recevrez un email de confirmation.
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-8 border-t border-[#E5E7EB] pt-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={prevStep}
            className="flex items-center gap-2 rounded-xl border-2 border-[#E5E7EB] bg-white px-5 py-3 text-sm font-semibold text-[#4B5563] transition-all hover:bg-[#F9FAFB]"
          >
            <ChevronLeft className="h-4 w-4" />
            Retour
          </button>

          <div className="flex gap-3">
            <button
              type="button"
              className="flex items-center gap-2 rounded-xl border-2 border-[#2adfb2] bg-transparent px-5 py-3 text-sm font-semibold text-[#2adfb2] transition-all hover:bg-[#2adfb2]/5"
            >
              <Save className="h-4 w-4" />
              Sauvegarder brouillon
            </button>

            <button
              type="button"
              onClick={handlePublish}
              disabled={!canPublish || isPublishing}
              className="flex min-w-[200px] items-center justify-center gap-2 rounded-xl bg-[#2adfb2] px-6 py-3.5 text-lg font-bold text-white shadow-[0_8px_24px_rgba(42,223,178,0.3)] transition-all duration-200 hover:scale-105 hover:shadow-[0_12px_32px_rgba(42,223,178,0.4)] disabled:scale-100 disabled:opacity-50 disabled:shadow-none"
            >
              {isPublishing ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Publication...
                </>
              ) : (
                <>
                  <Rocket className="h-5 w-5" />
                  PUBLIER
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Detail preview */}
      {showDetail && <DetailPreview onClose={() => setShowDetail(false)} />}

      {/* Success modal */}
      {showSuccess && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-xl animate-in zoom-in-95 duration-300">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#22c55e]/10">
              <CheckCircle2 className="h-10 w-10 text-[#22c55e]" />
            </div>
            <h3 className="mb-2 text-xl font-bold text-[#0B1520]">
              Annonce envoyée !
            </h3>
            <p className="mb-6 text-sm text-[#6B7280]">
              Votre annonce est en cours de vérification. Vous recevrez un
              email de confirmation sous 24h.
            </p>
            <a
              href="/"
              className="inline-flex items-center gap-2 rounded-xl bg-[#2adfb2] px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
            >
              Voir mes annonces
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

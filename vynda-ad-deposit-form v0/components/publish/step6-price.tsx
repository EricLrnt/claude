"use client";

import { TrendingDown, Info, Calendar } from "lucide-react";
import { usePublishStore } from "@/lib/publish-store";
import { StepActions } from "./step-actions";
import { AiPrefillBanner, AiFieldBadge } from "./ai-prefill-banner";

export function Step6Price() {
  const { formData, updateForm } = usePublishStore();
  const isVente = formData.transactionType === "vendre";
  const isLocation =
    formData.transactionType === "louer" ||
    formData.transactionType === "colocation";

  // Calculate price per m²
  const surface = Number.parseFloat(formData.surface) || 0;
  const prixVente = Number.parseFloat(formData.prixVente.replace(/\s/g, "")) || 0;
  const prixM2 = surface > 0 && prixVente > 0 ? Math.round(prixVente / surface) : 0;

  // Market mock
  const marketAvg = 2800;
  const diff =
    prixM2 > 0 ? Math.round(((prixM2 - marketAvg) / marketAvg) * 100) : 0;

  return (
    <div>
      <h2 className="mb-2 text-2xl font-bold text-[#0B1520]">
        Prix & Disponibilité
      </h2>
      <p className="mb-6 text-sm text-[#6B7280]">
        Définissez le prix et les conditions de votre bien
      </p>

      <AiPrefillBanner fieldKeys={["prixVente", "loyerMensuel"]} />

      {/* Prix section */}
      <div className="mb-6 rounded-2xl border border-[#E5E7EB] bg-white p-6">
        <h3 className="mb-4 text-lg font-semibold text-[#0B1520]">Prix</h3>

        {(isVente || !formData.transactionType) && (
          <div className="flex flex-col gap-4">
            <div>
              <label
                htmlFor="prixVente"
                className="mb-1.5 block text-sm font-semibold text-[#0B1520]"
              >
                Prix de vente <span className="text-[#2adfb2]">*</span>
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="prixVente"
                  type="text"
                  value={formData.prixVente}
                  onChange={(e) => {
                    const raw = e.target.value.replace(/[^\d]/g, "");
                    const formatted = raw.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
                    updateForm({ prixVente: formatted });
                  }}
                  placeholder="495 000"
                  className="h-14 w-full max-w-[280px] rounded-xl border-2 border-[#E5E7EB] bg-white px-4 text-2xl font-semibold text-[#0B1520] placeholder:text-[#D1D5DB] transition-all duration-200 focus:border-[#2adfb2] focus:shadow-[0_0_0_3px_rgba(42,223,178,0.1)] focus:outline-none"
                />
                <span className="text-lg font-medium text-[#6B7280]">EUR</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.prixNegociable}
                  onChange={() =>
                    updateForm({ prixNegociable: !formData.prixNegociable })
                  }
                  className="sr-only"
                />
                <div
                  className={`flex h-5 w-5 items-center justify-center rounded-md border-2 transition-all ${formData.prixNegociable ? "border-[#2adfb2] bg-[#2adfb2]" : "border-[#E5E7EB]"}`}
                >
                  {formData.prixNegociable && (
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
                  Prix négociable
                </span>
              </label>
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.honorairesInclus}
                  onChange={() =>
                    updateForm({ honorairesInclus: !formData.honorairesInclus })
                  }
                  className="sr-only"
                />
                <div
                  className={`flex h-5 w-5 items-center justify-center rounded-md border-2 transition-all ${formData.honorairesInclus ? "border-[#2adfb2] bg-[#2adfb2]" : "border-[#E5E7EB]"}`}
                >
                  {formData.honorairesInclus && (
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
                  {"Honoraires d'agence inclus"}
                </span>
              </label>
            </div>

            {prixM2 > 0 && (
              <p className="text-sm text-[#6B7280]">
                {"Prix au m² : "}
                <span className="font-semibold text-[#0B1520]">
                  {prixM2.toLocaleString("fr-FR")} EUR/m²
                </span>
              </p>
            )}

            {prixM2 > 0 && (
              <div
                className={`flex gap-3 rounded-xl border-l-4 p-4 ${diff < 0 ? "border-[#22c55e] bg-[#F0FDF4]" : diff > 15 ? "border-[#ef4444] bg-[#FEF2F2]" : "border-[#f59e0b] bg-[#FFFBEB]"}`}
              >
                <TrendingDown
                  className={`mt-0.5 h-5 w-5 shrink-0 ${diff < 0 ? "text-[#22c55e]" : "text-[#f59e0b]"}`}
                />
                <div className="text-sm">
                  <p className="font-medium text-[#0B1520]">
                    Prix moyen Escaldes : {marketAvg.toLocaleString("fr-FR")}{" "}
                    EUR/m²
                  </p>
                  <p
                    className={
                      diff < 0 ? "text-[#22c55e]" : "text-[#f59e0b]"
                    }
                  >
                    Votre prix : {diff > 0 ? "+" : ""}
                    {diff}%{" "}
                    {diff < 0 ? "(attractif)" : diff > 15 ? "(élevé)" : "(dans la moyenne)"}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {isLocation && (
          <div className="flex flex-col gap-4">
            <div>
              <label
                htmlFor="loyer"
                className="mb-1.5 block text-sm font-semibold text-[#0B1520]"
              >
                Loyer mensuel <span className="text-[#2adfb2]">*</span>
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="loyer"
                  type="text"
                  value={formData.loyerMensuel}
                  onChange={(e) => {
                    const raw = e.target.value.replace(/[^\d]/g, "");
                    const formatted = raw.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
                    updateForm({ loyerMensuel: formatted });
                  }}
                  placeholder="1 800"
                  className="h-14 w-full max-w-[280px] rounded-xl border-2 border-[#E5E7EB] bg-white px-4 text-2xl font-semibold text-[#0B1520] placeholder:text-[#D1D5DB] transition-all duration-200 focus:border-[#2adfb2] focus:shadow-[0_0_0_3px_rgba(42,223,178,0.1)] focus:outline-none"
                />
                <span className="text-lg font-medium text-[#6B7280]">
                  EUR / mois
                </span>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#0B1520]">
                Charges
              </label>
              <div className="flex flex-col gap-2">
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="radio"
                    name="charges"
                    checked={formData.chargesIncluses}
                    onChange={() => updateForm({ chargesIncluses: true })}
                    className="sr-only"
                  />
                  <div
                    className={`h-5 w-5 rounded-full border-2 transition-all ${formData.chargesIncluses ? "border-[#2adfb2]" : "border-[#E5E7EB]"}`}
                  >
                    {formData.chargesIncluses && (
                      <div className="m-[3px] h-[10px] w-[10px] rounded-full bg-[#2adfb2]" />
                    )}
                  </div>
                  <span className="text-sm text-[#4B5563]">
                    Incluses dans le loyer
                  </span>
                </label>
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="radio"
                    name="charges"
                    checked={!formData.chargesIncluses}
                    onChange={() => updateForm({ chargesIncluses: false })}
                    className="sr-only"
                  />
                  <div
                    className={`h-5 w-5 rounded-full border-2 transition-all ${!formData.chargesIncluses ? "border-[#2adfb2]" : "border-[#E5E7EB]"}`}
                  >
                    {!formData.chargesIncluses && (
                      <div className="m-[3px] h-[10px] w-[10px] rounded-full bg-[#2adfb2]" />
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-[#4B5563]">
                      En supplément :
                    </span>
                    <input
                      type="text"
                      value={formData.chargesMontant}
                      onChange={(e) =>
                        updateForm({ chargesMontant: e.target.value })
                      }
                      placeholder="150"
                      disabled={formData.chargesIncluses}
                      className="h-8 w-20 rounded-lg border-2 border-[#E5E7EB] bg-white px-2 text-sm text-[#0B1520] focus:border-[#2adfb2] focus:outline-none disabled:opacity-40"
                    />
                    <span className="text-sm text-[#6B7280]">EUR / mois</span>
                  </div>
                </label>
              </div>
            </div>

            <div>
              <label
                htmlFor="depot"
                className="mb-1.5 block text-sm font-semibold text-[#0B1520]"
              >
                Dépôt de garantie
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="depot"
                  type="text"
                  value={formData.depotGarantie}
                  onChange={(e) =>
                    updateForm({ depotGarantie: e.target.value })
                  }
                  placeholder="3 600"
                  className="h-12 w-40 rounded-xl border-2 border-[#E5E7EB] bg-white px-4 text-base text-[#0B1520] placeholder:text-[#9CA3AF] focus:border-[#2adfb2] focus:outline-none"
                />
                <span className="text-sm text-[#6B7280]">
                  EUR (suggéré : 2 mois de loyer)
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Disponibilité */}
      <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
        <h3 className="mb-4 text-lg font-semibold text-[#0B1520]">
          Disponibilité
        </h3>

        <div className="flex flex-col gap-4">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#0B1520]">
              Disponible à partir de
            </label>
            <div className="flex flex-col gap-2">
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="radio"
                  name="dispo"
                  checked={formData.disponibilite === "immediate"}
                  onChange={() => updateForm({ disponibilite: "immediate" })}
                  className="sr-only"
                />
                <div
                  className={`h-5 w-5 rounded-full border-2 transition-all ${formData.disponibilite === "immediate" ? "border-[#2adfb2]" : "border-[#E5E7EB]"}`}
                >
                  {formData.disponibilite === "immediate" && (
                    <div className="m-[3px] h-[10px] w-[10px] rounded-full bg-[#2adfb2]" />
                  )}
                </div>
                <span className="text-sm text-[#4B5563]">Immédiatement</span>
              </label>
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="radio"
                  name="dispo"
                  checked={formData.disponibilite === "date"}
                  onChange={() => updateForm({ disponibilite: "date" })}
                  className="sr-only"
                />
                <div
                  className={`h-5 w-5 rounded-full border-2 transition-all ${formData.disponibilite === "date" ? "border-[#2adfb2]" : "border-[#E5E7EB]"}`}
                >
                  {formData.disponibilite === "date" && (
                    <div className="m-[3px] h-[10px] w-[10px] rounded-full bg-[#2adfb2]" />
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-[#4B5563]">
                    Date précise :
                  </span>
                  <div className="relative">
                    <input
                      type="date"
                      value={formData.dateDisponibilite}
                      onChange={(e) =>
                        updateForm({ dateDisponibilite: e.target.value })
                      }
                      disabled={formData.disponibilite !== "date"}
                      min={new Date().toISOString().split("T")[0]}
                      className="h-10 rounded-lg border-2 border-[#E5E7EB] bg-white px-3 text-sm text-[#0B1520] focus:border-[#2adfb2] focus:outline-none disabled:opacity-40"
                    />
                  </div>
                </div>
              </label>
            </div>
          </div>

          {isLocation && (
            <>
              <div>
                <label
                  htmlFor="duree"
                  className="mb-1.5 block text-sm font-semibold text-[#0B1520]"
                >
                  Durée minimale de location
                </label>
                <select
                  id="duree"
                  value={formData.dureeLocation}
                  onChange={(e) =>
                    updateForm({ dureeLocation: e.target.value })
                  }
                  className="h-12 w-full max-w-[280px] rounded-xl border-2 border-[#E5E7EB] bg-white px-4 text-base text-[#0B1520] focus:border-[#2adfb2] focus:outline-none"
                >
                  <option value="3">3 mois</option>
                  <option value="6">6 mois</option>
                  <option value="12">12 mois</option>
                  <option value="24">24 mois</option>
                  <option value="0">Indéterminée</option>
                </select>
              </div>

              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.meuble}
                  onChange={() => updateForm({ meuble: !formData.meuble })}
                  className="sr-only"
                />
                <div
                  className={`flex h-5 w-5 items-center justify-center rounded-md border-2 transition-all ${formData.meuble ? "border-[#2adfb2] bg-[#2adfb2]" : "border-[#E5E7EB]"}`}
                >
                  {formData.meuble && (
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
                <span className="text-sm text-[#4B5563]">Meublé</span>
              </label>

              {formData.meuble && (
                <div className="ml-7 flex gap-3 animate-in slide-in-from-top-1 duration-200">
                  {["Partiellement meublé", "Entièrement meublé"].map(
                    (opt) => (
                      <label
                        key={opt}
                        className="flex cursor-pointer items-center gap-2"
                      >
                        <input
                          type="radio"
                          name="typeMeuble"
                          checked={formData.typeMeuble === opt}
                          onChange={() => updateForm({ typeMeuble: opt })}
                          className="sr-only"
                        />
                        <div
                          className={`h-4 w-4 rounded-full border-2 transition-all ${formData.typeMeuble === opt ? "border-[#2adfb2]" : "border-[#E5E7EB]"}`}
                        >
                          {formData.typeMeuble === opt && (
                            <div className="m-[2px] h-[8px] w-[8px] rounded-full bg-[#2adfb2]" />
                          )}
                        </div>
                        <span className="text-sm text-[#4B5563]">{opt}</span>
                      </label>
                    )
                  )}
                </div>
              )}

              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.animaux}
                  onChange={() => updateForm({ animaux: !formData.animaux })}
                  className="sr-only"
                />
                <div
                  className={`flex h-5 w-5 items-center justify-center rounded-md border-2 transition-all ${formData.animaux ? "border-[#2adfb2] bg-[#2adfb2]" : "border-[#E5E7EB]"}`}
                >
                  {formData.animaux && (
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
                  Animaux acceptés
                </span>
              </label>
            </>
          )}
        </div>
      </div>

      <StepActions />
    </div>
  );
}

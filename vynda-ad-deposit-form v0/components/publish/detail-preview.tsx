"use client";

import {
  X,
  MapPin,
  Bed,
  Bath,
  Maximize,
  Compass,
  Zap,
  Flame,
  Waves,
  Eye,
  TreePine,
  Car,
  Warehouse,
  BadgeCheck,
  Star,
  Phone,
  Mail,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";
import { usePublishStore } from "@/lib/publish-store";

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

export function DetailPreview({ onClose }: { onClose: () => void }) {
  const { formData } = usePublishStore();
  const [photoIndex, setPhotoIndex] = useState(0);

  const displayPrice =
    formData.transactionType === "vendre"
      ? formData.prixVente
        ? `${formData.prixVente} EUR`
        : "Prix non renseign\u00e9"
      : formData.loyerMensuel
        ? `${formData.loyerMensuel} EUR/mois`
        : "Prix non renseign\u00e9";

  const activeExterieurs = Object.entries(formData.exterieurs).filter(
    ([, v]) => v.checked,
  );
  const activeWellness = Object.entries(formData.piscineWellness).filter(
    ([, v]) => v,
  );
  const activeRangements = Object.entries(formData.rangements).filter(
    ([, v]) => v,
  );
  const activeChauffage = Object.entries(formData.chauffage).filter(
    ([, v]) => v,
  );

  const hasPhotos = formData.photos.length > 0;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative my-8 w-full max-w-3xl rounded-2xl bg-white shadow-2xl animate-in slide-in-from-bottom-4 duration-300">
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#4B5563] shadow-md backdrop-blur-sm transition-colors hover:bg-white hover:text-[#0B1520]"
          aria-label="Fermer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Photo gallery */}
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-t-2xl bg-gradient-to-br from-[#F3F4F6] to-[#E5E7EB]">
          {hasPhotos ? (
            <>
              <img
                src={formData.photos[photoIndex]?.url}
                alt={`Photo ${photoIndex + 1}`}
                className="h-full w-full object-cover"
                crossOrigin="anonymous"
              />
              {formData.photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setPhotoIndex(
                        (photoIndex - 1 + formData.photos.length) %
                          formData.photos.length,
                      )
                    }
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#0B1520] shadow-md backdrop-blur-sm transition-colors hover:bg-white"
                    aria-label="Photo pr\u00e9c\u00e9dente"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setPhotoIndex(
                        (photoIndex + 1) % formData.photos.length,
                      )
                    }
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#0B1520] shadow-md backdrop-blur-sm transition-colors hover:bg-white"
                    aria-label="Photo suivante"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                  <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
                    {formData.photos.map((p, i) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setPhotoIndex(i)}
                        className={`h-2 rounded-full transition-all ${i === photoIndex ? "w-6 bg-white" : "w-2 bg-white/50"}`}
                        aria-label={`Photo ${i + 1}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </>
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-2 text-[#9CA3AF]">
              <Eye className="h-10 w-10" />
              <span className="text-sm">Aucune photo</span>
            </div>
          )}

          {/* Badges */}
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            {formData.boostUne && (
              <span className="flex items-center gap-1 rounded-full bg-[#2adfb2] px-3 py-1 text-xs font-bold text-white shadow-md">
                <Star className="h-3 w-3" />A LA UNE
              </span>
            )}
            {formData.boostVerifie && (
              <span className="flex items-center gap-1 rounded-full bg-[#22c55e] px-3 py-1 text-xs font-bold text-white shadow-md">
                <BadgeCheck className="h-3 w-3" />
                VERIFIE
              </span>
            )}
            <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold capitalize text-[#0B1520] backdrop-blur-sm">
              {formData.transactionType === "vendre"
                ? "Vente"
                : formData.transactionType === "louer"
                  ? "Location"
                  : formData.transactionType === "colocation"
                    ? "Colocation"
                    : "Type"}
            </span>
            {formData.propertyType && (
              <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold capitalize text-[#0B1520] backdrop-blur-sm">
                {formData.propertyType}
              </span>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="p-6">
          {/* Price & title */}
          <div className="mb-4">
            <p className="text-2xl font-bold text-[#0B1520]">{displayPrice}</p>
            <h2 className="mt-1 text-lg font-semibold text-[#0B1520]">
              {formData.title || "Titre non renseign\u00e9"}
            </h2>
            {formData.paroisse && (
              <div className="mt-2 flex items-center gap-1.5 text-sm text-[#6B7280]">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>
                  {[formData.address, formData.quartier, formData.paroisse]
                    .filter(Boolean)
                    .join(", ")}
                </span>
              </div>
            )}
          </div>

          {/* Key metrics */}
          <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {formData.surface && (
              <div className="flex items-center gap-2 rounded-xl bg-[#F9FAFB] p-3">
                <Maximize className="h-5 w-5 text-[#2adfb2]" />
                <div>
                  <p className="text-xs text-[#6B7280]">Surface</p>
                  <p className="text-sm font-semibold text-[#0B1520]">
                    {formData.surface} m\u00b2
                  </p>
                </div>
              </div>
            )}
            {formData.chambres > 0 && (
              <div className="flex items-center gap-2 rounded-xl bg-[#F9FAFB] p-3">
                <Bed className="h-5 w-5 text-[#2adfb2]" />
                <div>
                  <p className="text-xs text-[#6B7280]">Chambres</p>
                  <p className="text-sm font-semibold text-[#0B1520]">
                    {formData.chambres}
                  </p>
                </div>
              </div>
            )}
            {formData.sallesEau > 0 && (
              <div className="flex items-center gap-2 rounded-xl bg-[#F9FAFB] p-3">
                <Bath className="h-5 w-5 text-[#2adfb2]" />
                <div>
                  <p className="text-xs text-[#6B7280]">{"Salles d'eau"}</p>
                  <p className="text-sm font-semibold text-[#0B1520]">
                    {formData.sallesEau}
                  </p>
                </div>
              </div>
            )}
            {formData.exposition.length > 0 && (
              <div className="flex items-center gap-2 rounded-xl bg-[#F9FAFB] p-3">
                <Compass className="h-5 w-5 text-[#2adfb2]" />
                <div>
                  <p className="text-xs text-[#6B7280]">Exposition</p>
                  <p className="text-sm font-semibold text-[#0B1520]">
                    {formData.exposition.join(", ")}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Description */}
          {formData.description && (
            <div className="mb-6">
              <h3 className="mb-2 text-base font-semibold text-[#0B1520]">
                Description
              </h3>
              <p className="whitespace-pre-line text-sm leading-relaxed text-[#4B5563]">
                {formData.description}
              </p>
            </div>
          )}

          {/* Points forts */}
          {formData.pointsForts.length > 0 && (
            <div className="mb-6">
              <h3 className="mb-2 text-base font-semibold text-[#0B1520]">
                Points forts
              </h3>
              <div className="flex flex-wrap gap-2">
                {formData.pointsForts.map((p) => (
                  <span
                    key={p}
                    className="rounded-full bg-[#2adfb2]/10 px-3 py-1 text-sm font-medium text-[#0B1520]"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Tags */}
          {formData.tags.length > 0 && (
            <div className="mb-6 flex flex-wrap gap-1.5">
              {formData.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-[#F3F4F6] px-2.5 py-0.5 text-xs text-[#6B7280]"
                >
                  #{t}
                </span>
              ))}
            </div>
          )}

          {/* Detail sections */}
          <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Etat */}
            {formData.etat && (
              <DetailSection title="\u00c9tat">
                <p className="text-sm text-[#4B5563]">{formData.etat}</p>
                {formData.anneeConstruction && (
                  <p className="text-xs text-[#9CA3AF]">
                    Construit en {formData.anneeConstruction}
                  </p>
                )}
              </DetailSection>
            )}

            {/* DPE */}
            {formData.dpe && (
              <DetailSection title="DPE">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#2adfb2]/10 text-sm font-bold text-[#2adfb2]">
                  {formData.dpe}
                </span>
              </DetailSection>
            )}

            {/* Vues */}
            {formData.vues.length > 0 && (
              <DetailSection title="Vues & Cadre" icon={<Eye className="h-4 w-4" />}>
                <div className="flex flex-wrap gap-1.5">
                  {formData.vues.map((v) => (
                    <span
                      key={v}
                      className="rounded-full bg-[#F3F4F6] px-2.5 py-1 text-xs font-medium text-[#4B5563]"
                    >
                      {v}
                    </span>
                  ))}
                </div>
              </DetailSection>
            )}

            {/* Ext\u00e9rieurs */}
            {activeExterieurs.length > 0 && (
              <DetailSection
                title="Ext\u00e9rieurs"
                icon={<TreePine className="h-4 w-4" />}
              >
                <div className="flex flex-col gap-1">
                  {activeExterieurs.map(([key, val]) => (
                    <span key={key} className="text-sm text-[#4B5563]">
                      {EXTERIEUR_LABELS[key] || key}
                      {val.surface ? ` - ${val.surface} m\u00b2` : ""}
                    </span>
                  ))}
                </div>
              </DetailSection>
            )}

            {/* Parking & Garage */}
            {(formData.hasParking || formData.hasGarage) && (
              <DetailSection
                title="Parking & Garage"
                icon={<Car className="h-4 w-4" />}
              >
                <div className="flex flex-col gap-1">
                  {formData.hasParking && (
                    <span className="text-sm text-[#4B5563]">
                      Parking
                      {formData.parkingPlaces
                        ? ` - ${formData.parkingPlaces} place${Number(formData.parkingPlaces) > 1 ? "s" : ""}`
                        : ""}
                    </span>
                  )}
                  {formData.hasGarage && (
                    <span className="text-sm text-[#4B5563]">
                      Garage
                      {formData.garagePlaces
                        ? ` - ${formData.garagePlaces} place${Number(formData.garagePlaces) > 1 ? "s" : ""}`
                        : ""}
                    </span>
                  )}
                </div>
              </DetailSection>
            )}

            {/* Piscine & Wellness */}
            {activeWellness.length > 0 && (
              <DetailSection
                title="Piscine & Wellness"
                icon={<Waves className="h-4 w-4" />}
              >
                <div className="flex flex-wrap gap-1.5">
                  {activeWellness.map(([key]) => (
                    <span
                      key={key}
                      className="rounded-full bg-[#F3F4F6] px-2.5 py-1 text-xs font-medium text-[#4B5563]"
                    >
                      {PISCINE_LABELS[key] || key}
                    </span>
                  ))}
                </div>
              </DetailSection>
            )}

            {/* Rangements */}
            {activeRangements.length > 0 && (
              <DetailSection
                title="Rangements"
                icon={<Warehouse className="h-4 w-4" />}
              >
                <div className="flex flex-wrap gap-1.5">
                  {activeRangements.map(([key]) => (
                    <span
                      key={key}
                      className="rounded-full bg-[#F3F4F6] px-2.5 py-1 text-xs font-medium text-[#4B5563]"
                    >
                      {RANGEMENT_LABELS[key] || key}
                    </span>
                  ))}
                </div>
              </DetailSection>
            )}

            {/* Chauffage */}
            {activeChauffage.length > 0 && (
              <DetailSection
                title="Chauffage & Clim."
                icon={<Flame className="h-4 w-4" />}
              >
                <div className="flex flex-wrap gap-1.5">
                  {activeChauffage.map(([key]) => (
                    <span
                      key={key}
                      className="rounded-full bg-[#F3F4F6] px-2.5 py-1 text-xs font-medium text-[#4B5563]"
                    >
                      {CHAUFFAGE_LABELS[key] || key}
                    </span>
                  ))}
                </div>
              </DetailSection>
            )}

            {/* \u00c9quipements */}
            {formData.equipements.length > 0 && (
              <DetailSection title="\u00c9quipements" className="sm:col-span-2">
                <div className="flex flex-wrap gap-1.5">
                  {formData.equipements.map((eq) => (
                    <span
                      key={eq}
                      className="rounded-full bg-[#F3F4F6] px-2.5 py-1 text-xs font-medium text-[#4B5563]"
                    >
                      {eq}
                    </span>
                  ))}
                </div>
              </DetailSection>
            )}
          </div>

          {/* Contact */}
          {(formData.contactNom ||
            formData.contactEmail ||
            formData.contactTel) && (
            <div className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-4">
              <h3 className="mb-3 text-base font-semibold text-[#0B1520]">
                Contact
              </h3>
              <div className="flex flex-col gap-2">
                {formData.contactNom && (
                  <p className="text-sm font-medium text-[#0B1520]">
                    {formData.contactNom}
                  </p>
                )}
                {formData.contactEmail && (
                  <div className="flex items-center gap-2 text-sm text-[#6B7280]">
                    <Mail className="h-4 w-4" />
                    {formData.contactEmail}
                  </div>
                )}
                {formData.contactTel && !formData.masquerNumero && (
                  <div className="flex items-center gap-2 text-sm text-[#6B7280]">
                    <Phone className="h-4 w-4" />
                    {formData.contactTel}
                  </div>
                )}
                {formData.masquerNumero && (
                  <p className="text-xs text-[#9CA3AF]">
                    {"Num\u00e9ro masqu\u00e9 \u2014 contact par message uniquement"}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Close */}
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl bg-[#0B1520] px-8 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
            >
              Fermer la pr\u00e9visualisation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailSection({
  title,
  icon,
  className = "",
  children,
}: {
  title: string;
  icon?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-4 ${className}`}>
      <div className="mb-2 flex items-center gap-2">
        {icon && <span className="text-[#2adfb2]">{icon}</span>}
        <h4 className="text-sm font-semibold text-[#0B1520]">{title}</h4>
      </div>
      {children}
    </div>
  );
}

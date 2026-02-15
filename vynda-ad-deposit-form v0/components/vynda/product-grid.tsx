"use client";

import { useMemo, useState, useEffect } from "react";
import { Grid3X3, List, ChevronDown, Search } from "lucide-react";
import { PropertyCard } from "./marketplace-card";
import { MarketplaceCardSkeleton } from "./marketplace-card-skeleton";
import { Pagination } from "./pagination";
import { useFilterStore } from "@/lib/filter-store";
import { mockProperties } from "@/lib/mock-data";
import type { Property } from "@/lib/types";
import { cn } from "@/lib/utils";

type SortOption = "recent" | "price-asc" | "price-desc" | "surface-desc";

const SORT_LABELS: Record<SortOption, string> = {
  recent: "Plus r\u00e9cent",
  "price-asc": "Prix croissant",
  "price-desc": "Prix d\u00e9croissant",
  "surface-desc": "Surface d\u00e9croissante",
};

const ITEMS_PER_PAGE = 9;

function getPrice(p: Property): number {
  return p.transaction === "vente" ? p.prix : (p.loyer ?? 0);
}

export function ProductGrid() {
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState<SortOption>("recent");
  const [sortOpen, setSortOpen] = useState(false);
  const { filters, setResultCount, currentPage, setCurrentPage } = useFilterStore();

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 400);
    return () => clearTimeout(timer);
  }, [filters]);

  const filteredProperties = useMemo(() => {
    return mockProperties.filter((p) => {
      const f = filters;
      // Transaction
      if (p.transaction !== f.transaction) return false;
      // Type de bien
      if (f.type_bien.length > 0 && !f.type_bien.includes(p.type_bien)) return false;
      // Sub-types
      if (f.type_appartement.length > 0 && p.type_appartement && !f.type_appartement.includes(p.type_appartement)) return false;
      if (f.type_maison.length > 0 && p.type_maison && !f.type_maison.includes(p.type_maison)) return false;
      // Ville
      if (f.ville && p.parish !== f.ville) return false;
      // Budget
      if (f.transaction === "vente") {
        if (f.budgetMin !== null && p.prix < f.budgetMin) return false;
        if (f.budgetMax !== null && p.prix > f.budgetMax) return false;
      } else {
        const loyer = p.loyer ?? 0;
        if (f.loyerMin !== null && loyer < f.loyerMin) return false;
        if (f.loyerMax !== null && loyer > f.loyerMax) return false;
      }
      // Chambres
      if (f.nb_chambres.length > 0) {
        const has6plus = f.nb_chambres.includes(6);
        const others = f.nb_chambres.filter((n) => n !== 6);
        const match = others.includes(p.nb_chambres) || (has6plus && p.nb_chambres >= 6);
        if (!match) return false;
      }
      // Surface
      if (f.surfaceMin !== null && p.surface_habitable < f.surfaceMin) return false;
      if (f.surfaceMax !== null && p.surface_habitable > f.surfaceMax) return false;
      // Etat
      if (f.etat_bien.length > 0 && !f.etat_bien.includes(p.etat_bien)) return false;
      // SDB
      if (f.nb_salles_eau.length > 0) {
        const has5plus = f.nb_salles_eau.includes(5);
        const others = f.nb_salles_eau.filter((n) => n !== 5);
        const match = others.includes(p.nb_salles_eau) || (has5plus && p.nb_salles_eau >= 5);
        if (!match) return false;
      }
      // Terrasse
      if (f.terrasse && !p.terrasse) return false;
      if (f.surfaceTerrasseMin !== null && (p.surfaceTerrasse ?? 0) < f.surfaceTerrasseMin) return false;
      // Jardin
      if (f.jardin && !p.jardin) return false;
      if (f.surfaceJardinMin !== null && (p.surfaceJardin ?? 0) < f.surfaceJardinMin) return false;
      // Balcon
      if (f.balcon && !p.balcon) return false;
      // Piscine
      if (f.piscine && !p.piscine) return false;
      if (f.typePiscine && p.typePiscine !== f.typePiscine) return false;
      if (f.piscineChauffe && !p.piscineChauffe) return false;
      // Parking
      if (f.parking && !p.parking) return false;
      if (f.nbPlacesParking !== null) {
        const places = p.nbPlacesParking ?? 0;
        if (f.nbPlacesParking === 3 ? places < 3 : places < f.nbPlacesParking) return false;
      }
      // Cave
      if (f.cave && !p.cave) return false;
      if (f.surfaceCaveMin !== null && (p.surfaceCave ?? 0) < f.surfaceCaveMin) return false;
      // Meublé
      if (f.meuble && !p.meuble) return false;
      if (f.niveauMeuble && p.niveauMeuble !== f.niveauMeuble) return false;
      // Étage
      if (f.etage.length > 0 && p.etage !== undefined) {
        const has5plus = f.etage.includes(5);
        const others = f.etage.filter((n) => n !== 5);
        const match = others.includes(p.etage) || (has5plus && p.etage >= 5);
        if (!match) return false;
      }
      // Ascenseur
      if (f.ascenseur && !p.ascenseur) return false;
      // Exposition
      if (f.exposition.length > 0 && !f.exposition.some((e) => p.exposition.includes(e))) return false;
      // DPE
      if (f.dpe.length > 0 && p.dpe && !f.dpe.includes(p.dpe)) return false;
      // Type annonceur
      if (f.type_annonceur.length > 0 && !f.type_annonceur.includes(p.type_annonceur)) return false;
      // Date publication
      if (f.date_publication) {
        const now = Date.now();
        const pub = new Date(p.date_publication).getTime();
        const thresholds: Record<string, number> = { "24h": 24 * 3600000, "3j": 72 * 3600000, "semaine": 7 * 24 * 3600000, "mois": 30 * 24 * 3600000 };
        if (now - pub > (thresholds[f.date_publication] ?? Infinity)) return false;
      }
      return true;
    });
  }, [filters]);

  useEffect(() => {
    setResultCount(filteredProperties.length);
  }, [filteredProperties.length, setResultCount]);

  const sortedProperties = useMemo(() => {
    const sorted = [...filteredProperties];
    // Boosted always first
    sorted.sort((a, b) => {
      if (a.isBoosted !== b.isBoosted) return a.isBoosted ? -1 : 1;
      switch (sortBy) {
        case "price-asc": return getPrice(a) - getPrice(b);
        case "price-desc": return getPrice(b) - getPrice(a);
        case "surface-desc": return b.surface_habitable - a.surface_habitable;
        case "recent":
        default: return new Date(b.date_publication).getTime() - new Date(a.date_publication).getTime();
      }
    });
    return sorted;
  }, [filteredProperties, sortBy]);

  const totalPages = Math.ceil(sortedProperties.length / ITEMS_PER_PAGE);
  const paginatedProperties = sortedProperties.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  return (
    <div className="flex-1">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-base font-bold text-[#2adfb2]">
          {isLoading ? <span className="inline-block h-5 w-36 animate-pulse rounded bg-[#F3F4F6]" /> : `${filteredProperties.length} bien${filteredProperties.length !== 1 ? "s" : ""} trouv\u00e9${filteredProperties.length !== 1 ? "s" : ""}`}
        </span>
        <div className="flex items-center gap-3">
          {/* Sort */}
          <div className="relative">
            <button type="button" className="flex items-center gap-2 rounded-lg border-2 border-[#E5E7EB] bg-white px-3 py-2 text-sm transition-colors duration-200 hover:border-[#2adfb2]" onClick={() => setSortOpen(!sortOpen)}>
              <span className="text-[#6B7280]">Trier:</span>
              <span className="font-medium text-[#0B1520]">{SORT_LABELS[sortBy]}</span>
              <ChevronDown className={cn("h-4 w-4 transition-transform", sortOpen && "rotate-180")} />
            </button>
            {sortOpen && (
              <div className="absolute right-0 top-full z-20 mt-1 w-52 overflow-hidden rounded-xl border-2 border-[#E5E7EB] bg-white shadow-lg">
                {(Object.keys(SORT_LABELS) as SortOption[]).map((key) => (
                  <button key={key} type="button" className={cn("block w-full px-4 py-2.5 text-left text-sm transition-colors duration-200 hover:bg-[#2adfb2]/10 hover:text-[#2adfb2]", sortBy === key && "bg-[#2adfb2]/10 font-medium text-[#2adfb2]")} onClick={() => { setSortBy(key); setSortOpen(false); }}>{SORT_LABELS[key]}</button>
                ))}
              </div>
            )}
          </div>
          {/* View */}
          <div className="hidden items-center overflow-hidden rounded-lg border-2 border-[#E5E7EB] sm:flex">
            <button type="button" className={cn("flex h-9 w-9 items-center justify-center transition-colors duration-200", viewMode === "grid" ? "bg-[#2adfb2] text-white" : "bg-white text-[#6B7280] hover:text-[#0B1520]")} onClick={() => setViewMode("grid")} aria-label="Vue grille"><Grid3X3 className="h-4 w-4" /></button>
            <button type="button" className={cn("flex h-9 w-9 items-center justify-center transition-colors duration-200", viewMode === "list" ? "bg-[#2adfb2] text-white" : "bg-white text-[#6B7280] hover:text-[#0B1520]")} onClick={() => setViewMode("list")} aria-label="Vue liste"><List className="h-4 w-4" /></button>
          </div>
        </div>
      </div>

      {/* Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">{Array.from({ length: 6 }).map((_, i) => <MarketplaceCardSkeleton key={i} />)}</div>
      ) : paginatedProperties.length > 0 ? (
        <>
          <div className={cn("grid gap-6", viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-3" : "grid-cols-1")}>
            {paginatedProperties.map((p) => <PropertyCard key={p.id} property={p} />)}
          </div>
          {totalPages > 1 && <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />}
        </>
      ) : (
        <div className="py-20 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#F3F4F6]"><Search className="h-8 w-8 text-[#6B7280]" /></div>
          <h3 className="mb-2 text-lg font-semibold text-[#0B1520]">Aucun bien trouv{"\u00e9"}</h3>
          <p className="mx-auto max-w-sm text-sm text-[#6B7280]">{"Aucun bien ne correspond \u00e0 vos crit\u00e8res. Essayez de modifier vos filtres."}</p>
          <button type="button" className="mt-4 rounded-xl border-2 border-[#2adfb2] px-6 py-2.5 text-sm font-medium text-[#2adfb2] transition-colors duration-200 hover:bg-[#2adfb2] hover:text-white" onClick={() => useFilterStore.getState().clearFilters()}>Effacer filtres</button>
        </div>
      )}
    </div>
  );
}

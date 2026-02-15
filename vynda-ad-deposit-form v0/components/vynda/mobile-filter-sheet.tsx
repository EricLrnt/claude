"use client";

import React, { useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import {
  Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger, DrawerFooter, DrawerClose,
} from "@/components/ui/drawer";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { useFilterStore } from "@/lib/filter-store";
import {
  TYPES_BIEN, TYPES_APPARTEMENT, TYPES_MAISON, ETATS_BIEN, PAROISSES,
  EXPOSITIONS, CLASSES_DPE, DPE_COLORS, DATES_PUBLICATION, TYPES_ANNONCEUR,
} from "@/lib/types";
import { cn } from "@/lib/utils";

function MCheck({ label, checked, onChange }: { label: string; checked: boolean; onChange: (c: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 py-1.5 text-sm">
      <div className={cn("flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded border-2 transition-all duration-200", checked ? "border-[#2adfb2] bg-[#2adfb2]" : "border-[#E5E7EB]")} onClick={() => onChange(!checked)} onKeyDown={(e) => e.key === "Enter" && onChange(!checked)} role="checkbox" aria-checked={checked} tabIndex={0}>
        {checked && <svg className="h-3 w-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>}
      </div>
      <span className={cn("flex-1", checked ? "font-medium text-[#0B1520]" : "text-[#6B7280]")}>{label}</span>
    </label>
  );
}

function MRadio({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 py-1.5 text-sm">
      <div className={cn("flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border-2 transition-all duration-200", checked ? "border-[#2adfb2]" : "border-[#E5E7EB]")} onClick={onChange} onKeyDown={(e) => e.key === "Enter" && onChange()} role="radio" aria-checked={checked} tabIndex={0}>
        {checked && <div className="h-2.5 w-2.5 rounded-full bg-[#2adfb2]" />}
      </div>
      <span className={cn(checked ? "font-medium text-[#0B1520]" : "text-[#6B7280]")}>{label}</span>
    </label>
  );
}

function Title({ children }: { children: React.ReactNode }) {
  return <h3 className="mb-3 text-sm font-semibold text-[#0B1520]">{children}</h3>;
}

function SubSection({ children }: { children: React.ReactNode }) {
  return <div className="ml-6 mt-2 space-y-2 border-l-2 border-[#2adfb2]/20 pl-4">{children}</div>;
}

function MPill({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className={cn("rounded-full border-2 px-4 py-2 text-sm font-medium transition-all duration-200", active ? "border-[#2adfb2] bg-[#2adfb2] text-white" : "border-[#E5E7EB] text-[#6B7280]")}>
      {label}
    </button>
  );
}

export function MobileFilterSheet() {
  const [open, setOpen] = useState(false);
  const { filters: f, setFilter, setTransaction, clearFilters, resultCount, getActiveCount } = useFilterStore();
  const activeCount = getActiveCount();

  const toggleArr = (key: "type_bien" | "type_appartement" | "type_maison" | "etat_bien" | "exposition" | "dpe" | "type_annonceur", value: string) => {
    const current = f[key] as string[];
    if (current.includes(value)) setFilter(key, current.filter((v) => v !== value) as never);
    else setFilter(key, [...current, value] as never);
  };

  const toggleNum = (key: "nb_chambres" | "nb_salles_eau" | "etage", value: number) => {
    const current = f[key] as number[];
    if (current.includes(value)) setFilter(key, current.filter((v) => v !== value) as never);
    else setFilter(key, [...current, value] as never);
  };

  const isVente = f.transaction === "vente";
  const isLocation = f.transaction === "location" || f.transaction === "colocation";
  const isAppart = f.type_bien.includes("appartement");
  const isMaison = f.type_bien.includes("maison");

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>
        <button type="button" className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#2adfb2] px-5 py-3 text-sm font-semibold text-white shadow-lg transition-transform duration-200 hover:scale-105 lg:hidden">
          <SlidersHorizontal className="h-4 w-4" />
          Filtres
          {activeCount > 0 && <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#0B1520] px-1.5 text-xs font-bold text-white">{activeCount}</span>}
        </button>
      </DrawerTrigger>
      <DrawerContent className="max-h-[85vh]">
        <DrawerHeader className="border-b border-[#E5E7EB]">
          <div className="flex items-center justify-between">
            <DrawerTitle className="text-lg font-semibold text-[#0B1520]">Filtres</DrawerTitle>
            <DrawerClose asChild>
              <button type="button" className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#F3F4F6]"><X className="h-4 w-4" /></button>
            </DrawerClose>
          </div>
        </DrawerHeader>

        <div className="space-y-6 overflow-y-auto px-4 py-6">
          {/* Transaction */}
          <div>
            <Title>Transaction</Title>
            <div className="flex flex-wrap gap-2">
              {(["vente", "location", "colocation"] as const).map((t) => (
                <MPill key={t} label={t === "vente" ? "Achat" : t === "location" ? "Location" : "Colocation"} active={f.transaction === t} onClick={() => setTransaction(t)} />
              ))}
            </div>
          </div>

          {/* Type de bien */}
          <div>
            <Title>Type de bien</Title>
            {TYPES_BIEN.map((t) => <MCheck key={t.value} label={t.label} checked={f.type_bien.includes(t.value)} onChange={() => toggleArr("type_bien", t.value)} />)}
            {isAppart && (
              <SubSection>
                <span className="text-xs font-medium text-[#6B7280]">{"Type d'appartement"}</span>
                {TYPES_APPARTEMENT.map((t) => <MCheck key={t.value} label={t.label} checked={f.type_appartement.includes(t.value)} onChange={() => toggleArr("type_appartement", t.value)} />)}
              </SubSection>
            )}
            {isMaison && (
              <SubSection>
                <span className="text-xs font-medium text-[#6B7280]">Type de maison</span>
                {TYPES_MAISON.map((t) => <MCheck key={t.value} label={t.label} checked={f.type_maison.includes(t.value)} onChange={() => toggleArr("type_maison", t.value)} />)}
              </SubSection>
            )}
          </div>

          {/* Prix */}
          <div>
            <Title>{isVente ? "Budget" : "Loyer"}</Title>
            <div className="flex items-center gap-2">
              <Input type="number" placeholder="Min" value={(isVente ? f.budgetMin : f.loyerMin) ?? ""} onChange={(e) => setFilter(isVente ? "budgetMin" : "loyerMin", e.target.value ? Number(e.target.value) : null)} className="text-sm" />
              <span className="text-[#6B7280]">-</span>
              <Input type="number" placeholder="Max" value={(isVente ? f.budgetMax : f.loyerMax) ?? ""} onChange={(e) => setFilter(isVente ? "budgetMax" : "loyerMax", e.target.value ? Number(e.target.value) : null)} className="text-sm" />
            </div>
            {isVente ? (
              <Slider min={0} max={2000000} step={10000} value={[f.budgetMin ?? 0, f.budgetMax ?? 2000000]} onValueChange={([min, max]) => { setFilter("budgetMin", min === 0 ? null : min); setFilter("budgetMax", max === 2000000 ? null : max); }} className="mt-3 [&_[data-slot=range]]:bg-[#2adfb2] [&_[data-slot=thumb]]:border-[#2adfb2] [&_[data-slot=thumb]]:bg-white" />
            ) : (
              <Slider min={0} max={10000} step={50} value={[f.loyerMin ?? 0, f.loyerMax ?? 10000]} onValueChange={([min, max]) => { setFilter("loyerMin", min === 0 ? null : min); setFilter("loyerMax", max === 10000 ? null : max); }} className="mt-3 [&_[data-slot=range]]:bg-[#2adfb2] [&_[data-slot=thumb]]:border-[#2adfb2] [&_[data-slot=thumb]]:bg-white" />
            )}
          </div>

          {/* Localisation */}
          <div>
            <Title>Localisation</Title>
            {PAROISSES.map((p) => <MRadio key={p.value} label={p.label} checked={f.ville === p.value} onChange={() => setFilter("ville", f.ville === p.value ? "" : p.value)} />)}
            <div className="mt-3 flex flex-wrap gap-2">
              {[5, 10, 25, 50, 100].map((r) => (
                <MPill key={r} label={`${r}km`} active={f.rayon === r} onClick={() => setFilter("rayon", r)} />
              ))}
            </div>
          </div>

          {/* Chambres */}
          <div>
            <Title>Chambres</Title>
            <div className="flex flex-wrap gap-2">
              {[{ v: 0, l: "Studio" }, { v: 1, l: "1" }, { v: 2, l: "2" }, { v: 3, l: "3" }, { v: 4, l: "4" }, { v: 5, l: "5" }, { v: 6, l: "6+" }].map((c) => (
                <MPill key={c.v} label={c.l} active={f.nb_chambres.includes(c.v)} onClick={() => toggleNum("nb_chambres", c.v)} />
              ))}
            </div>
          </div>

          {/* Surface */}
          <div>
            <Title>Surface habitable</Title>
            <div className="flex items-center gap-2">
              <Input type="number" placeholder="Min m\u00b2" value={f.surfaceMin ?? ""} onChange={(e) => setFilter("surfaceMin", e.target.value ? Number(e.target.value) : null)} className="text-sm" />
              <span className="text-[#6B7280]">-</span>
              <Input type="number" placeholder="Max m\u00b2" value={f.surfaceMax ?? ""} onChange={(e) => setFilter("surfaceMax", e.target.value ? Number(e.target.value) : null)} className="text-sm" />
            </div>
          </div>

          {/* Etat */}
          <div>
            <Title>{"\u00c9tat du bien"}</Title>
            {ETATS_BIEN.map((e) => <MCheck key={e.value} label={e.label} checked={f.etat_bien.includes(e.value)} onChange={() => toggleArr("etat_bien", e.value)} />)}
          </div>

          {/* SDB */}
          <div>
            <Title>{"Salles d'eau"}</Title>
            <div className="flex flex-wrap gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <MPill key={n} label={n === 5 ? "5+" : String(n)} active={f.nb_salles_eau.includes(n)} onClick={() => toggleNum("nb_salles_eau", n)} />
              ))}
            </div>
          </div>

          {/* Extérieurs */}
          <div>
            <Title>{"\u00c9quipements ext\u00e9rieurs"}</Title>
            <MCheck label="Terrasse" checked={f.terrasse} onChange={(c) => setFilter("terrasse", c)} />
            {f.terrasse && (
              <SubSection>
                <span className="text-xs font-medium text-[#6B7280]">Surface terrasse</span>
                <Input type="number" placeholder="m\u00b2 min" value={f.surfaceTerrasseMin ?? ""} onChange={(e) => setFilter("surfaceTerrasseMin", e.target.value ? Number(e.target.value) : null)} className="text-sm" />
              </SubSection>
            )}
            <MCheck label="Jardin" checked={f.jardin} onChange={(c) => setFilter("jardin", c)} />
            {f.jardin && (
              <SubSection>
                <span className="text-xs font-medium text-[#6B7280]">Surface jardin</span>
                <Input type="number" placeholder="m\u00b2 min" value={f.surfaceJardinMin ?? ""} onChange={(e) => setFilter("surfaceJardinMin", e.target.value ? Number(e.target.value) : null)} className="text-sm" />
              </SubSection>
            )}
            <MCheck label="Balcon" checked={f.balcon} onChange={(c) => setFilter("balcon", c)} />
            <MCheck label="Piscine" checked={f.piscine} onChange={(c) => setFilter("piscine", c)} />
            {f.piscine && (
              <SubSection>
                <MRadio label={"Int\u00e9rieure"} checked={f.typePiscine === "interieure"} onChange={() => setFilter("typePiscine", f.typePiscine === "interieure" ? null : "interieure")} />
                <MRadio label={"Ext\u00e9rieure"} checked={f.typePiscine === "exterieure"} onChange={() => setFilter("typePiscine", f.typePiscine === "exterieure" ? null : "exterieure")} />
                <MCheck label={"Chauff\u00e9e"} checked={f.piscineChauffe} onChange={(c) => setFilter("piscineChauffe", c)} />
              </SubSection>
            )}
          </div>

          {/* Parking */}
          <div>
            <Title>Parking</Title>
            <MCheck label="Parking / Garage" checked={f.parking} onChange={(c) => setFilter("parking", c)} />
            {f.parking && (
              <SubSection>
                <div className="flex flex-wrap gap-2">
                  {[{ v: 1, l: "1 place" }, { v: 2, l: "2 places" }, { v: 3, l: "3+ places" }].map((p) => (
                    <MPill key={p.v} label={p.l} active={f.nbPlacesParking === p.v} onClick={() => setFilter("nbPlacesParking", f.nbPlacesParking === p.v ? null : p.v)} />
                  ))}
                </div>
              </SubSection>
            )}
          </div>

          {/* Rangements */}
          <div>
            <Title>Rangements</Title>
            <MCheck label="Cave / Cellier" checked={f.cave} onChange={(c) => setFilter("cave", c)} />
            {f.cave && (
              <SubSection>
                <Input type="number" placeholder="Surface m\u00b2" value={f.surfaceCaveMin ?? ""} onChange={(e) => setFilter("surfaceCaveMin", e.target.value ? Number(e.target.value) : null)} className="text-sm" />
              </SubSection>
            )}
          </div>

          {/* Ameublement (location only) */}
          {isLocation && (
            <div>
              <Title>Ameublement</Title>
              <MCheck label={"Meubl\u00e9"} checked={f.meuble} onChange={(c) => setFilter("meuble", c)} />
              {f.meuble && (
                <SubSection>
                  <MRadio label={"Partiellement meubl\u00e9"} checked={f.niveauMeuble === "partiel"} onChange={() => setFilter("niveauMeuble", f.niveauMeuble === "partiel" ? null : "partiel")} />
                  <MRadio label={"Enti\u00e8rement meubl\u00e9"} checked={f.niveauMeuble === "complet"} onChange={() => setFilter("niveauMeuble", f.niveauMeuble === "complet" ? null : "complet")} />
                </SubSection>
              )}
            </div>
          )}

          {/* Étage (appart only) */}
          {isAppart && (
            <div>
              <Title>{"\u00c9tage"}</Title>
              <div className="flex flex-wrap gap-2">
                {[{ v: 0, l: "RDC" }, { v: 1, l: "1" }, { v: 2, l: "2" }, { v: 3, l: "3" }, { v: 4, l: "4" }, { v: 5, l: "5+" }].map((e) => (
                  <MPill key={e.v} label={e.l} active={f.etage.includes(e.v)} onClick={() => toggleNum("etage", e.v)} />
                ))}
              </div>
              <MCheck label="Ascenseur" checked={f.ascenseur} onChange={(c) => setFilter("ascenseur", c)} />
            </div>
          )}

          {/* Exposition */}
          <div>
            <Title>Exposition</Title>
            {EXPOSITIONS.map((e) => <MCheck key={e.value} label={e.label} checked={f.exposition.includes(e.value)} onChange={() => toggleArr("exposition", e.value)} />)}
          </div>

          {/* DPE */}
          <div>
            <Title>{"Classe \u00e9nergie (DPE)"}</Title>
            <div className="flex flex-wrap gap-1.5">
              {CLASSES_DPE.map((c) => (
                <button key={c} type="button" onClick={() => toggleArr("dpe", c)} className={cn("flex h-9 w-9 items-center justify-center rounded-lg border-2 text-xs font-bold transition-all duration-200", f.dpe.includes(c) ? `${DPE_COLORS[c]} border-transparent text-white` : "border-[#E5E7EB] text-[#6B7280]")}>
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Date publication */}
          <div>
            <Title>Date de publication</Title>
            {DATES_PUBLICATION.map((d) => <MRadio key={d.value} label={d.label} checked={f.date_publication === d.value} onChange={() => setFilter("date_publication", f.date_publication === d.value ? null : d.value)} />)}
          </div>

          {/* Annonceur */}
          <div>
            <Title>{"Type d'annonceur"}</Title>
            {TYPES_ANNONCEUR.map((t) => <MCheck key={t.value} label={t.label} checked={f.type_annonceur.includes(t.value)} onChange={() => toggleArr("type_annonceur", t.value)} />)}
          </div>
        </div>

        <DrawerFooter className="flex-row gap-3 border-t border-[#E5E7EB]">
          <button type="button" className="flex-1 rounded-xl border-2 border-[#E5E7EB] py-3 text-sm font-medium text-[#0B1520] transition-colors duration-200 hover:bg-[#F3F4F6]" onClick={clearFilters}>Effacer</button>
          <button type="button" className="flex-1 rounded-xl bg-[#2adfb2] py-3 text-sm font-bold text-white transition-transform duration-200 hover:scale-[1.02]" onClick={() => setOpen(false)}>
            Voir {resultCount} bien{resultCount !== 1 ? "s" : ""}
          </button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

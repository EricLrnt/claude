"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useFilterStore } from "@/lib/filter-store";
import {
  TYPES_BIEN, TYPES_APPARTEMENT, TYPES_MAISON, ETATS_BIEN,
  EXPOSITIONS, CLASSES_DPE, DPE_COLORS, PAROISSES, DATES_PUBLICATION, TYPES_ANNONCEUR,
} from "@/lib/types";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

/* ─── Accordion Section ─── */
function Section({ title, children, badge, defaultOpen = false }: { title: string; children: React.ReactNode; badge?: number; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-[#E5E7EB]">
      <button type="button" className="flex w-full items-center justify-between py-4 text-left transition-colors duration-200 hover:text-[#2adfb2]" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span className="flex items-center gap-2 text-sm font-semibold text-[#0B1520]">
          {title}
          {badge !== undefined && badge > 0 && <span className="rounded-full bg-[#2adfb2]/15 px-1.5 py-0.5 text-[10px] font-bold text-[#2adfb2]">{badge}</span>}
        </span>
        <ChevronDown className={cn("h-4 w-4 text-[#6B7280] transition-transform duration-200", open && "rotate-180")} />
      </button>
      <div className={cn("grid transition-all duration-200", open ? "grid-rows-[1fr] pb-4" : "grid-rows-[0fr]")}>
        <div className="overflow-hidden">{children}</div>
      </div>
    </div>
  );
}

/* ─── Checkbox (18x18, border-2) ─── */
function Check({ label, checked, onChange }: { label: string; checked: boolean; onChange: (c: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 py-1.5 text-sm transition-colors duration-200 hover:text-[#0B1520]">
      <div
        className={cn("flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded border-2 transition-all duration-200", checked ? "border-[#2adfb2] bg-[#2adfb2]" : "border-[#E5E7EB] bg-white hover:border-[#2adfb2]/50")}
        onClick={() => onChange(!checked)} onKeyDown={(e) => e.key === "Enter" && onChange(!checked)} role="checkbox" aria-checked={checked} tabIndex={0}
      >
        {checked && <svg className="h-3 w-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>}
      </div>
      <span className={cn("flex-1 text-sm", checked ? "font-medium text-[#0B1520]" : "text-[#6B7280]")}>{label}</span>
    </label>
  );
}

/* ─── Radio (18x18, border-2) ─── */
function Radio({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 py-1.5 text-sm transition-colors duration-200 hover:text-[#0B1520]">
      <div
        className={cn("flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border-2 transition-all duration-200", checked ? "border-[#2adfb2]" : "border-[#E5E7EB] hover:border-[#2adfb2]/50")}
        onClick={onChange} onKeyDown={(e) => e.key === "Enter" && onChange()} role="radio" aria-checked={checked} tabIndex={0}
      >
        {checked && <div className="h-2.5 w-2.5 rounded-full bg-[#2adfb2]" />}
      </div>
      <span className={cn("text-sm", checked ? "font-medium text-[#0B1520]" : "text-[#6B7280]")}>{label}</span>
    </label>
  );
}

/* ─── Pill (border-2, px-4 py-2, text-sm) ─── */
function Pill({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className={cn("rounded-full border-2 px-4 py-2 text-sm font-medium transition-all duration-200", active ? "border-[#2adfb2] bg-[#2adfb2] text-white" : "border-[#E5E7EB] text-[#6B7280] hover:border-[#2adfb2]")}>
      {label}
    </button>
  );
}

/* ─── Sub-section wrapper (border-l turquoise) ─── */
function SubSection({ children }: { children: React.ReactNode }) {
  return <div className="ml-6 mt-2 space-y-3 border-l-2 border-[#2adfb2]/20 pl-4">{children}</div>;
}

/* ═══════════════════════ MAIN SIDEBAR ═══════════════════════ */

export function FilterSidebar() {
  const { filters: f, setFilter, setTransaction, clearFilters, getActiveCount } = useFilterStore();

  const toggleArr = <K extends "type_bien" | "type_appartement" | "type_maison" | "etat_bien" | "exposition" | "dpe" | "type_annonceur">(key: K, value: string) => {
    const current = f[key] as string[];
    if (current.includes(value)) setFilter(key, current.filter((v) => v !== value) as never);
    else setFilter(key, [...current, value] as never);
  };

  const toggleNum = (key: "nb_chambres" | "nb_salles_eau" | "etage", value: number) => {
    const current = f[key] as number[];
    if (current.includes(value)) setFilter(key, current.filter((v) => v !== value) as never);
    else setFilter(key, [...current, value] as never);
  };

  const isAppart = f.type_bien.includes("appartement");
  const isMaison = f.type_bien.includes("maison");
  const isLocation = f.transaction === "location" || f.transaction === "colocation";
  const isVente = f.transaction === "vente";

  return (
    <aside className="hidden w-[280px] shrink-0 lg:block">
      <div className="sticky top-20 max-h-[calc(100vh-100px)] overflow-y-auto rounded-2xl bg-white p-5 shadow-sm">

        {/* ── S1: TRANSACTION ── */}
        <div className="pb-4">
          <div className="flex flex-wrap gap-2">
            {(["vente", "location", "colocation"] as const).map((t) => (
              <Pill key={t} label={t === "vente" ? "Achat" : t === "location" ? "Location" : "Colocation"} active={f.transaction === t} onClick={() => setTransaction(t)} />
            ))}
          </div>
        </div>

        {/* ── S2: TYPE DE BIEN ── */}
        <Section title="Type de bien" badge={f.type_bien.length} defaultOpen>
          <div className="space-y-1">
            {TYPES_BIEN.map((t) => (
              <Check key={t.value} label={t.label} checked={f.type_bien.includes(t.value)} onChange={() => toggleArr("type_bien", t.value)} />
            ))}
          </div>
          {isAppart && (
            <SubSection>
              <span className="text-xs font-medium text-[#6B7280]">{"Type d'appartement"}</span>
              {TYPES_APPARTEMENT.map((t) => (
                <Check key={t.value} label={t.label} checked={f.type_appartement.includes(t.value)} onChange={() => toggleArr("type_appartement", t.value)} />
              ))}
            </SubSection>
          )}
          {isMaison && (
            <SubSection>
              <span className="text-xs font-medium text-[#6B7280]">Type de maison</span>
              {TYPES_MAISON.map((t) => (
                <Check key={t.value} label={t.label} checked={f.type_maison.includes(t.value)} onChange={() => toggleArr("type_maison", t.value)} />
              ))}
            </SubSection>
          )}
        </Section>

        {/* ── S3: BUDGET / LOYER ── */}
        <Section title={isVente ? "Budget" : "Loyer"} defaultOpen>
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Input type="number" placeholder="Min" value={(isVente ? f.budgetMin : f.loyerMin) ?? ""} onChange={(e) => setFilter(isVente ? "budgetMin" : "loyerMin", e.target.value ? Number(e.target.value) : null)} className="text-sm" />
              <span className="text-[#6B7280]">-</span>
              <Input type="number" placeholder="Max" value={(isVente ? f.budgetMax : f.loyerMax) ?? ""} onChange={(e) => setFilter(isVente ? "budgetMax" : "loyerMax", e.target.value ? Number(e.target.value) : null)} className="text-sm" />
            </div>
            {isVente ? (
              <>
                <Slider min={0} max={2000000} step={10000} value={[f.budgetMin ?? 0, f.budgetMax ?? 2000000]} onValueChange={([min, max]) => { setFilter("budgetMin", min === 0 ? null : min); setFilter("budgetMax", max === 2000000 ? null : max); }} className="[&_[data-slot=range]]:bg-[#2adfb2] [&_[data-slot=thumb]]:border-[#2adfb2] [&_[data-slot=thumb]]:bg-white" />
                <div className="flex justify-between text-xs text-[#6B7280]"><span>0</span><span>2 000 000</span></div>
                <div className="flex flex-wrap gap-1.5">
                  {[{ l: "<300k", v: [0, 300000] as const }, { l: "300-500k", v: [300000, 500000] as const }, { l: "500k-1M", v: [500000, 1000000] as const }, { l: ">1M", v: [1000000, 2000000] as const }].map((p) => (
                    <button key={p.l} type="button" onClick={() => { setFilter("budgetMin", p.v[0]); setFilter("budgetMax", p.v[1]); }} className="rounded-full border-2 border-[#E5E7EB] px-3 py-1 text-xs font-medium text-[#6B7280] transition-colors duration-200 hover:border-[#2adfb2] hover:text-[#2adfb2]">{p.l}</button>
                  ))}
                </div>
              </>
            ) : (
              <>
                <Slider min={0} max={10000} step={50} value={[f.loyerMin ?? 0, f.loyerMax ?? 10000]} onValueChange={([min, max]) => { setFilter("loyerMin", min === 0 ? null : min); setFilter("loyerMax", max === 10000 ? null : max); }} className="[&_[data-slot=range]]:bg-[#2adfb2] [&_[data-slot=thumb]]:border-[#2adfb2] [&_[data-slot=thumb]]:bg-white" />
                <div className="flex justify-between text-xs text-[#6B7280]"><span>0</span><span>{"10 000 \u20ac/mois"}</span></div>
              </>
            )}
          </div>
        </Section>

        {/* ── S4: LOCALISATION ── */}
        <Section title="Localisation">
          <div className="space-y-3">
            <div className="space-y-1">
              {PAROISSES.map((p) => (
                <Radio key={p.value} label={p.label} checked={f.ville === p.value} onChange={() => setFilter("ville", f.ville === p.value ? "" : p.value)} />
              ))}
            </div>
            <div>
              <span className="mb-2 block text-xs text-[#6B7280]">Rayon : {f.rayon} km</span>
              <div className="flex flex-wrap gap-2">
                {[5, 10, 25, 50, 100].map((r) => (
                  <Pill key={r} label={`${r}km`} active={f.rayon === r} onClick={() => setFilter("rayon", r)} />
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* ── S5: CHAMBRES ── */}
        <Section title="Chambres" badge={f.nb_chambres.length}>
          <div className="flex flex-wrap gap-2">
            {[{ v: 0, l: "Studio" }, { v: 1, l: "1" }, { v: 2, l: "2" }, { v: 3, l: "3" }, { v: 4, l: "4" }, { v: 5, l: "5" }, { v: 6, l: "6+" }].map((c) => (
              <Pill key={c.v} label={c.l} active={f.nb_chambres.includes(c.v)} onClick={() => toggleNum("nb_chambres", c.v)} />
            ))}
          </div>
        </Section>

        {/* ── S6: SURFACE ── */}
        <Section title="Surface habitable">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Input type="number" placeholder="Min m\u00b2" value={f.surfaceMin ?? ""} onChange={(e) => setFilter("surfaceMin", e.target.value ? Number(e.target.value) : null)} className="text-sm" />
              <span className="text-[#6B7280]">-</span>
              <Input type="number" placeholder="Max m\u00b2" value={f.surfaceMax ?? ""} onChange={(e) => setFilter("surfaceMax", e.target.value ? Number(e.target.value) : null)} className="text-sm" />
            </div>
            <Slider min={0} max={1000} step={10} value={[f.surfaceMin ?? 0, f.surfaceMax ?? 1000]} onValueChange={([min, max]) => { setFilter("surfaceMin", min === 0 ? null : min); setFilter("surfaceMax", max === 1000 ? null : max); }} className="[&_[data-slot=range]]:bg-[#2adfb2] [&_[data-slot=thumb]]:border-[#2adfb2] [&_[data-slot=thumb]]:bg-white" />
            <div className="flex justify-between text-xs text-[#6B7280]"><span>{"0 m\u00b2"}</span><span>{"1 000 m\u00b2"}</span></div>
          </div>
        </Section>

        {/* ── S7: ÉTAT DU BIEN ── */}
        <Section title={"\u00c9tat du bien"} badge={f.etat_bien.length}>
          <div className="space-y-1">
            {ETATS_BIEN.map((e) => (
              <Check key={e.value} label={e.label} checked={f.etat_bien.includes(e.value)} onChange={() => toggleArr("etat_bien", e.value)} />
            ))}
          </div>
        </Section>

        {/* ── S8: SALLES D'EAU ── */}
        <Section title={"Salles d'eau"}>
          <div className="flex flex-wrap gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <Pill key={n} label={n === 5 ? "5+" : String(n)} active={f.nb_salles_eau.includes(n)} onClick={() => toggleNum("nb_salles_eau", n)} />
            ))}
          </div>
        </Section>

        {/* ── S9: ÉQUIPEMENTS EXTÉRIEURS ── */}
        <Section title={"\u00c9quipements ext\u00e9rieurs"}>
          <div className="space-y-1">
            <Check label="Terrasse" checked={f.terrasse} onChange={(c) => setFilter("terrasse", c)} />
            {f.terrasse && (
              <SubSection>
                <span className="text-xs font-medium text-[#6B7280]">Surface terrasse</span>
                <div className="flex items-center gap-2">
                  <Input type="number" placeholder="m\u00b2" value={f.surfaceTerrasseMin ?? ""} onChange={(e) => setFilter("surfaceTerrasseMin", e.target.value ? Number(e.target.value) : null)} className="text-sm" />
                </div>
                <Slider min={0} max={200} step={5} value={[f.surfaceTerrasseMin ?? 0]} onValueChange={([v]) => setFilter("surfaceTerrasseMin", v === 0 ? null : v)} className="[&_[data-slot=range]]:bg-[#2adfb2] [&_[data-slot=thumb]]:border-[#2adfb2] [&_[data-slot=thumb]]:bg-white" />
                <div className="flex justify-between text-xs text-[#6B7280]"><span>{"0 m\u00b2"}</span><span>{"200 m\u00b2"}</span></div>
              </SubSection>
            )}

            <Check label="Jardin" checked={f.jardin} onChange={(c) => setFilter("jardin", c)} />
            {f.jardin && (
              <SubSection>
                <span className="text-xs font-medium text-[#6B7280]">Surface jardin</span>
                <div className="flex items-center gap-2">
                  <Input type="number" placeholder="m\u00b2" value={f.surfaceJardinMin ?? ""} onChange={(e) => setFilter("surfaceJardinMin", e.target.value ? Number(e.target.value) : null)} className="text-sm" />
                </div>
                <Slider min={0} max={2000} step={50} value={[f.surfaceJardinMin ?? 0]} onValueChange={([v]) => setFilter("surfaceJardinMin", v === 0 ? null : v)} className="[&_[data-slot=range]]:bg-[#2adfb2] [&_[data-slot=thumb]]:border-[#2adfb2] [&_[data-slot=thumb]]:bg-white" />
                <div className="flex justify-between text-xs text-[#6B7280]"><span>{"0 m\u00b2"}</span><span>{"2 000 m\u00b2"}</span></div>
              </SubSection>
            )}

            <Check label="Balcon" checked={f.balcon} onChange={(c) => setFilter("balcon", c)} />

            <Check label="Piscine" checked={f.piscine} onChange={(c) => setFilter("piscine", c)} />
            {f.piscine && (
              <SubSection>
                <span className="text-xs font-medium text-[#6B7280]">Type piscine</span>
                <Radio label={"Int\u00e9rieure"} checked={f.typePiscine === "interieure"} onChange={() => setFilter("typePiscine", f.typePiscine === "interieure" ? null : "interieure")} />
                <Radio label={"Ext\u00e9rieure"} checked={f.typePiscine === "exterieure"} onChange={() => setFilter("typePiscine", f.typePiscine === "exterieure" ? null : "exterieure")} />
                <Check label={"Chauff\u00e9e"} checked={f.piscineChauffe} onChange={(c) => setFilter("piscineChauffe", c)} />
              </SubSection>
            )}
          </div>
        </Section>

        {/* ── S10: PARKING ── */}
        <Section title="Parking">
          <div className="space-y-1">
            <Check label="Parking / Garage" checked={f.parking} onChange={(c) => setFilter("parking", c)} />
            {f.parking && (
              <SubSection>
                <span className="text-xs font-medium text-[#6B7280]">Nombre de places</span>
                <div className="flex flex-wrap gap-2">
                  {[{ v: 1, l: "1 place" }, { v: 2, l: "2 places" }, { v: 3, l: "3+ places" }].map((p) => (
                    <Pill key={p.v} label={p.l} active={f.nbPlacesParking === p.v} onClick={() => setFilter("nbPlacesParking", f.nbPlacesParking === p.v ? null : p.v)} />
                  ))}
                </div>
              </SubSection>
            )}
          </div>
        </Section>

        {/* ── S11: RANGEMENTS ── */}
        <Section title="Rangements">
          <div className="space-y-1">
            <Check label="Cave / Cellier" checked={f.cave} onChange={(c) => setFilter("cave", c)} />
            {f.cave && (
              <SubSection>
                <span className="text-xs font-medium text-[#6B7280]">Surface</span>
                <Input type="number" placeholder="m\u00b2" value={f.surfaceCaveMin ?? ""} onChange={(e) => setFilter("surfaceCaveMin", e.target.value ? Number(e.target.value) : null)} className="text-sm" />
              </SubSection>
            )}
          </div>
        </Section>

        {/* ── S12: AMEUBLEMENT (LOCATION ONLY) ── */}
        {isLocation && (
          <Section title="Ameublement">
            <div className="space-y-1">
              <Check label={"Meubl\u00e9"} checked={f.meuble} onChange={(c) => setFilter("meuble", c)} />
              {f.meuble && (
                <SubSection>
                  <span className="text-xs font-medium text-[#6B7280]">{"Niveau d'ameublement"}</span>
                  <Radio label={"Partiellement meubl\u00e9"} checked={f.niveauMeuble === "partiel"} onChange={() => setFilter("niveauMeuble", f.niveauMeuble === "partiel" ? null : "partiel")} />
                  <Radio label={"Enti\u00e8rement meubl\u00e9"} checked={f.niveauMeuble === "complet"} onChange={() => setFilter("niveauMeuble", f.niveauMeuble === "complet" ? null : "complet")} />
                </SubSection>
              )}
            </div>
          </Section>
        )}

        {/* ── S13: ÉTAGE (APPART ONLY) ── */}
        {isAppart && (
          <Section title={"\u00c9tage"}>
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {[{ v: 0, l: "RDC" }, { v: 1, l: "1" }, { v: 2, l: "2" }, { v: 3, l: "3" }, { v: 4, l: "4" }, { v: 5, l: "5+" }].map((e) => (
                  <Pill key={e.v} label={e.l} active={f.etage.includes(e.v)} onClick={() => toggleNum("etage", e.v)} />
                ))}
              </div>
              <Check label="Ascenseur" checked={f.ascenseur} onChange={(c) => setFilter("ascenseur", c)} />
            </div>
          </Section>
        )}

        {/* ── S14: EXPOSITION ── */}
        <Section title="Exposition" badge={f.exposition.length}>
          <div className="space-y-1">
            {EXPOSITIONS.map((e) => (
              <Check key={e.value} label={e.label} checked={f.exposition.includes(e.value)} onChange={() => toggleArr("exposition", e.value)} />
            ))}
          </div>
        </Section>

        {/* ── S15: DPE ── */}
        <Section title={"Classe \u00e9nergie (DPE)"} badge={f.dpe.length}>
          <div className="flex flex-wrap gap-1.5">
            {CLASSES_DPE.map((c) => (
              <button key={c} type="button" onClick={() => toggleArr("dpe", c)} className={cn("flex h-9 w-9 items-center justify-center rounded-lg border-2 text-xs font-bold transition-all duration-200", f.dpe.includes(c) ? `${DPE_COLORS[c]} border-transparent text-white` : "border-[#E5E7EB] text-[#6B7280] hover:border-[#2adfb2]")}>
                {c}
              </button>
            ))}
          </div>
        </Section>

        {/* ── S16: DATE DE PUBLICATION ── */}
        <Section title="Date de publication">
          <div className="space-y-1">
            {DATES_PUBLICATION.map((d) => (
              <Radio key={d.value} label={d.label} checked={f.date_publication === d.value} onChange={() => setFilter("date_publication", f.date_publication === d.value ? null : d.value)} />
            ))}
          </div>
        </Section>

        {/* ── S17: TYPE D'ANNONCEUR ── */}
        <Section title={"Type d'annonceur"} badge={f.type_annonceur.length}>
          <div className="space-y-1">
            {TYPES_ANNONCEUR.map((t) => (
              <Check key={t.value} label={t.label} checked={f.type_annonceur.includes(t.value)} onChange={() => toggleArr("type_annonceur", t.value)} />
            ))}
          </div>
        </Section>

        {/* ── FOOTER BUTTON ── */}
        <div className="pt-4">
          <button type="button" onClick={clearFilters} className="w-full rounded-xl border-2 border-[#2adfb2] py-2.5 text-sm font-medium text-[#2adfb2] transition-all duration-200 hover:bg-[#2adfb2] hover:text-white">
            Effacer tous les filtres
          </button>
        </div>
      </div>
    </aside>
  );
}

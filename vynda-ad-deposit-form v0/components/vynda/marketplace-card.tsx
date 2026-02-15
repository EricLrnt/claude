"use client";

import { useState } from "react";
import { Heart, Bed, Bath, Maximize, MapPin, Star, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Property } from "@/lib/types";
import { formatPrix, DPE_COLORS } from "@/lib/types";

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const [isFav, setIsFav] = useState(false);
  const p = property;

  const isNew = Date.now() - new Date(p.date_publication).getTime() < 48 * 60 * 60 * 1000;
  const displayPrice = p.transaction === "vente" ? formatPrix(p.prix) : `${formatPrix(p.loyer ?? 0)}/mois`;

  return (
    <div className={cn("group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:shadow-lg", p.isBoosted && "ring-2 ring-[#2adfb2]")}>
      {/* Image - 4:5 ratio */}
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        <img
          src={p.images[0] || "/placeholder.svg"}
          alt={p.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          crossOrigin="anonymous"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0B1520]/60 to-transparent" />

        {/* Top badges */}
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {p.isBoosted && (
            <span className="flex items-center gap-1 rounded-full bg-[#2adfb2] px-2.5 py-1 text-[10px] font-bold uppercase text-white">
              <Zap className="h-2.5 w-2.5" />Boost
            </span>
          )}
          {isNew && (
            <span className="rounded-full bg-[#0B1520] px-2.5 py-1 text-[10px] font-bold uppercase text-white">Nouveau</span>
          )}
          <span className="rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold capitalize text-[#0B1520] backdrop-blur-sm">
            {p.transaction === "vente" ? "Vente" : p.transaction === "location" ? "Location" : "Colocation"}
          </span>
        </div>

        {/* Favorite */}
        <button
          type="button"
          className={cn("absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm transition-colors duration-200 hover:bg-white", isFav ? "text-red-500" : "text-[#6B7280] hover:text-red-500")}
          onClick={() => setIsFav(!isFav)}
          aria-label={isFav ? "Retirer des favoris" : "Ajouter aux favoris"}
        >
          <Heart className={cn("h-4 w-4", isFav && "fill-current")} />
        </button>

        {/* Bottom-left: Price */}
        <div className="absolute bottom-3 left-3">
          <span className="text-xl font-bold text-white drop-shadow-lg">{displayPrice}</span>
          {p.prix_original && p.prix_original > p.prix && (
            <span className="ml-2 text-sm text-white/70 line-through">{formatPrix(p.prix_original)}</span>
          )}
        </div>

        {/* Bottom-right: DPE */}
        {p.dpe && (
          <div className="absolute bottom-3 right-3">
            <span className={cn("flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold text-white", DPE_COLORS[p.dpe] || "bg-gray-500")}>
              {p.dpe}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        <h3 className="mb-1.5 line-clamp-2 text-sm font-semibold leading-snug text-[#0B1520] transition-colors duration-200 group-hover:text-[#2adfb2]">
          {p.title}
        </h3>

        {/* Location */}
        <div className="mb-3 flex items-center gap-1.5 text-xs text-[#6B7280]">
          <MapPin className="h-3 w-3 shrink-0" />
          <span className="truncate">{p.parish}</span>
        </div>

        {/* Features pills */}
        <div className="mb-3 flex flex-wrap items-center gap-3 text-xs text-[#6B7280]">
          {p.nb_chambres > 0 && (
            <span className="flex items-center gap-1"><Bed className="h-3.5 w-3.5" />{p.nb_chambres} ch</span>
          )}
          {p.nb_salles_eau > 0 && (
            <span className="flex items-center gap-1"><Bath className="h-3.5 w-3.5" />{p.nb_salles_eau} sdb</span>
          )}
          {p.surface_habitable > 0 && (
            <span className="flex items-center gap-1"><Maximize className="h-3.5 w-3.5" />{p.surface_habitable} m{"\u00b2"}</span>
          )}
        </div>

        {/* Tags */}
        <div className="mt-auto flex flex-wrap gap-1">
          {p.piscine && <span className="rounded-full bg-[#F3F4F6] px-2 py-0.5 text-[10px] text-[#6B7280]">Piscine</span>}
          {p.terrasse && <span className="rounded-full bg-[#F3F4F6] px-2 py-0.5 text-[10px] text-[#6B7280]">Terrasse</span>}
          {p.parking && <span className="rounded-full bg-[#F3F4F6] px-2 py-0.5 text-[10px] text-[#6B7280]">Parking</span>}
          {p.jardin && <span className="rounded-full bg-[#F3F4F6] px-2 py-0.5 text-[10px] text-[#6B7280]">Jardin</span>}
        </div>

        {/* Footer: Seller info */}
        <div className="mt-3 flex items-center gap-2 border-t border-[#E5E7EB] pt-3">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#2adfb2]/10 text-[10px] font-bold text-[#2adfb2]">
            {p.seller.name.charAt(0)}
          </div>
          <span className="flex-1 truncate text-xs font-medium text-[#0B1520]">{p.seller.name}</span>
          <div className="flex items-center gap-0.5 text-xs text-[#6B7280]">
            <Star className="h-3 w-3 fill-[#FBBF24] text-[#FBBF24]" />
            <span>{p.seller.rating}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

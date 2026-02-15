'use client';

import { create } from 'zustand';
import type { FilterState, ActiveFilter, TransactionType } from './types';
import { DEFAULT_FILTERS } from './types';

interface FilterStore {
  filters: FilterState;
  activeFilters: ActiveFilter[];
  isFilterDrawerOpen: boolean;
  resultCount: number;
  currentPage: number;

  setFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  setTransaction: (t: TransactionType) => void;
  clearFilters: () => void;
  toggleFilterDrawer: () => void;
  setFilterDrawerOpen: (open: boolean) => void;
  setResultCount: (count: number) => void;
  setCurrentPage: (page: number) => void;
  getActiveCount: () => number;
}

function countActive(f: FilterState): number {
  let count = 0;
  if (f.type_bien.length > 0) count++;
  if (f.type_appartement.length > 0) count++;
  if (f.type_maison.length > 0) count++;
  if (f.budgetMin !== null || f.budgetMax !== null) count++;
  if (f.loyerMin !== null || f.loyerMax !== null) count++;
  if (f.ville) count++;
  if (f.nb_chambres.length > 0) count++;
  if (f.surfaceMin !== null || f.surfaceMax !== null) count++;
  if (f.etat_bien.length > 0) count++;
  if (f.nb_salles_eau.length > 0) count++;
  if (f.terrasse) count++;
  if (f.jardin) count++;
  if (f.balcon) count++;
  if (f.piscine) count++;
  if (f.parking) count++;
  if (f.cave) count++;
  if (f.meuble) count++;
  if (f.etage.length > 0) count++;
  if (f.ascenseur) count++;
  if (f.exposition.length > 0) count++;
  if (f.dpe.length > 0) count++;
  if (f.date_publication) count++;
  if (f.type_annonceur.length > 0) count++;
  return count;
}

export const useFilterStore = create<FilterStore>((set, get) => ({
  filters: DEFAULT_FILTERS,
  activeFilters: [],
  isFilterDrawerOpen: false,
  resultCount: 0,
  currentPage: 1,

  setFilter: (key, value) => {
    set((state) => {
      const newFilters = { ...state.filters, [key]: value };
      // CASCADE RESET: if parent unchecked, reset children
      if (key === 'terrasse' && !value) {
        newFilters.surfaceTerrasseMin = null;
      }
      if (key === 'jardin' && !value) {
        newFilters.surfaceJardinMin = null;
      }
      if (key === 'piscine' && !value) {
        newFilters.typePiscine = null;
        newFilters.piscineChauffe = false;
      }
      if (key === 'parking' && !value) {
        newFilters.nbPlacesParking = null;
      }
      if (key === 'cave' && !value) {
        newFilters.surfaceCaveMin = null;
      }
      if (key === 'meuble' && !value) {
        newFilters.niveauMeuble = null;
      }
      // If type_bien changes, cascade reset sub-types
      if (key === 'type_bien') {
        const arr = value as string[];
        if (!arr.includes('appartement')) {
          newFilters.type_appartement = [];
          newFilters.etage = [];
          newFilters.ascenseur = false;
        }
        if (!arr.includes('maison')) {
          newFilters.type_maison = [];
        }
      }
      return { filters: newFilters, currentPage: 1 };
    });
  },

  setTransaction: (t) => {
    set(() => {
      const newFilters = {
        ...DEFAULT_FILTERS,
        transaction: t,
      };
      return { filters: newFilters, currentPage: 1 };
    });
  },

  clearFilters: () => {
    set({ filters: DEFAULT_FILTERS, currentPage: 1 });
  },

  toggleFilterDrawer: () => set((s) => ({ isFilterDrawerOpen: !s.isFilterDrawerOpen })),
  setFilterDrawerOpen: (open) => set({ isFilterDrawerOpen: open }),
  setResultCount: (count) => set({ resultCount: count }),
  setCurrentPage: (page) => set({ currentPage: page }),
  getActiveCount: () => countActive(get().filters),
}));

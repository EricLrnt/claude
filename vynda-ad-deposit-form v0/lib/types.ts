// Vynda - Immobilier Andorre - Spec-compliant types

export type TransactionType = 'vente' | 'location' | 'colocation';

export interface Property {
  id: string;
  title: string;
  prix: number;
  prix_original?: number;
  loyer?: number;
  charges?: number;
  transaction: TransactionType;
  type_bien: string;
  type_appartement?: string;
  type_maison?: string;
  ville: string;
  parish: string;
  nb_chambres: number;
  nb_salles_eau: number;
  surface_habitable: number;
  surface_terrain?: number;
  etage?: number;
  etat_bien: string;
  // Extérieur
  terrasse: boolean;
  surfaceTerrasse?: number;
  jardin: boolean;
  surfaceJardin?: number;
  balcon: boolean;
  piscine: boolean;
  typePiscine?: 'interieure' | 'exterieure';
  piscineChauffe?: boolean;
  // Parking & Rangements
  parking: boolean;
  nbPlacesParking?: number;
  cave: boolean;
  surfaceCave?: number;
  // Ameublement
  meuble?: boolean;
  niveauMeuble?: 'partiel' | 'complet';
  // Ascenseur
  ascenseur: boolean;
  // Exposition
  exposition: string[];
  // DPE
  dpe?: string;
  // Meta
  images: string[];
  isBoosted: boolean;
  date_publication: Date;
  type_annonceur: string;
  seller: { name: string; rating: number };
}

// --- Filter State ---
export interface FilterState {
  transaction: TransactionType;
  type_bien: string[];
  type_appartement: string[];
  type_maison: string[];
  budgetMin: number | null;
  budgetMax: number | null;
  loyerMin: number | null;
  loyerMax: number | null;
  ville: string;
  rayon: number;
  nb_chambres: number[];
  surfaceMin: number | null;
  surfaceMax: number | null;
  etat_bien: string[];
  nb_salles_eau: number[];
  // Extérieur
  terrasse: boolean;
  surfaceTerrasseMin: number | null;
  jardin: boolean;
  surfaceJardinMin: number | null;
  balcon: boolean;
  piscine: boolean;
  typePiscine: string | null;
  piscineChauffe: boolean;
  // Parking
  parking: boolean;
  nbPlacesParking: number | null;
  // Cave
  cave: boolean;
  surfaceCaveMin: number | null;
  // Ameublement
  meuble: boolean;
  niveauMeuble: string | null;
  // Étage
  etage: number[];
  ascenseur: boolean;
  // Exposition
  exposition: string[];
  // DPE
  dpe: string[];
  // Date publication
  date_publication: string | null;
  // Annonceur
  type_annonceur: string[];
}

export interface ActiveFilter {
  key: string;
  label: string;
  value: string;
}

// --- Options catalogues ---

export const TYPES_BIEN = [
  { value: 'appartement', label: 'Appartement' },
  { value: 'maison', label: 'Maison' },
  { value: 'terrain', label: 'Terrain' },
  { value: 'parking', label: 'Parking/Box' },
];

export const TYPES_APPARTEMENT = [
  { value: 'studio', label: 'Studio' },
  { value: 't1', label: 'T1' },
  { value: 't2', label: 'T2' },
  { value: 't3', label: 'T3' },
  { value: 't4+', label: 'T4+' },
  { value: 'duplex', label: 'Duplex' },
  { value: 'loft', label: 'Loft' },
];

export const TYPES_MAISON = [
  { value: 'villa', label: 'Villa' },
  { value: 'chalet', label: 'Chalet' },
  { value: 'maison_ville', label: 'Maison de ville' },
  { value: 'maison_campagne', label: 'Maison de campagne' },
  { value: 'mas', label: 'Mas / Bastide' },
];

export const ETATS_BIEN = [
  { value: 'neuf', label: 'Neuf' },
  { value: 'excellent', label: 'Excellent \u00e9tat' },
  { value: 'bon', label: 'Bon \u00e9tat' },
  { value: 'renover', label: '\u00c0 r\u00e9nover' },
  { value: 'construction', label: 'En construction' },
];

export const PAROISSES = [
  { value: 'Andorre-la-Vieille', label: 'Andorre-la-Vieille' },
  { value: 'Escaldes-Engordany', label: 'Escaldes-Engordany' },
  { value: 'Encamp', label: 'Encamp' },
  { value: 'La Massana', label: 'La Massana' },
  { value: 'Ordino', label: 'Ordino' },
  { value: 'Sant Juli\u00e0 de L\u00f2ria', label: 'Sant Juli\u00e0 de L\u00f2ria' },
  { value: 'Canillo', label: 'Canillo' },
];

export const EXPOSITIONS = [
  { value: 'nord', label: 'Nord' },
  { value: 'sud', label: 'Sud' },
  { value: 'est', label: 'Est' },
  { value: 'ouest', label: 'Ouest' },
];

export const CLASSES_DPE = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];

export const DPE_COLORS: Record<string, string> = {
  A: 'bg-green-500',
  B: 'bg-green-400',
  C: 'bg-yellow-300 text-[#0B1520]',
  D: 'bg-yellow-400 text-[#0B1520]',
  E: 'bg-orange-400',
  F: 'bg-orange-500',
  G: 'bg-red-500',
};

export const DATES_PUBLICATION = [
  { value: '24h', label: 'Moins de 24h' },
  { value: '3j', label: 'Moins de 3 jours' },
  { value: 'semaine', label: "Moins d'une semaine" },
  { value: 'mois', label: "Moins d'un mois" },
];

export const TYPES_ANNONCEUR = [
  { value: 'particulier', label: 'Particulier' },
  { value: 'agence', label: 'Agence immobili\u00e8re' },
  { value: 'promoteur', label: 'Promoteur' },
  { value: 'verifie', label: 'Annonceur v\u00e9rifi\u00e9' },
];

export const DEFAULT_FILTERS: FilterState = {
  transaction: 'vente',
  type_bien: [],
  type_appartement: [],
  type_maison: [],
  budgetMin: null,
  budgetMax: null,
  loyerMin: null,
  loyerMax: null,
  ville: '',
  rayon: 10,
  nb_chambres: [],
  surfaceMin: null,
  surfaceMax: null,
  etat_bien: [],
  nb_salles_eau: [],
  terrasse: false,
  surfaceTerrasseMin: null,
  jardin: false,
  surfaceJardinMin: null,
  balcon: false,
  piscine: false,
  typePiscine: null,
  piscineChauffe: false,
  parking: false,
  nbPlacesParking: null,
  cave: false,
  surfaceCaveMin: null,
  meuble: false,
  niveauMeuble: null,
  etage: [],
  ascenseur: false,
  exposition: [],
  dpe: [],
  date_publication: null,
  type_annonceur: [],
};

export function formatPrix(prix: number): string {
  return prix.toLocaleString('fr-FR') + '\u20ac';
}

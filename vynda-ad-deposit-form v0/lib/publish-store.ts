import { create } from "zustand";

export type TransactionType = "vendre" | "louer" | "colocation" | null;
export type PropertyType =
  | "appartement"
  | "maison"
  | "terrain"
  | "parking"
  | "commerce"
  | "bureau"
  | null;

export interface PublishFormData {
  // Step 1
  transactionType: TransactionType;
  propertyType: PropertyType;
  propertySubTypes: string[];

  // Step 2 - Description (now early, before other steps for AI pre-fill)
  title: string;
  description: string;
  pointsForts: string[];
  tags: string[];

  // Step 3 - Localisation
  paroisse: string;
  address: string;
  postalCode: string;
  quartier: string;
  mapLat: number;
  mapLng: number;

  // Step 4 - Caractéristiques
  surface: string;
  chambres: number;
  sallesEau: number;
  wc: number;
  etat: string;
  anneeConstruction: string;
  exterieurs: Record<string, { checked: boolean; surface: string }>;
  vues: string[];
  piscineWellness: Record<string, boolean>;
  piscineDetails: { types: string[]; options: string[]; surface: string };
  rangements: Record<string, boolean>;
  chauffage: Record<string, boolean>;
  equipements: string[];
  hasParking: boolean;
  parkingPlaces: string;
  hasGarage: boolean;
  garagePlaces: string;
  exposition: string[];
  dpe: string;

  // Step 5 - Photos
  photos: { id: string; name: string; url: string }[];
  planUrl: string;
  virtualTourUrl: string;
  videoUrl: string;

  // Step 6 - Prix
  prixVente: string;
  prixNegociable: boolean;
  honorairesInclus: boolean;
  loyerMensuel: string;
  chargesIncluses: boolean;
  chargesMontant: string;
  depotGarantie: string;
  disponibilite: "immediate" | "date";
  dateDisponibilite: string;
  dureeLocation: string;
  meuble: boolean;
  typeMeuble: string;
  animaux: boolean;

  // Step 7 - Révision
  contactNom: string;
  contactEmail: string;
  contactTel: string;
  masquerNumero: boolean;
  boostUne: boolean;
  boostVerifie: boolean;
  boostRefresh: boolean;
  acceptCGU: boolean;
  certifieExact: boolean;
  acceptNewsletter: boolean;

  // AI pre-fill tracking
  aiPreFilled: Record<string, boolean>;
}

interface PublishStore {
  currentStep: number;
  totalSteps: number;
  formData: PublishFormData;
  lastSaved: Date | null;
  isAiProcessing: boolean;
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  updateForm: (data: Partial<PublishFormData>) => void;
  setLastSaved: (date: Date) => void;
  setAiProcessing: (v: boolean) => void;
  runAiPreFill: () => void;
}

const TOTAL_STEPS = 7;

const initialFormData: PublishFormData = {
  transactionType: null,
  propertyType: null,
  propertySubTypes: [],
  title: "",
  description: "",
  pointsForts: [],
  tags: [],
  paroisse: "",
  address: "",
  postalCode: "",
  quartier: "",
  mapLat: 42.5063,
  mapLng: 1.5218,
  surface: "",
  chambres: 0,
  sallesEau: 0,
  wc: 0,
  etat: "",
  anneeConstruction: "",
  exterieurs: {
    terrasse: { checked: false, surface: "" },
    balcon: { checked: false, surface: "" },
    jardin: { checked: false, surface: "" },
    terrain: { checked: false, surface: "" },
  },
  vues: [],
  piscineWellness: {
    piscine: false,
    spa: false,
    sauna: false,
    hammam: false,
    sallesport: false,
    massage: false,
  },
  piscineDetails: { types: [], options: [], surface: "" },
  rangements: {
    cave: false,
    cellier: false,
    caveVin: false,
    sousSol: false,
    grenier: false,
    buanderie: false,
  },
  chauffage: {
    cheminee: false,
    poele: false,
    chauffageCentral: false,
    plancherChauffant: false,
    climatisation: false,
  },
  equipements: [],
  hasParking: false,
  parkingPlaces: "",
  hasGarage: false,
  garagePlaces: "",
  exposition: [],
  dpe: "",
  photos: [],
  planUrl: "",
  virtualTourUrl: "",
  videoUrl: "",
  prixVente: "",
  prixNegociable: false,
  honorairesInclus: false,
  loyerMensuel: "",
  chargesIncluses: true,
  chargesMontant: "",
  depotGarantie: "",
  disponibilite: "immediate",
  dateDisponibilite: "",
  dureeLocation: "12",
  meuble: false,
  typeMeuble: "",
  animaux: false,
  contactNom: "",
  contactEmail: "",
  contactTel: "",
  masquerNumero: false,
  boostUne: false,
  boostVerifie: false,
  boostRefresh: false,
  acceptCGU: false,
  certifieExact: false,
  acceptNewsletter: false,
  aiPreFilled: {},
};

export const usePublishStore = create<PublishStore>((set, get) => ({
  currentStep: 1,
  totalSteps: TOTAL_STEPS,
  formData: initialFormData,
  lastSaved: null,
  isAiProcessing: false,
  setStep: (step) =>
    set({ currentStep: Math.min(TOTAL_STEPS, Math.max(1, step)) }),
  nextStep: () =>
    set((state) => ({
      currentStep: Math.min(TOTAL_STEPS, state.currentStep + 1),
    })),
  prevStep: () =>
    set((state) => ({ currentStep: Math.max(1, state.currentStep - 1) })),
  updateForm: (data) =>
    set((state) => ({
      formData: { ...state.formData, ...data },
      lastSaved: new Date(),
    })),
  setLastSaved: (date) => set({ lastSaved: date }),
  setAiProcessing: (v) => set({ isAiProcessing: v }),
  runAiPreFill: () => {
    const { formData } = get();
    const desc = formData.description.toLowerCase();
    const title = formData.title.toLowerCase();
    const combined = `${title} ${desc}`;

    set({ isAiProcessing: true });

    // Simulate AI processing delay
    setTimeout(() => {
      const updates: Partial<PublishFormData> = {
        aiPreFilled: {},
      };

      // Extract location hints
      const paroisseMap: Record<string, string> = {
        escaldes: "Escaldes-Engordany",
        engordany: "Escaldes-Engordany",
        "andorra la vella": "Andorra la Vella",
        encamp: "Encamp",
        canillo: "Canillo",
        "la massana": "La Massana",
        ordino: "Ordino",
        "sant julià": "Sant Julià de Lòria",
      };
      for (const [keyword, paroisse] of Object.entries(paroisseMap)) {
        if (combined.includes(keyword) && !formData.paroisse) {
          updates.paroisse = paroisse;
          updates.aiPreFilled = { ...updates.aiPreFilled, paroisse: true };
          break;
        }
      }

      // Extract surface
      const surfMatch = combined.match(/(\d+)\s*m[²2]/);
      if (surfMatch && !formData.surface) {
        updates.surface = surfMatch[1];
        updates.aiPreFilled = { ...updates.aiPreFilled, surface: true };
      }

      // Extract rooms
      const chMatch = combined.match(/(\d+)\s*ch(?:ambre|\.)?/);
      if (chMatch && formData.chambres === 0) {
        updates.chambres = Number.parseInt(chMatch[1]);
        updates.aiPreFilled = { ...updates.aiPreFilled, chambres: true };
      }

      const sdbMatch = combined.match(
        /(\d+)\s*(?:salle[s]?\s*(?:de\s*)?(?:bain|eau|douche)|sdb)/
      );
      if (sdbMatch && formData.sallesEau === 0) {
        updates.sallesEau = Number.parseInt(sdbMatch[1]);
        updates.aiPreFilled = { ...updates.aiPreFilled, sallesEau: true };
      }

      // Extract views
      const viewKeywords: Record<string, string> = {
        "vue montagne": "Vue montagne",
        montagne: "Vue montagne",
        pyrénées: "Vue montagne",
        "vue mer": "Vue mer",
        "vue lac": "Vue lac/vallée",
        vallée: "Vue lac/vallée",
        "vue parc": "Vue parc/nature",
        "vue dégagée": "Vue dégagée",
        "sans vis": "Sans vis-à-vis",
      };
      const detectedViews: string[] = [...formData.vues];
      for (const [keyword, view] of Object.entries(viewKeywords)) {
        if (combined.includes(keyword) && !detectedViews.includes(view)) {
          detectedViews.push(view);
        }
      }
      if (detectedViews.length > formData.vues.length) {
        updates.vues = detectedViews;
        updates.aiPreFilled = { ...updates.aiPreFilled, vues: true };
      }

      // Extract features
      const featureKeywords: Record<string, string> = {
        piscine: "piscine",
        spa: "spa",
        jacuzzi: "spa",
        sauna: "sauna",
        hammam: "hammam",
        "salle de sport": "sallesport",
      };
      const newWellness = { ...formData.piscineWellness };
      let wellnessChanged = false;
      for (const [keyword, key] of Object.entries(featureKeywords)) {
        if (combined.includes(keyword) && !newWellness[key]) {
          newWellness[key] = true;
          wellnessChanged = true;
        }
      }
      if (wellnessChanged) {
        updates.piscineWellness = newWellness;
        updates.aiPreFilled = {
          ...updates.aiPreFilled,
          piscineWellness: true,
        };
      }

      // Extract condition
      const etatKeywords: Record<string, string> = {
        neuf: "Neuf",
        rénové: "Excellent état",
        "excellent état": "Excellent état",
        "bon état": "Bon état",
        "à rénover": "À rénover",
        "à rafraîchir": "À rafraîchir",
      };
      for (const [keyword, etat] of Object.entries(etatKeywords)) {
        if (combined.includes(keyword) && !formData.etat) {
          updates.etat = etat;
          updates.aiPreFilled = { ...updates.aiPreFilled, etat: true };
          break;
        }
      }

      // Extract equipements
      const equipKeywords = [
        "cuisine équipée",
        "cuisine ouverte",
        "baignoire",
        "douche italienne",
        "dressing",
        "fibre optique",
        "double vitrage",
        "alarme",
        "climatisation",
      ];
      const newEquip = [...formData.equipements];
      let equipChanged = false;
      for (const keyword of equipKeywords) {
        if (combined.includes(keyword) && !newEquip.includes(keyword)) {
          newEquip.push(
            keyword.charAt(0).toUpperCase() + keyword.slice(1)
          );
          equipChanged = true;
        }
      }
      if (equipChanged) {
        updates.equipements = newEquip;
        updates.aiPreFilled = { ...updates.aiPreFilled, equipements: true };
      }

      // Extract exterior features
      const extKeywords: Record<string, string> = {
        terrasse: "terrasse",
        balcon: "balcon",
        jardin: "jardin",
      };
      const newExt = { ...formData.exterieurs };
      let extChanged = false;
      for (const [keyword, key] of Object.entries(extKeywords)) {
        if (combined.includes(keyword) && !newExt[key]?.checked) {
          newExt[key] = { ...newExt[key], checked: true };
          extChanged = true;
          // Try to extract surface
          const extSurfMatch = combined.match(
            new RegExp(`${keyword}[^.]*?(\\d+)\\s*m[²2]`)
          );
          if (extSurfMatch) {
            newExt[key].surface = extSurfMatch[1];
          }
        }
      }
      if (extChanged) {
        updates.exterieurs = newExt;
        updates.aiPreFilled = { ...updates.aiPreFilled, exterieurs: true };
      }

      // Extract exposition
      const directions: Record<string, string> = {
        "plein sud": "Sud",
        "exposition sud": "Sud",
        "orientation sud": "Sud",
        "plein nord": "Nord",
        "exposition nord": "Nord",
        "exposition est": "Est",
        "exposition ouest": "Ouest",
      };
      const detectedDirs: string[] = [...formData.exposition];
      for (const [keyword, dir] of Object.entries(directions)) {
        if (combined.includes(keyword) && !detectedDirs.includes(dir)) {
          detectedDirs.push(dir);
        }
      }
      if (detectedDirs.length > formData.exposition.length) {
        updates.exposition = detectedDirs;
        updates.aiPreFilled = { ...updates.aiPreFilled, exposition: true };
      }

      // Extract price hints
      const priceMatch = combined.match(
        /(\d[\d\s]*(?:\d{3}))\s*(?:eur|€|euros?)/
      );
      if (priceMatch) {
        const priceStr = priceMatch[1].replace(/\s/g, "");
        const priceNum = Number.parseInt(priceStr);
        if (priceNum > 10000 && formData.transactionType === "vendre" && !formData.prixVente) {
          const formatted = priceStr.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
          updates.prixVente = formatted;
          updates.aiPreFilled = { ...updates.aiPreFilled, prixVente: true };
        }
        if (priceNum < 10000 && formData.transactionType !== "vendre" && !formData.loyerMensuel) {
          const formatted = priceStr.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
          updates.loyerMensuel = formatted;
          updates.aiPreFilled = {
            ...updates.aiPreFilled,
            loyerMensuel: true,
          };
        }
      }

      // Auto-generate tags from description
      if (formData.tags.length === 0) {
        const tagKeywords = [
          "villa",
          "appartement",
          "maison",
          "chalet",
          "studio",
          "duplex",
          "loft",
          "piscine",
          "jardin",
          "terrasse",
          "vue montagne",
          "vue mer",
          "parking",
          "garage",
          "meublé",
          "neuf",
          "rénové",
          "moderne",
          "standing",
          "lumineux",
          "calme",
          "centre-ville",
        ];
        const autoTags: string[] = [];
        for (const tag of tagKeywords) {
          if (combined.includes(tag)) {
            autoTags.push(tag);
          }
        }
        // Add paroisse name as tag
        if (updates.paroisse) {
          autoTags.push(updates.paroisse.toLowerCase());
        }
        if (autoTags.length > 0) {
          updates.tags = autoTags.slice(0, 10);
          updates.aiPreFilled = { ...updates.aiPreFilled, tags: true };
        }
      }

      set((state) => ({
        formData: { ...state.formData, ...updates },
        isAiProcessing: false,
      }));
    }, 1800);
  },
}));

export const STEPS = [
  { id: 1, label: "Type & Transaction", shortLabel: "Type" },
  { id: 2, label: "Description", shortLabel: "Texte" },
  { id: 3, label: "Localisation", shortLabel: "Lieu" },
  { id: 4, label: "Caractéristiques", shortLabel: "Caract." },
  { id: 5, label: "Photos & Médias", shortLabel: "Photos" },
  { id: 6, label: "Prix & Disponibilité", shortLabel: "Prix" },
  { id: 7, label: "Révision & Publication", shortLabel: "Publier" },
] as const;

export const PAROISSES = [
  "Andorra la Vella",
  "Escaldes-Engordany",
  "Encamp",
  "Canillo",
  "La Massana",
  "Ordino",
  "Sant Julià de Lòria",
];

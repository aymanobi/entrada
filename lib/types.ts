export type Unit = 'SOSASU' | 'ITALIA' | 'ZETA';

export type Species = 'ANCHOIS' | 'SARDINE';

export type FishType = 'Frais' | 'Congelé' | 'Salés';

export type Usage = 'Salaison' | 'Vinagre' | 'Mariposa' | 'Congélation';

export interface CalibreItem {
  id: string;
  value: string;
}

export interface KGItem {
  id: string;
  value: string;
}

export interface ReceiptData {
  // Header
  units: Unit[];
  pageNumber: string;
  price: string;
  receptionDate: string; // ISO date string YYYY-MM-DD
  
  // LOTE
  lote: string;
  loteCounter: number; // For the 'X' in LOTE

  // Details
  supplier: string;
  origin: string;
  
  // Checkboxes/Radios
  species: Species[];
  fishType: FishType;
  usage: Usage;
  
  // Transport
  transportType: string;
  matricule: string;
  
  // Quantity Table
  totalCases: number;
  netWeightPerCase: number;
  totalNetWeight: number; // Calculated but editable
  
  // Dynamic Lists
  calibreList: CalibreItem[];
  kgList: KGItem[];
  
  // Footer
  otherSpecies: string;
}

export const INITIAL_DATA: ReceiptData = {
  units: [],
  pageNumber: '',
  price: '',
  receptionDate: new Date().toISOString().split('T')[0],
  lote: '',
  loteCounter: 1,
  supplier: '',
  origin: '',
  species: [],
  fishType: 'Frais',
  usage: 'Salaison',
  transportType: 'Isotherme',
  matricule: '',
  totalCases: 0,
  netWeightPerCase: 0,
  totalNetWeight: 0,
  calibreList: Array(5).fill(null).map((_, i) => ({ id: i.toString(), value: '' })),
  kgList: Array(6).fill(null).map((_, i) => ({ id: i.toString(), value: '' })),
  otherSpecies: ''
};

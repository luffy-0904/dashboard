import { create } from 'zustand';

/**
 * Type definition for a single review.
 * Using a generic key-value pair to accommodate any data structure.
 */
export type Review = {
  [key: string]: any;
};

/**
 * State management for the application using Zustand.
 * This store holds all the global state for the application.
 */
type State = {
  fileName: string | null;
  sheets: string[];
  selectedSheet: string | null;
  data: Review[]; // Original data from the selected sheet
  filteredData: Review[]; // Data after applying filters
  aspectFilters: string[];
};

type Actions = {
  setFileData: (fileName: string, sheets: string[], data: Review[]) => void;
  setSelectedSheet: (sheet: string) => void;
  setFilteredData: (data: Review[]) => void;
  setAspectFilters: (filters: string[]) => void;
  reset: () => void;
};

const initialState: State = {
  fileName: null,
  sheets: [],
  selectedSheet: null,
  data: [],
  filteredData: [],
  aspectFilters: [],
};

export const useStore = create<State & Actions>((set) => ({
  ...initialState,
  setFileData: (fileName, sheets, data) => set({ fileName, sheets, data, selectedSheet: sheets[0] || null, filteredData: data }),
  setSelectedSheet: (sheet) => set({ selectedSheet: sheet }),
  setFilteredData: (data) => set({ filteredData: data }),
  setAspectFilters: (filters) => set({ aspectFilters: filters }),
  reset: () => set(initialState),
}));

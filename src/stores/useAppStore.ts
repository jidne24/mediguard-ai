import { create } from 'zustand';

import { clearAppState, loadAppState, saveAppState } from '@/repo/appStateRepo';
import type { AnalysisRequest, AnalysisResult } from '@/types';

type AppState = {
  disclaimerAccepted: boolean;
  lastAnalysis?: AnalysisResult;
  lastAnalysisRequest?: AnalysisRequest;
  isLoading: boolean;
  loadAppState: () => Promise<void>;
  setDisclaimerAccepted: (accepted: boolean) => Promise<void>;
  setLastAnalysis: (analysis: AnalysisResult, request: AnalysisRequest) => Promise<void>;
  resetDisclaimer: () => Promise<void>;
  clearAll: () => Promise<void>;
};

export const useAppStore = create<AppState>((set, get) => ({
  disclaimerAccepted: false,
  lastAnalysis: undefined,
  lastAnalysisRequest: undefined,
  isLoading: true,
  loadAppState: async () => {
    set({ isLoading: true });
    const state = await loadAppState();
    set({
      disclaimerAccepted: state.disclaimerAccepted,
      lastAnalysis: state.lastAnalysis,
      lastAnalysisRequest: state.lastAnalysisRequest,
      isLoading: false,
    });
  },
  setDisclaimerAccepted: async (accepted) => {
    set({ disclaimerAccepted: accepted });
    const { lastAnalysis, lastAnalysisRequest } = get();
    await saveAppState({
      disclaimerAccepted: accepted,
      lastAnalysis,
      lastAnalysisRequest,
    });
  },
  setLastAnalysis: async (analysis, request) => {
    set({ lastAnalysis: analysis, lastAnalysisRequest: request });
    const { disclaimerAccepted } = get();
    await saveAppState({
      disclaimerAccepted,
      lastAnalysis: analysis,
      lastAnalysisRequest: request,
    });
  },
  resetDisclaimer: async () => {
    set({ disclaimerAccepted: false });
    const { lastAnalysis, lastAnalysisRequest } = get();
    await saveAppState({
      disclaimerAccepted: false,
      lastAnalysis,
      lastAnalysisRequest,
    });
  },
  clearAll: async () => {
    set({ disclaimerAccepted: false, lastAnalysis: undefined, lastAnalysisRequest: undefined });
    await clearAppState();
  },
}));

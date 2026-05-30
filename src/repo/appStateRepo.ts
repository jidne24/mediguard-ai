import type { AnalysisRequest, AnalysisResult } from '@/types';

import { getJson, removeItem, setJson } from './storage';

const APP_STATE_KEY = 'mediguard.appState';

export type PersistedAppState = {
  disclaimerAccepted: boolean;
  lastAnalysis?: AnalysisResult;
  lastAnalysisRequest?: AnalysisRequest;
};

export async function loadAppState() {
  const state = await getJson<PersistedAppState>(APP_STATE_KEY);
  return (
    state ?? {
      disclaimerAccepted: false,
    }
  );
}

export async function saveAppState(state: PersistedAppState) {
  await setJson(APP_STATE_KEY, state);
}

export async function clearAppState() {
  await removeItem(APP_STATE_KEY);
}

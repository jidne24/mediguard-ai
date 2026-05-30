import { create } from 'zustand';

import { clearProfiles, loadProfiles, saveProfiles } from '@/repo/profileRepo';
import type { Profile } from '@/types';

type ProfilesState = {
  profiles: Profile[];
  isLoading: boolean;
  loadProfiles: () => Promise<void>;
  upsertProfile: (profile: Profile) => Promise<void>;
  deleteProfile: (profileId: string) => Promise<void>;
  clearAll: () => Promise<void>;
  addMedicineToProfile: (profileId: string, medicineId: string) => Promise<void>;
};

export const useProfilesStore = create<ProfilesState>((set, get) => ({
  profiles: [],
  isLoading: true,
  loadProfiles: async () => {
    set({ isLoading: true });
    const profiles = await loadProfiles();
    set({ profiles, isLoading: false });
  },
  upsertProfile: async (profile) => {
    const { profiles } = get();
    const index = profiles.findIndex((item) => item.id === profile.id);
    const next = [...profiles];
    if (index >= 0) {
      next[index] = profile;
    } else {
      next.unshift(profile);
    }
    set({ profiles: next });
    await saveProfiles(next);
  },
  deleteProfile: async (profileId) => {
    const next = get().profiles.filter((profile) => profile.id !== profileId);
    set({ profiles: next });
    await saveProfiles(next);
  },
  clearAll: async () => {
    set({ profiles: [] });
    await clearProfiles();
  },
  addMedicineToProfile: async (profileId, medicineId) => {
    const { profiles } = get();
    const next = profiles.map((profile) => {
      if (profile.id !== profileId) {
        return profile;
      }
      if (profile.currentMedicineIds.includes(medicineId)) {
        return profile;
      }
      return {
        ...profile,
        currentMedicineIds: [...profile.currentMedicineIds, medicineId],
        updatedAt: new Date().toISOString(),
      };
    });
    set({ profiles: next });
    await saveProfiles(next);
  },
}));

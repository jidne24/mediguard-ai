import type { Profile } from '@/types';

import { getJson, removeItem, setJson } from './storage';

const PROFILE_KEY = 'mediguard.profiles';

export async function loadProfiles() {
  const profiles = await getJson<Profile[]>(PROFILE_KEY);
  return profiles ?? [];
}

export async function saveProfiles(profiles: Profile[]) {
  await setJson(PROFILE_KEY, profiles);
}

export async function clearProfiles() {
  await removeItem(PROFILE_KEY);
}

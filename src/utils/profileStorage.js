
const PROFILES_KEY = "netflixProfiles";
const ACTIVE_PROFILE_KEY = "netflixActiveProfile";

const defaultProfiles = [
  { id: "profile-1", name: "Ajith", avatar: "😀" },
  { id: "profile-2", name: "Kids", avatar: "🧒" },
  { id: "profile-3", name: "Guest", avatar: "😎" },
];

export function getProfiles() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(PROFILES_KEY)
    );

    if (Array.isArray(saved) && saved.length > 0) {
      return saved;
    }
  } catch {
    // Use default profiles if saved data is invalid.
  }

  localStorage.setItem(
    PROFILES_KEY,
    JSON.stringify(defaultProfiles)
  );

  return defaultProfiles;
}

export function saveProfiles(profiles) {
  localStorage.setItem(
    PROFILES_KEY,
    JSON.stringify(profiles)
  );
}

export function getActiveProfile() {
  const profiles = getProfiles();
  const activeId = localStorage.getItem(ACTIVE_PROFILE_KEY);

  return (
    profiles.find((profile) => profile.id === activeId) ||
    null
  );
}

export function setActiveProfile(profileId) {
  const profile = getProfiles().find(
    (item) => item.id === profileId
  );

  if (!profile) return false;

  localStorage.setItem(ACTIVE_PROFILE_KEY, profileId);
  return true;
}

export function getProfileStorageKey(key) {
  const profile = getActiveProfile();

  if (!profile) {
    return null;
  }

  return `netflix_${profile.id}_${key}`;
}

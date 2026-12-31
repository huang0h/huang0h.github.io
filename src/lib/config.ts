import { writable } from 'svelte/store';

export interface SiteConfig {
  colors: {
    background: string;
    accent: string;
    primaryText: string;
    gradient1: string;
    gradient2: string;
    gradient3: string;
    gradient4: string;
  };
}

export const defaultConfig: SiteConfig = {
  colors: {
    background: '#0A0A0A',
    accent: '#00EEFF',
    primaryText: '#FEFEFE',
    gradient1: '#BB00CC',
    gradient2: '#FEA500',
    gradient3: '#FF00B2',
    gradient4: '#00EEFF'
  }
};

const STORAGE_KEY = 'site-config';

function loadConfig(): SiteConfig {
  if (typeof window === 'undefined') {
    return defaultConfig;
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return defaultConfig;
    }

    const parsed = JSON.parse(stored) as Partial<SiteConfig>;
    return {
      ...defaultConfig,
      ...parsed,
      colors: {
        ...defaultConfig.colors,
        ...parsed.colors
      }
    };
  } catch {
    return defaultConfig;
  }
}

export const siteConfig = writable<SiteConfig>(loadConfig());

if (typeof window !== 'undefined') {
  siteConfig.subscribe((value) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    } catch {}
  });
}

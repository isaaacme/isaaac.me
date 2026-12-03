'use client';

import { createContext, useContext, useEffect, useState, useSyncExternalStore, type ReactNode } from 'react';

export const appearancePresets = [
  { id: 'studio', name: 'Studio', he: 'סטודיו', description: 'Classic · Orange · Bold', descriptionHe: 'קלאסי · כתום · מודגש', layout: 'classic', palette: 'original', font: 'original', colors: ['#f03017', '#211e1a', '#f2efe9'] },
  { id: 'blueprint', name: 'Blueprint', he: 'בלופרינט', description: 'Classic · Cobalt · Clean', descriptionHe: 'קלאסי · קובלט · נקי', layout: 'classic', palette: 'cobalt', font: 'clean', colors: ['#315de0', '#171e32', '#edf0f7'] },
  { id: 'archive', name: 'Archive', he: 'ארכיון', description: 'Collage · Ink blue · Serif', descriptionHe: 'קולאז׳ · כחול דיו · סריף', layout: 'maximalist', palette: 'archive-blue', font: 'editorial', colors: ['#205a7b', '#22292b', '#e9dfc6'] },
  { id: 'voltage', name: 'Voltage', he: 'וולטאז׳', description: 'Collage · Teal & lime · Bold', descriptionHe: 'קולאז׳ · טורקיז וליים · מודגש', layout: 'maximalist', palette: 'acid-tide', font: 'original', colors: ['#00bcc8', '#d0ff00', '#073438'] },
  { id: 'press', name: 'Press', he: 'פרס', description: 'Collage · Pink & gold · Mono', descriptionHe: 'קולאז׳ · ורוד וזהב · טכני', layout: 'maximalist', palette: 'poster-pink', font: 'technical', colors: ['#b43979', '#edce53', '#30252c'] },
  { id: 'document', name: 'Document', he: 'מסמך', description: 'Plain HTML · B&W · Sans', descriptionHe: 'מסמך פשוט · שחור־לבן · סנס', layout: 'document', palette: 'monochrome', font: 'document', colors: ['#000000', '#666666', '#ffffff'] },
] as const;

type PresetId = typeof appearancePresets[number]['id'];
type Preset = typeof appearancePresets[number];
const key = 'isaaac-preview-preset';
const changeEvent = 'isaaac-preset-change';
const getServerPreset = (): PresetId => 'studio';
const getSavedPreset = (): PresetId => {
  try {
    const saved = localStorage.getItem(key);
    const match = appearancePresets.find((preset) => preset.id === saved);
    if (match) return match.id;
    const legacyLayout = localStorage.getItem('isaaac-preview-style') === 'maximalist' ? 'maximalist' : 'classic';
    const legacyPalette = localStorage.getItem('isaaac-preview-theme');
    return appearancePresets.find((preset) => preset.layout === legacyLayout && preset.palette === legacyPalette)?.id ?? (legacyLayout === 'maximalist' ? 'archive' : 'studio');
  } catch { return 'studio'; }
};
const subscribe = (notify: () => void) => {
  window.addEventListener('storage', notify);
  window.addEventListener(changeEvent, notify);
  return () => {
    window.removeEventListener('storage', notify);
    window.removeEventListener(changeEvent, notify);
  };
};
const AppearanceContext = createContext<{ preset: Preset; choose: (id: PresetId) => void }>({ preset: appearancePresets[0], choose: () => {} });

export function StyleModeProvider({ children }: { children: ReactNode }) {
  const saved = useSyncExternalStore(subscribe, getSavedPreset, getServerPreset);
  const [fallback, setFallback] = useState<PresetId | null>(null);
  const preset = appearancePresets.find((option) => option.id === (fallback ?? saved)) ?? appearancePresets[0];

  useEffect(() => {
    Object.assign(document.documentElement.dataset, { preset: preset.id, style: preset.layout, theme: preset.palette, font: preset.font });
  }, [preset]);

  const choose = (id: PresetId) => {
    try {
      localStorage.setItem(key, id);
      setFallback(null);
      window.dispatchEvent(new Event(changeEvent));
    } catch { setFallback(id); }
  };

  return <AppearanceContext.Provider value={{ preset, choose }}>{children}</AppearanceContext.Provider>;
}

export function useAppearance() {
  return useContext(AppearanceContext);
}

export function HomePresentation({ classic, maximalist, documentView }: { classic: ReactNode; maximalist: ReactNode; documentView: ReactNode }) {
  const { preset } = useAppearance();
  if (preset.layout === 'document') return documentView;
  return preset.layout === 'maximalist' ? maximalist : classic;
}

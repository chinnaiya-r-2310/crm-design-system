import reference from './tokens/reference-foundations.json';

export const crmThemes = reference.themes.themes;
export const crmModes = reference.themes.modes;

/** Apply the reference's html attribute contract; return a cleanup for embedding. */
export function applyCrmTheme(theme: string, mode: string, element: HTMLElement = document.documentElement) {
  if (!crmThemes.some(item => item.id === theme)) throw new Error(`Unknown CRM theme: ${theme}`);
  if (!crmModes.includes(mode)) throw new Error(`Unknown CRM mode: ${mode}`);
  const previous = { theme: element.getAttribute('data-theme'), mode: element.getAttribute('data-mode') };
  element.setAttribute('data-theme', theme);
  element.setAttribute('data-mode', mode);
  return () => {
    for (const [key, value] of Object.entries(previous)) {
      if (value === null) element.removeAttribute(`data-${key}`);
      else element.setAttribute(`data-${key}`, value);
    }
  };
}

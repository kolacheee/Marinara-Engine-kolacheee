// "Story settings" and "Edit plan" on the full DM screen open this panel on its settings, whether the panel is
// already showing or opens with the window.
export const gameDmSettingsAsk = { asked: false, listeners: new Set<() => void>() };

export function askGameDmSettings() {
  gameDmSettingsAsk.asked = true;
  gameDmSettingsAsk.listeners.forEach((listener) => listener());
}

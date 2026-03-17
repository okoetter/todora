import type { AppSettings, DueDateFormat } from "../types/settings";

const APP_SETTINGS_STORAGE_KEY = "todora.app-settings";

function isDueDateFormat(value: unknown): value is DueDateFormat {
  return value === "iso" || value === "locale" || value === "long";
}

export function createDefaultAppSettings(): AppSettings {
  return {
    dueDateFormat: "locale"
  };
}

export function loadAppSettings(): AppSettings {
  if (typeof window === "undefined") return createDefaultAppSettings();

  const rawValue = window.localStorage.getItem(APP_SETTINGS_STORAGE_KEY);

  if (!rawValue) return createDefaultAppSettings();

  try {
    const parsedValue = JSON.parse(rawValue) as Partial<AppSettings>;

    return {
      dueDateFormat:
        isDueDateFormat(parsedValue.dueDateFormat) ?
          parsedValue.dueDateFormat
        : createDefaultAppSettings().dueDateFormat
    };
  } catch {
    return createDefaultAppSettings();
  }
}

export function saveAppSettings(settings: AppSettings): void {
  if (typeof window === "undefined") return;

  window.localStorage.setItem(APP_SETTINGS_STORAGE_KEY, JSON.stringify(settings));
}

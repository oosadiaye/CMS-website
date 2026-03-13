import { useEffect, useState } from "react";
import { api } from "@/lib/api";

let cachedSettings: Record<string, string> | null = null;
let fetchPromise: Promise<Record<string, string>> | null = null;

function fetchSettings(): Promise<Record<string, string>> {
  if (cachedSettings) return Promise.resolve(cachedSettings);
  if (fetchPromise) return fetchPromise;

  fetchPromise = api<Record<string, string>>("/settings").then((data) => {
    cachedSettings = data;
    fetchPromise = null;
    return data;
  });

  return fetchPromise;
}

export function useSettings() {
  const [settings, setSettings] = useState<Record<string, string>>(cachedSettings || {});
  const [loading, setLoading] = useState(!cachedSettings);

  useEffect(() => {
    fetchSettings().then((data) => {
      setSettings(data);
      setLoading(false);
    });
  }, []);

  return { settings, loading };
}

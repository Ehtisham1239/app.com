// Only the public Supabase key formats may enter a browser bundle.
export function isBrowserSupabaseKey(key) {
  if (typeof key !== "string") return false;
  if (/^sb_publishable_[A-Za-z0-9_-]+$/.test(key)) return true;

  const parts = key.split(".");
  if (parts.length !== 3 || !parts.every((part) => /^[A-Za-z0-9_-]+$/.test(part))) return false;
  try {
    const payload = atob(parts[1].replaceAll("-", "+").replaceAll("_", "/"));
    return JSON.parse(payload)?.role === "anon";
  } catch {
    return false;
  }
}

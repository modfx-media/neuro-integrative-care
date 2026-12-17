/** Empty CMS values fall back to the designed default. A filled value replaces that field only. */
export function isEmptyCms(value: unknown): boolean {
  if (value == null) return true;
  if (typeof value === "string") return value.trim() === "";
  if (typeof value === "number" || typeof value === "boolean") return false;
  if (Array.isArray(value)) return value.length === 0 || value.every(isEmptyCms);
  if (typeof value === "object") {
    return Object.values(value as Record<string, unknown>).every(isEmptyCms);
  }
  return false;
}

/** Payload array rows are `{ id, value }` for a string list and `{ id, ...fields }` otherwise. */
export function unwrapCms(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(unwrapCms);
  if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    const keys = Object.keys(record).filter((key) => key !== "id");
    if (keys.length === 1 && keys[0] === "value") return record.value ?? "";
    const next: Record<string, unknown> = {};
    for (const key of keys) next[key] = unwrapCms(record[key]);
    return next;
  }
  return value;
}

/** Inverse of unwrapCms, so an export can be imported into Payload array fields. */
export function wrapCms(value: unknown): unknown {
  if (Array.isArray(value)) {
    if (value.every((item) => typeof item === "string")) {
      return value.map((item) => ({ value: item }));
    }
    return value.map(wrapCms);
  }
  if (value && typeof value === "object") {
    const next: Record<string, unknown> = {};
    for (const [key, nested] of Object.entries(value as Record<string, unknown>)) {
      next[key] = wrapCms(nested);
    }
    return next;
  }
  return value;
}

export function deepMerge<T>(defaults: T, override: unknown): T {
  if (isEmptyCms(override)) return defaults;

  if (Array.isArray(defaults)) {
    if (!Array.isArray(override)) return defaults;
    const length = Math.max(defaults.length, override.length);
    const merged = [];
    for (let index = 0; index < length; index += 1) {
      const fallback = defaults[index];
      const next = override[index];
      if (next === undefined || isEmptyCms(next)) {
        if (fallback !== undefined) merged.push(fallback);
        continue;
      }
      if (fallback === undefined) {
        merged.push(next);
        continue;
      }
      merged.push(deepMerge(fallback, next));
    }
    return merged as T;
  }

  if (defaults && typeof defaults === "object") {
    if (!override || typeof override !== "object" || Array.isArray(override)) return defaults;
    const source = override as Record<string, unknown>;
    const merged: Record<string, unknown> = { ...(defaults as Record<string, unknown>) };
    for (const key of Object.keys(defaults as Record<string, unknown>)) {
      if (key in source) merged[key] = deepMerge((defaults as Record<string, unknown>)[key], source[key]);
    }
    return merged as T;
  }

  return override as T;
}

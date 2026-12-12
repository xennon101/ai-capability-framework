/** Scan each edge once, preserving separators inside the identifier. */
export function trimIdentifier(
  value: string,
  separators: "_" | "-" | "." | "._",
  edges: "both" | "end" = "both"
): string {
  let start = 0;
  let end = value.length;
  if (edges === "both") {
    while (start < end && separators.includes(value.charAt(start))) start++;
  }
  while (end > start && separators.includes(value.charAt(end - 1))) end--;
  return value.slice(start, end);
}

/** Replay and security cases trim underscores before dots, in that order. */
export function normalizeCaseIdentifier(value: string): string {
  const normalized = value.toLowerCase().replace(/[^a-z0-9.]+/g, "_").replace(/\.+/g, ".");
  return trimIdentifier(trimIdentifier(normalized, "_"), ".");
}

export function normalizeDatasetIdentifier(value: string): string {
  const normalized = value.toLowerCase().replace(/[^a-z0-9.]+/g, "_").replace(/^[^a-z]+/, "eval_");
  return trimIdentifier(normalized, "._", "end");
}

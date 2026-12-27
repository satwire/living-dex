// Prefix because all sites on the same address share the storage
export const PREFIX = 'living-dex-';

/** Caught numbers of a game in this browser. */
export function load(game) {
  const text = localStorage.getItem(PREFIX + game);
  try {
    const saved = JSON.parse(text);
    return Array.isArray(saved) ? saved.filter(Number.isInteger) : [];
  } catch {
    // Damaged data counts as empty
    return [];
  }
}

/** Mark or unmark numbers of a game. */
export function save(game, numbers, caught) {
  // Read again because another tab can have changed it
  const saved = new Set(load(game));
  for (const no of numbers) {
    if (caught) saved.add(no);
    else saved.delete(no);
  }
  localStorage.setItem(PREFIX + game, JSON.stringify([...saved]));
}

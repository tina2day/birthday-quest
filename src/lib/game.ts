export const STORAGE_KEY = 'birthday-quest-progress-v1';
export function isUnlocked<T extends string>(ids: readonly T[], done: readonly T[], id: T) {
  const index = ids.indexOf(id);
  return index >= 0 && ids.slice(0, index).every(previous => done.includes(previous));
}
export function completeLevel<T extends string>(ids: readonly T[], done: readonly T[], id: T): T[] {
  return isUnlocked(ids, done, id) && !done.includes(id) ? [...done, id] : [...done];
}
export function sanitizeProgress<T extends string>(ids: readonly T[], value: unknown): T[] {
  if (!Array.isArray(value)) return [];
  const result: T[] = [];
  for (const id of ids) { if (!value.includes(id)) break; result.push(id); }
  return result;
}
export function swapTiles(tiles: readonly number[], a: number, b: number) {
  const copy = [...tiles];
  if (a >= 0 && b >= 0 && a < copy.length && b < copy.length) [copy[a], copy[b]] = [copy[b], copy[a]];
  return copy;
}
export function isSolved(tiles: readonly number[]) { return tiles.length > 0 && tiles.every((tile, i) => tile === i); }
export function shuffleTiles(size = 9, random = Math.random) {
  const tiles = Array.from({ length: size }, (_, i) => i);
  for (let i = size - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [tiles[i], tiles[j]] = [tiles[j], tiles[i]]; }
  return size > 1 && isSolved(tiles) ? swapTiles(tiles, 0, 1) : tiles;
}

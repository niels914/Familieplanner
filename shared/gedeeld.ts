/**
 * Wat vanaf een telefoon naar de planner is gedeeld (via het deelmenu) en nog
 * uitgelezen moet worden. Het staat klaar tot iemand het uitleest of weghaalt,
 * en verdwijnt anders na een week vanzelf.
 */

export type SharedKind = 'image' | 'pdf' | 'text';

export interface SharedItem {
  id: string;
  kind: SharedKind;
  /** Bij een bestand: de extensie waaronder het is bewaard. */
  ext?: SharedExt;
  /** Bij tekst: de tekst zelf. */
  text?: string;
  /** ISO. */
  createdAt: string;
}

/** Een telefoon die mag delen. De sleutel zelf wordt alleen bij het aanmaken één keer getoond. */
export interface ShareKeyInfo {
  id: string;
  label: string;
  createdAt: string;
}

export const SHARED_TYPES = {
  jpg: 'image/jpeg',
  png: 'image/png',
  heic: 'image/heic',
  webp: 'image/webp',
  pdf: 'application/pdf',
} as const;
export type SharedExt = keyof typeof SHARED_TYPES;

/** Zoveel foto's en pdf's gaan er hoogstens in één keer mee met uitlezen. */
export const MAX_READ_FILES = 3;

/** Na zoveel dagen verdwijnt wat niemand heeft uitgelezen. */
export const SHARED_KEEP_DAYS = 7;

/** Binnen zoveel tijd na elkaar gedeeld hoort bij elkaar, zoals twee schermafbeeldingen van één mail. */
const SAME_BATCH_MS = 60_000;

/** Wat kort na elkaar is gedeeld bij elkaar, de nieuwste stapel eerst. */
export function groupShared(items: SharedItem[]): SharedItem[][] {
  const groups: SharedItem[][] = [];
  for (const item of [...items].sort((a, b) => a.createdAt.localeCompare(b.createdAt))) {
    const group = groups[groups.length - 1];
    const last = group?.[group.length - 1];
    const fits =
      last &&
      Date.parse(item.createdAt) - Date.parse(last.createdAt) <= SAME_BATCH_MS &&
      group.length < MAX_READ_FILES;
    if (fits) group.push(item);
    else groups.push([item]);
  }
  return groups.reverse();
}

/** 'Een foto', '2 foto’s', 'Een foto en een pdf'. */
export function describeShared(items: SharedItem[]): string {
  const count = (kind: SharedKind) => items.filter((i) => i.kind === kind).length;
  const part = (n: number, one: string, more: string) => (n === 0 ? [] : [n === 1 ? one : `${n} ${more}`]);
  const text = [
    ...part(count('image'), 'een foto', 'foto’s'),
    ...part(count('pdf'), 'een pdf', 'pdf’s'),
    ...part(count('text'), 'een tekst', 'teksten'),
  ].join(' en ');
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Wat er na `SHARED_KEEP_DAYS` dagen nog ligt gaat weg. */
export const freshShared = (items: SharedItem[], now: string): SharedItem[] =>
  items.filter((i) => Date.parse(now) - Date.parse(i.createdAt) < SHARED_KEEP_DAYS * 86400000);

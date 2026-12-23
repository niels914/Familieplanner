/**
 * Bestanden bij bonnetjes: welke namen mogen, wat er werkelijk in zit, en wat er na een tijd
 * opgeruimd kan worden. Gewone functies zonder opslag, zodat ze te testen zijn.
 *
 * In de opslag heet een bestand `<bonnetje-id>/<bestand-id>.jpg` (de foto), `….t.jpg` (de
 * miniatuur) of `….pdf`. De app uploadt eerst de bestanden en bewaart daarna pas het bonnetje.
 */

import type { SharedItem } from '../../shared/gedeeld';
import type { Receipt } from '../../shared/types';
import { SHARED_DIR, sharedPath } from './gedeeld';

/** Een foto of pdf mag hoogstens zo groot zijn. De app verkleint foto's ruim daaronder. */
export const MAX_FILE_BYTES = 5 * 1024 * 1024;

/** Hoe lang een bestand zonder bonnetje blijft staan voordat het wordt gewist. */
export const GRACE_DAYS = 30;

/** Wat gedeeld was en is uitgelezen of weggehaald, gaat al na een dag weg. */
const SHARED_GRACE_DAYS = 1;

const ID = /^[A-Za-z0-9-]{8,64}$/;
const NAME = /^([A-Za-z0-9-]{8,64})(\.t)?\.(jpg|pdf)$/;

/** Het pad in de opslag, of null als id of naam niet deugen. Dat houdt een vreemd pad buiten de deur. */
export function receiptFilePath(receiptId: string, name: string): string | null {
  const m = NAME.exec(name);
  if (!ID.test(receiptId) || !m) return null;
  // Een miniatuur is altijd een foto.
  if (m[2] && m[3] !== 'jpg') return null;
  return `${receiptId}/${name}`;
}

export function contentTypeFor(name: string): string {
  return name.endsWith('.pdf') ? 'application/pdf' : 'image/jpeg';
}

/** Zit er in de bytes wat de naam belooft? Een jpg begint met FF D8 FF, een pdf met %PDF. */
export function looksLikeFile(bytes: Uint8Array, name: string): boolean {
  if (name.endsWith('.pdf')) {
    return bytes.length > 4 && bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46;
  }
  return bytes.length > 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
}

export interface StoredFile {
  path: string;
  /** ISO. */
  createdAt: string;
}

/**
 * Welke bestanden horen bij niets meer? Wat bij een bestaand bonnetje hoort (ook de miniatuur) blijft.
 * Een bestand zonder bonnetje, bijvoorbeeld na verwijderen of een afgebroken upload, gaat pas weg
 * na 30 dagen, zodat "Ongedaan maken" en een upload die nog loopt nooit iets kwijtraken. Voor wat
 * vanaf een telefoon is gedeeld is dat een dag: dat is na het uitlezen niet meer nodig.
 */
export function orphanPaths(files: StoredFile[], receipts: Receipt[], inbox: SharedItem[], now: string): string[] {
  const gebruikt = new Set<string>();
  for (const r of receipts) {
    for (const f of r.files) {
      const ext = f.kind === 'pdf' ? 'pdf' : 'jpg';
      gebruikt.add(`${r.id}/${f.id}.${ext}`);
      if (f.thumb) gebruikt.add(`${r.id}/${f.id}.t.jpg`);
    }
  }
  for (const i of inbox) {
    const path = i.ext && sharedPath(i.id, i.ext);
    if (path) gebruikt.add(path);
  }
  const oud = (f: StoredFile) => {
    const dagen = f.path.startsWith(`${SHARED_DIR}/`) ? SHARED_GRACE_DAYS : GRACE_DAYS;
    return Date.parse(f.createdAt) < Date.parse(now) - dagen * 86400000;
  };
  return files.filter((f) => !gebruikt.has(f.path) && oud(f)).map((f) => f.path);
}

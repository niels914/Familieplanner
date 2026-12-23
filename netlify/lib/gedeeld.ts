/**
 * Delen vanaf de iPhone. Een webapp kan op de iPhone niet zelf in het deelmenu staan; een
 * Opdracht (Shortcuts) kan dat wel. Die stuurt het bestand of de tekst hierheen, met een
 * eigen sleutel per telefoon. Met die sleutel kun je alleen iets klaarzetten: niets lezen,
 * niets wijzigen. We bewaren er alleen een hash van.
 */

import { createHash, randomBytes } from 'node:crypto';
import { SHARED_TYPES, type SharedExt, type SharedKind } from '../../shared/gedeeld';
import { MAX_TEXT } from './lezen';

/**
 * Netlify laat per verzoek hoogstens 6 MB door en telt een bestand als base64,
 * dus 4,5 MB is de echte grens. Een pdf moet daarna ook nog door de uitleesgrens van 4 MB.
 */
export const MAX_SHARE_BYTES = 4.5 * 1024 * 1024;
export const MAX_SHARE_PDF_BYTES = 4 * 1024 * 1024;
/** Zoveel mag er hoogstens tegelijk klaarstaan, en zoveel telefoons mogen er delen. */
export const MAX_WAITING = 20;
export const MAX_KEYS = 6;

export interface ShareKey {
  id: string;
  /** SHA-256 van de sleutel. */
  hash: string;
  label: string;
  /** Het push-abonnement van deze telefoon, voor de melding dat het klaarstaat. */
  endpoint?: string;
  createdAt: string;
}

export const newShareKey = () => `fp_${randomBytes(24).toString('base64url')}`;
export const hashShareKey = (key: string) => createHash('sha256').update(key).digest('hex');

/** Welke telefoon hoort bij deze `Authorization: Bearer …`-kop? */
export function findShareKey(header: string | null, keys: ShareKey[]): ShareKey | undefined {
  const key = /^Bearer\s+(fp_[A-Za-z0-9_-]{20,})\s*$/i.exec(header ?? '')?.[1];
  if (!key) return undefined;
  const hash = hashShareKey(key);
  return keys.find((k) => k.hash === hash);
}

const ID = /^[A-Za-z0-9-]{8,64}$/;

/** De map in de opslag. Korter dan een bonnetje-id mag zijn, dus nooit met een bonnetje te verwarren. */
export const SHARED_DIR = 'gedeeld';
export const sharedPath = (id: string, ext: SharedExt): string | null =>
  ID.test(id) && Object.hasOwn(SHARED_TYPES, ext) ? `${SHARED_DIR}/${id}.${ext}` : null;

const starts = (bytes: Uint8Array, ...head: number[]) => head.every((b, i) => bytes[i] === b);
const ascii = (bytes: Uint8Array, from: number, to: number) => String.fromCharCode(...bytes.subarray(from, to));

export type Received = { kind: Exclude<SharedKind, 'text'>; ext: SharedExt } | { kind: 'text'; text: string };

/** Wat is er binnengekomen? Kijkt naar de inhoud zelf, niet naar wat de telefoon erover zegt. */
export function recognise(bytes: Uint8Array): Received | null {
  if (starts(bytes, 0xff, 0xd8, 0xff)) return { kind: 'image', ext: 'jpg' };
  if (starts(bytes, 0x89, 0x50, 0x4e, 0x47)) return { kind: 'image', ext: 'png' };
  if (ascii(bytes, 0, 4) === '%PDF') return { kind: 'pdf', ext: 'pdf' };
  if (ascii(bytes, 0, 4) === 'RIFF' && ascii(bytes, 8, 12) === 'WEBP') return { kind: 'image', ext: 'webp' };
  if (ascii(bytes, 4, 8) === 'ftyp' && /^(hei|hev|mif1|msf1)/.test(ascii(bytes, 8, 12))) return { kind: 'image', ext: 'heic' };

  // Opgemaakte tekst (rtf) is als platte tekst onleesbaar.
  if (ascii(bytes, 0, 5) === '{\\rtf') return null;
  try {
    const text = new TextDecoder('utf-8', { fatal: true }).decode(bytes).trim().slice(0, MAX_TEXT);
    // Een nulteken komt in tekst niet voor; dan is het een ander soort bestand.
    return text && !text.includes('\0') ? { kind: 'text', text } : null;
  } catch {
    return null;
  }
}

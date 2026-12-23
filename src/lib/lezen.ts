import type { ReadResult } from '../../shared/lezen';
import { SHARED_TYPES, type SharedItem } from '../../shared/gedeeld';
import { prepareFile, type PreparedFile } from './image';
import { api } from './api';

/** Een foto of pdf als base64, zonder 'data:'-voorvoegsel, zoals de server het verwacht. */
async function toBase64(blob: Blob): Promise<string> {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let binary = '';
  // In stukken, anders loopt String.fromCharCode vast op een grote foto.
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return btoa(binary);
}

/** Laat de server foto's, pdf's of tekst uitlezen. Er wordt niets bewaard. */
export async function readInput(text: string, files: PreparedFile[]): Promise<ReadResult> {
  const encode = (kind: PreparedFile['kind']) =>
    Promise.all(files.filter((f) => f.kind === kind).map((f) => toBase64(f.blob)));
  const [images, pdfs] = await Promise.all([encode('image'), encode('pdf')]);
  return api.post<ReadResult>('read', { text: text.trim() || undefined, images, pdfs });
}

/** Haalt op wat vanaf een telefoon is gedeeld en maakt er hetzelfde van als een zelf gekozen bestand. */
export async function loadShared(item: SharedItem): Promise<PreparedFile> {
  const res = await fetch(`/api/inbox/${item.id}`, { credentials: 'same-origin' }).catch(() => null);
  if (!res?.ok || !item.ext) throw new Error('Wat je deelde kon niet opgehaald worden. Probeer het nog eens.');
  return prepareFile(new File([await res.blob()], `gedeeld.${item.ext}`, { type: SHARED_TYPES[item.ext] }));
}

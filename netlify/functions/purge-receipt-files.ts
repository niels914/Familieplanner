import type { Config } from '@netlify/functions';
import { freshShared, type SharedItem } from '../../shared/gedeeld';
import type { Receipt } from '../../shared/types';
import { listFiles, removeFiles } from '../lib/files';
import { orphanPaths } from '../lib/receipt-files';
import { read, update } from '../lib/store';

/**
 * Elke nacht: bestanden van bonnetjes die er niet meer zijn, na 30 dagen echt wissen. Zo kan
 * "Ongedaan maken" na een verwijdering altijd, en blijft er geen rommel liggen van een upload
 * die nooit is afgemaakt. Wat vanaf een telefoon is gedeeld gaat sneller weg: na het uitlezen
 * binnen twee dagen, en als niemand er iets mee doet na een week.
 */
export default async function handler(): Promise<Response> {
  const receipts = await read<Receipt[]>('receipts');
  const now = new Date().toISOString();
  const inbox = await update<SharedItem[]>('inbox', (list) => freshShared(list, now));
  const files = await listFiles();
  const weg = orphanPaths(files, receipts, inbox, now);
  await removeFiles(weg);

  console.log('[bonnetjes]', `${weg.length} los bestand(en) gewist, ${files.length - weg.length} bewaard`);
  return new Response(JSON.stringify({ gewist: weg.length, bewaard: files.length - weg.length }), {
    headers: { 'content-type': 'application/json' },
  });
}

export const config: Config = { schedule: '30 3 * * *' };

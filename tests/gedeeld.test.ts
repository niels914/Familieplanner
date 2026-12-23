/** Controleert delen vanaf de iPhone: herkennen wat er binnenkomt, de sleutels en het groeperen. */
import { describeShared, freshShared, groupShared, type SharedItem } from '../shared/gedeeld';
import { findShareKey, hashShareKey, newShareKey, recognise, sharedPath, type ShareKey } from '../netlify/lib/gedeeld';
import { check, report } from './helpers';

const bytes = (...delen: Array<string | number[]>) =>
  new Uint8Array(Buffer.concat(delen.map((d) => (typeof d === 'string' ? Buffer.from(d, 'utf8') : Buffer.from(d)))));

// ---------------------------------------------------------------- herkennen
check('jpg', recognise(bytes([0xff, 0xd8, 0xff, 0xe0])), { kind: 'image', ext: 'jpg' });
check('png (schermafbeelding)', recognise(bytes([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a])), { kind: 'image', ext: 'png' });
check('heic (camera van de iPhone)', recognise(bytes([0, 0, 0, 0x24], 'ftypheic', [0, 0, 0, 0])), { kind: 'image', ext: 'heic' });
check('webp', recognise(bytes('RIFF', [1, 2, 3, 4], 'WEBPVP8 ')), { kind: 'image', ext: 'webp' });
check('pdf', recognise(bytes('%PDF-1.7\n')), { kind: 'pdf', ext: 'pdf' });
check('tekst', recognise(bytes('  Zwemles met Amélie €5\n')), { kind: 'text', text: 'Zwemles met Amélie €5' });
check('lange tekst wordt afgekapt', (recognise(bytes('a'.repeat(50000))) as { text: string }).text.length, 20000);
check('een filmpje niet', recognise(bytes([0, 0, 0, 0x18], 'ftypmp42', [0, 0, 0, 0])), null);
check('een zip niet', recognise(bytes('PK', [3, 4, 0, 0, 0xff, 0xfe])), null);
check('opgemaakte tekst (rtf) niet', recognise(bytes('{\\rtf1\\ansi Hallo}')), null);
check('alleen spaties niet', recognise(bytes('   \n ')), null);

// ---------------------------------------------------------------- sleutels
const sleutel = newShareKey();
const bekend: ShareKey[] = [{ id: 'a', hash: hashShareKey(sleutel), label: 'iPhone', createdAt: '' }];
check('een sleutel is lang en steeds anders', [sleutel.length > 30, sleutel === newShareKey()], [true, false]);
check('de juiste sleutel', findShareKey(`Bearer ${sleutel}`, bekend)?.id, 'a');
check('een andere sleutel', findShareKey(`Bearer ${newShareKey()}`, bekend), undefined);
check('zonder Bearer', findShareKey(sleutel, bekend), undefined);
check('geen kop', findShareKey(null, bekend), undefined);
check('de hash zelf is geen sleutel', findShareKey(`Bearer ${bekend[0].hash}`, bekend), undefined);
check('pad in de opslag', sharedPath('3f2b8c1e-9a7d', 'png'), 'gedeeld/3f2b8c1e-9a7d.png');
check('een vreemd id geeft geen pad', sharedPath('../../geheim', 'png'), null);
check('een vreemde extensie ook niet', sharedPath('3f2b8c1e-9a7d', 'constructor' as 'png'), null);

// ---------------------------------------------------------------- groeperen
const op = (id: string, sec: number, kind: SharedItem['kind'] = 'image'): SharedItem => ({
  id,
  kind,
  createdAt: new Date(Date.parse('2026-12-01T10:00:00Z') + sec * 1000).toISOString(),
});
const ids = (g: SharedItem[][]) => g.map((x) => x.map((i) => i.id).join(''));
check('niets', groupShared([]), []);
check('kort na elkaar hoort bij elkaar', ids(groupShared([op('b', 20), op('a', 0)])), ['ab']);
check('later is een eigen stapel, nieuwste eerst', ids(groupShared([op('a', 0), op('b', 300)])), ['b', 'a']);
check('hoogstens drie per keer', ids(groupShared([op('a', 0), op('b', 1), op('c', 2), op('d', 3)])), ['d', 'abc']);
check('omschrijving', [describeShared([op('a', 0)]), describeShared([op('a', 0), op('b', 1)]), describeShared([op('a', 0), op('b', 1, 'pdf')]), describeShared([op('a', 0, 'text')])], ['Een foto', '2 foto’s', 'Een foto en een pdf', 'Een tekst']);
check('na een week is het weg', freshShared([op('a', 0), op('b', 3 * 86400)], '2026-12-08T10:00:01Z').map((i) => i.id), ['b']);

report('delen');

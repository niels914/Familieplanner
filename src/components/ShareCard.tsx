/**
 * Instellingen: delen vanaf de iPhone. Een webapp kan op de iPhone niet zelf in het deelmenu
 * staan, dus je maakt één keer een Opdracht. Die krijgt een eigen sleutel, die hier één keer
 * te zien is en waarmee je alleen iets kunt klaarzetten.
 */

import { useEffect, useState } from 'react';
import type { ShareKeyInfo } from '../../shared/gedeeld';
import { api } from '../lib/api';
import { currentSubscription } from '../lib/push';
import { useStore } from '../lib/store';

type Reply = { keys: ShareKeyInfo[]; key?: string };

export function ShareCard({ deviceLabel }: { deviceLabel: string }) {
  const { setNotice } = useStore();
  const [keys, setKeys] = useState<ShareKeyInfo[] | null>(null);
  const [key, setKey] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api.get<Reply>('share-keys').then((r) => setKeys(r.keys), () => setKeys(null));
  }, []);

  const run = async (request: () => Promise<Reply>) => {
    setBusy(true);
    try {
      const r = await request();
      setKeys(r.keys);
      setKey(r.key ?? null);
    } catch (err) {
      setNotice((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const create = () =>
    run(async () => {
      const sub = await currentSubscription().catch(() => null);
      return api.post<Reply>('share-keys', { label: deviceLabel, endpoint: sub?.endpoint });
    });

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setNotice('Gekopieerd.');
    } catch {
      setNotice('Kopiëren lukte niet. Houd de tekst ingedrukt om hem te kopiëren.');
    }
  };

  const copyLine = (label: string, value: string) => (
    <span className="copyline">
      <code>{value}</code>
      <button type="button" className="btn btn--sm" onClick={() => void copy(value)} aria-label={`${label} kopiëren`}>
        Kopieer
      </button>
    </span>
  );

  return (
    <div className="card card--pad stack stack--sm" id="delen">
      <strong>Delen vanaf de iPhone</strong>
      <p className="small muted">
        Stuur een schermafbeelding, foto, pdf of stuk tekst via het deelmenu naar de planner. Het staat dan klaar op
        Vandaag om uit te lezen, en verdwijnt na een week als je er niets mee doet. Je stelt het per telefoon één keer in.
      </p>

      {keys?.map((k) => (
        <div key={k.id} className="row row--between">
          <span className="small">
            <b>{k.label}</b> <span className="muted">sinds {new Date(k.createdAt).toLocaleDateString('nl-NL')}</span>
          </span>
          <button
            className="btn btn--sm"
            disabled={busy}
            onClick={() => void run(() => api.del<Reply>(`share-keys/${k.id}`))}
            aria-label={`Deelsleutel van ${k.label} intrekken`}
          >
            Intrekken
          </button>
        </div>
      ))}

      {!key ? (
        <button className="btn btn--sm" onClick={() => void create()} disabled={busy}>
          {keys && keys.length > 0 ? 'Nog een telefoon instellen' : 'Instellen op deze telefoon'}
        </button>
      ) : (
        <>
          <p className="banner banner--info">
            Laat dit scherm open tot je klaar bent: de sleutel is maar één keer te zien.
          </p>
          <ol className="steps small">
            <li>
              Open de app <b>Opdrachten</b>, tik op <b>+</b> en noem de opdracht <b>Planner</b>.
            </li>
            <li>
              Open de info van de opdracht (de i) en zet <b>Toon in deelpaneel</b> aan. Laat bij wat hij ontvangt alleen{' '}
              <b>Afbeeldingen</b>, <b>Pdf’s</b> en <b>Tekst</b> aan staan.
            </li>
            <li>
              Voeg de taak <b>Herhaal met elk</b> toe, met de <b>opdrachtinvoer</b> als onderdelen. Zo kun je meer foto’s
              tegelijk delen.
            </li>
            <li>
              Zet daarbinnen de taak <b>Haal inhoud van URL op</b>, met als URL:
              {copyLine('Adres', `${window.location.origin}/api/share`)}
            </li>
            <li>
              Klap die taak open en zet de <b>methode</b> op <b>POST</b>. Voeg een <b>koptekst</b> (header) toe met als naam{' '}
              <code>Authorization</code> en als waarde:
              {copyLine('Sleutel', `Bearer ${key}`)}
            </li>
            <li>
              Zet de <b>hoofdtekst</b> (body) van het verzoek op <b>Bestand</b> en kies als bestand het{' '}
              <b>herhaalonderdeel</b>.
            </li>
            <li>
              Voeg na de herhaling <b>Toon melding</b> toe met de <b>herhaalresultaten</b>. Dan zie je of het gelukt is.
            </li>
          </ol>
          <p className="small muted">
            De eerste keer vraagt de iPhone of de opdracht verbinding mag maken met de planner. Kies <b>Sta altijd toe</b>.
            Heeft iemand anders de sleutel gezien? Trek hem dan hier in.
          </p>
          <button className="btn btn--sm" onClick={() => setKey(null)}>
            Klaar met instellen
          </button>
        </>
      )}
    </div>
  );
}

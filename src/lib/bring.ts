import type { BringSuggestion } from '../../shared/suggesties';
import type { CalendarEvent } from '../../shared/types';
import { useStore } from './store';

/**
 * Het meeneem-lijstje bijwerken vanuit een lijst: afvinken, en een voorstel uit een
 * Parro-bericht overnemen of afwijzen. Overnemen en afwijzen bewaren allebei de sleutel
 * op het item, zodat een voorstel niet terugkomt als je het later zelf uit het lijstje haalt.
 */
export function useBringActions() {
  const { saveEvent } = useStore();
  const save = (event: Partial<CalendarEvent>) => void saveEvent(event).catch(() => {});

  const remember = (event: CalendarEvent, key: string) =>
    event.suggestionsOff?.includes(key) ? event.suggestionsOff : [...(event.suggestionsOff ?? []), key];

  return {
    toggle: (event: CalendarEvent, itemId: string) =>
      save({ ...event, bring: event.bring.map((b) => (b.id === itemId ? { ...b, done: !b.done } : b)) }),
    adopt: (event: CalendarEvent, s: BringSuggestion) =>
      save({
        ...event,
        bring: [...event.bring, { id: crypto.randomUUID(), text: s.text, done: false }],
        suggestionsOff: remember(event, s.key),
      }),
    dismiss: (event: CalendarEvent, s: BringSuggestion) => save({ ...event, suggestionsOff: remember(event, s.key) }),
  };
}

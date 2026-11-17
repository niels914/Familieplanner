/**
 * De keuzechips voor personen, op één plek, zodat elk formulier dezelfde namen,
 * kleuren en dieren toont.
 */

import type { ChildId, PersonId, TaskOwner } from '../../shared/types';
import { PERSON_LABEL } from '../../shared/types';
import type { ChipOption } from '../components/ChipPicker';

const chip = <T extends PersonId>(p: T): ChipOption<T> => ({
  value: p,
  label: PERSON_LABEL[p],
  ...(p === 'gezin' ? {} : { modifier: p === 'niels' || p === 'irene' ? 'ouder' : p }),
  avatar: p,
});

/** Kinderen eerst: voor agenda-items, waar het meestal over hen gaat. */
export const PERSON_CHIPS = (['matthijs', 'amelie', 'lotte', 'gezin', 'niels', 'irene'] as const).map(chip);

/** Gezin en ouders eerst: voor bonnetjes, die meestal van het huishouden zijn. */
export const HOUSEHOLD_CHIPS = (['gezin', 'niels', 'irene', 'matthijs', 'amelie', 'lotte'] as const).map(chip);

export const OWNER_CHIPS: ChipOption<TaskOwner>[] = [chip('niels'), chip('irene'), { value: 'samen', label: 'Samen afstemmen' }];

export const KID_CHIPS: ChipOption<ChildId | 'gezin'>[] = [
  { value: 'gezin', label: 'Geen kind' },
  ...(['matthijs', 'amelie', 'lotte'] as const).map(chip),
];

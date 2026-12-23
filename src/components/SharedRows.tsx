import { describeShared, groupShared } from '../../shared/gedeeld';
import { useNav } from '../lib/nav';
import { useData, useStore } from '../lib/store';
import { Icon } from './Icon';

/** Op Vandaag: wat vanaf een telefoon is gedeeld en nog uitgelezen moet worden. */
export function SharedRows() {
  const { inbox, readConfigured } = useData();
  const { dropShared } = useStore();
  const { openShared } = useNav();
  if (!readConfigured || !inbox || inbox.length === 0) return null;

  return (
    <>
      {groupShared(inbox).map((group) => {
        const what = describeShared(group);
        return (
          <div key={group[0].id} className="sharedrow">
            <button className="sharedrow__open" onClick={() => openShared(group)}>
              <Icon name="delen" size={19} />
              <span className="grow">
                <strong>{what} gedeeld</strong>
                <span className="small muted">
                  {new Date(group[0].createdAt).toLocaleString('nl-NL', { weekday: 'short', hour: '2-digit', minute: '2-digit' })}
                  {' · nog uit te lezen'}
                </span>
              </span>
              <Icon name="chevron-rechts" size={17} />
            </button>
            <button
              className="btn btn--ghost btn--sm sharedrow__no"
              aria-label={`${what} weghalen`}
              onClick={() => void dropShared(group.map((i) => i.id), true).catch(() => {})}
            >
              <Icon name="kruis" size={15} />
            </button>
          </div>
        );
      })}
    </>
  );
}

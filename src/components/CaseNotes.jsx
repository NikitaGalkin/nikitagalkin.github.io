import { useId, useRef, useState, useSyncExternalStore } from 'react';
import { defaultFocus, focusChangeEvent, focusModes, readFocus } from '../focus.js';

const labels = {
  ru: { challenge: 'Задача', action: 'Что я сделал', result: 'Результат' },
  en: { challenge: 'Challenge', action: 'What I did', result: 'Result' },
};

function CaseText({ locale, ru, en }) {
  const otherLocale = locale === 'ru' ? 'en' : 'ru';

  return (
    <span className="localized-text">
      <span>{locale === 'ru' ? ru : en}</span>
      <span className="locale-spacing" lang={otherLocale} aria-hidden="true">{otherLocale === 'ru' ? ru : en}</span>
    </span>
  );
}

function subscribeToFocus(notify) {
  window.addEventListener('popstate', notify);
  window.addEventListener(focusChangeEvent, notify);
  return () => {
    window.removeEventListener('popstate', notify);
    window.removeEventListener(focusChangeEvent, notify);
  };
}

const browserFocus = () => readFocus(window.location.search);
const serverFocus = () => defaultFocus;

export default function CaseNotes({ notes, locale, headingId }) {
  const focus = useSyncExternalStore(subscribeToFocus, browserFocus, serverFocus);
  const [selectedId, setSelected] = useState(null);
  const instance = useId();
  const tabs = useRef({});
  const order = focusModes[focus].noteOrder ?? notes.ru.map(({ id }) => id);
  const selected = order.includes(selectedId) ? selectedId : order[0];
  const russianNotes = new Map(notes.ru.map(note => [note.id, note]));
  const englishNotes = new Map(notes.en.map(note => [note.id, note]));

  function navigateTabs(event, index) {
    let target;
    switch (event.key) {
      case 'ArrowLeft':
        target = (index + order.length - 1) % order.length;
        break;
      case 'ArrowRight':
        target = (index + 1) % order.length;
        break;
      case 'Home':
        target = 0;
        break;
      case 'End':
        target = order.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    setSelected(order[target]);
    tabs.current[order[target]]?.focus();
  }

  return (
    <div className="case-notes">
      <div className="case-tabs" role="tablist" aria-labelledby={headingId}>
        {order.map((id, index) => (
          <button
            key={id}
            id={`${instance}-tab-${id}`}
            className="case-tab"
            type="button"
            role="tab"
            aria-selected={id === selected}
            aria-controls={`${instance}-panel-${id}`}
            tabIndex={id === selected ? 0 : -1}
            ref={(tab) => { tabs.current[id] = tab; }}
            onClick={() => setSelected(id)}
            onKeyDown={(event) => navigateTabs(event, index)}
          >
            <CaseText locale={locale} ru={russianNotes.get(id).label} en={englishNotes.get(id).label} />
          </button>
        ))}
      </div>
      {order.map(id => (
        <div
          key={id}
          id={`${instance}-panel-${id}`}
          className="case-note"
          role="tabpanel"
          aria-labelledby={`${instance}-tab-${id}`}
          tabIndex={0}
          hidden={id !== selected}
        >
          <dl>
            {Object.keys(labels.ru).map((field) => (
              <div key={field}>
                <dt><CaseText locale={locale} ru={labels.ru[field]} en={labels.en[field]} /></dt>
                <dd><CaseText locale={locale} ru={russianNotes.get(id)[field]} en={englishNotes.get(id)[field]} /></dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}

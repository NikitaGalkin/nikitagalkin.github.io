import { useId, useRef, useState } from 'react';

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

export default function CaseNotes({ notes, locale, headingId }) {
  const [selected, setSelected] = useState(0);
  const instance = useId();
  const tabs = useRef([]);
  const cases = notes[locale];

  function navigateTabs(event, index) {
    let target;
    switch (event.key) {
      case 'ArrowLeft':
        target = (index + cases.length - 1) % cases.length;
        break;
      case 'ArrowRight':
        target = (index + 1) % cases.length;
        break;
      case 'Home':
        target = 0;
        break;
      case 'End':
        target = cases.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    setSelected(target);
    tabs.current[target]?.focus();
  }

  return (
    <div className="case-notes">
      <div className="case-tabs" role="tablist" aria-labelledby={headingId}>
        {cases.map((note, index) => (
          <button
            key={note.label}
            id={`${instance}-tab-${index}`}
            className="case-tab"
            type="button"
            role="tab"
            aria-selected={index === selected}
            aria-controls={`${instance}-panel-${index}`}
            tabIndex={index === selected ? 0 : -1}
            ref={(tab) => { tabs.current[index] = tab; }}
            onClick={() => setSelected(index)}
            onKeyDown={(event) => navigateTabs(event, index)}
          >
            <CaseText locale={locale} ru={notes.ru[index].label} en={notes.en[index].label} />
          </button>
        ))}
      </div>
      {cases.map((note, index) => (
        <div
          key={note.label}
          id={`${instance}-panel-${index}`}
          className="case-note"
          role="tabpanel"
          aria-labelledby={`${instance}-tab-${index}`}
          tabIndex={0}
          hidden={index !== selected}
        >
          <dl>
            {Object.keys(labels.ru).map((field) => (
              <div key={field}>
                <dt><CaseText locale={locale} ru={labels.ru[field]} en={labels.en[field]} /></dt>
                <dd><CaseText locale={locale} ru={notes.ru[index][field]} en={notes.en[index][field]} /></dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}

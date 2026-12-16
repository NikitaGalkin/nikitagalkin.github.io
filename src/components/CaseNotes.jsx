import { useState } from 'react';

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

export default function CaseNotes({ notes, locale }) {
  const [selected, setSelected] = useState(0);
  const current = { ru: notes.ru[selected], en: notes.en[selected] };

  return (
    <div className="case-notes">
      <div className="case-options">
        {notes[locale].map((note, index) => (
          <button key={note.label} type="button" aria-pressed={index === selected} aria-controls="case-note" onClick={() => setSelected(index)}>
            <CaseText locale={locale} ru={notes.ru[index].label} en={notes.en[index].label} />
          </button>
        ))}
      </div>
      <div id="case-note" className="case-note" aria-live="polite">
        <h3><CaseText locale={locale} ru={current.ru.label} en={current.en.label} /></h3>
        <dl>
          {Object.keys(labels.ru).map((field) => (
            <div key={field}>
              <dt><CaseText locale={locale} ru={labels.ru[field]} en={labels.en[field]} /></dt>
              <dd><CaseText locale={locale} ru={current.ru[field]} en={current.en[field]} /></dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

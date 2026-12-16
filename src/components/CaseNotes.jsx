import { useState } from 'react';

const labels = {
  ru: { challenge: 'Задача', action: 'Что я сделал', result: 'Результат' },
  en: { challenge: 'Challenge', action: 'What I did', result: 'Result' },
};

export default function CaseNotes({ notes, locale }) {
  const [selected, setSelected] = useState(0);
  const current = notes[selected];
  const text = labels[locale];

  return (
    <div className="case-notes">
      <div className="case-options">
        {notes.map((note, index) => (
          <button key={note.label} type="button" aria-pressed={index === selected} aria-controls="case-note" onClick={() => setSelected(index)}>
            {note.label}
          </button>
        ))}
      </div>
      <div id="case-note" className="case-note" aria-live="polite">
        <h3>{current.label}</h3>
        <dl>
          {Object.entries(text).map(([field, label]) => (
            <div key={field}>
              <dt>{label}</dt>
              <dd>{current[field]}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

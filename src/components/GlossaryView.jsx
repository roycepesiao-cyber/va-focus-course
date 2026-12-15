import { useState, useMemo } from 'react';
import { UNITS, ALL_CARDS } from '../data/courseData';

const UNIT_EMOJIS = ['📥', '🎧', '⚙️', '🚀', '✨'];

export default function GlossaryView({ onGoToLesson }) {
  const [query, setQuery] = useState('');
  const [unit, setUnit] = useState('all');

  const sorted = useMemo(
    () => ALL_CARDS.slice().sort((a, b) => a.term.localeCompare(b.term)),
    [],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sorted.filter((c) => {
      if (unit !== 'all' && c.u !== Number(unit)) return false;
      if (!q) return true;
      return (
        c.term.toLowerCase().includes(q) ||
        c.def.toLowerCase().includes(q) ||
        (c.example && c.example.toLowerCase().includes(q))
      );
    });
  }, [query, unit, sorted]);

  return (
    <div className="col">
      <h2 className="view-h2 tabular">📖 Plain-English Glossary ({sorted.length} terms)</h2>
      <div className="ctrl">
        <input
          type="search"
          className="field"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search terms, tools, or examples..."
          style={{ flex: 1, minWidth: '220px' }}
          aria-label="Search glossary terms"
        />
        <select
          className="field"
          value={unit}
          onChange={(e) => setUnit(e.target.value)}
          aria-label="Filter glossary by unit"
        >
          <option value="all">All units</option>
          {UNITS.map((uName, ui) => (
            <option key={uName} value={ui}>
              {UNIT_EMOJIS[ui]} Unit {ui + 1}: {uName}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <p className="muted">No matching terms.</p>
      ) : (
        filtered.map((card) => (
          <div key={card.term} className="row">
            <div>
              <strong>
                {UNIT_EMOJIS[card.u]} {card.term}
              </strong>{' '}
              <a
                href={`#l${card.li + 1}`}
                style={{ fontSize: '0.78em', marginLeft: '6px' }}
                onClick={(e) => {
                  e.preventDefault();
                  onGoToLesson(card.li);
                }}
              >
                {card.day}
              </a>
            </div>
            <div style={{ marginTop: '4px' }}>{card.def}</div>
            {card.example && (
              <div className="muted" style={{ fontSize: '0.86em', marginTop: '4px' }}>
                <strong>Everyday example:</strong> {card.example}
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}

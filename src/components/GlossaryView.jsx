import { useState, useMemo } from 'react';
import { ALL_CARDS } from '../data/courseData';

export default function GlossaryView({ onGoToLesson }) {
  const [query, setQuery] = useState('');

  const sorted = useMemo(
    () => ALL_CARDS.slice().sort((a, b) => a.term.localeCompare(b.term)),
    [],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sorted;
    return sorted.filter(
      (c) =>
        c.term.toLowerCase().includes(q) ||
        c.def.toLowerCase().includes(q) ||
        (c.example && c.example.toLowerCase().includes(q)),
    );
  }, [query, sorted]);

  return (
    <div className="col">
      <h2 className="view-h2 tabular">Plain-English Glossary ({sorted.length} terms)</h2>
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
      </div>

      {filtered.length === 0 ? (
        <p className="muted">No matching terms.</p>
      ) : (
        filtered.map((card) => (
          <div key={card.term} className="row">
            <div>
              <strong>{card.term}</strong>{' '}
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

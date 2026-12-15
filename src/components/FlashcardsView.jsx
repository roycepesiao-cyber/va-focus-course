import { useState, useEffect, useCallback } from 'react';
import { UNITS, ALL_CARDS } from '../data/courseData';

const UNIT_EMOJIS = ['📥', '🎧', '⚙️', '🚀', '✨'];

function shuffle(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function makeDeck(uVal, onlyVal, knownMap) {
  const filtered = ALL_CARDS.filter(
    (c) =>
      (uVal === 'all' || c.u === Number(uVal)) &&
      (!onlyVal || !knownMap[c.term]),
  );
  return shuffle(filtered);
}

export default function FlashcardsView({
  known,
  onSetKnown,
  onResetKnown,
  onGoToLesson,
}) {
  const [unit, setUnit] = useState('all');
  const [onlyUnknown, setOnlyUnknown] = useState(true);
  const [deck, setDeck] = useState(() => makeDeck('all', true, known));
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const rebuildDeck = useCallback((uVal, onlyVal, knownMap) => {
    setDeck(makeDeck(uVal, onlyVal, knownMap));
    setIdx(0);
    setFlipped(false);
  }, []);

  const handleNext = useCallback(
    (isKnown) => {
      if (!deck.length) return;
      const card = deck[idx];
      if (isKnown) {
        onSetKnown(card.term, true);
        setDeck((prev) => {
          const next = prev.slice();
          next.splice(idx, 1);
          if (idx >= next.length) setIdx(0);
          return next;
        });
      } else {
        setDeck((prev) => {
          const next = prev.slice();
          const [moved] = next.splice(idx, 1);
          next.push(moved);
          if (idx >= next.length) setIdx(0);
          return next;
        });
      }
      setFlipped(false);
    },
    [deck, idx, onSetKnown],
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.matches('input, select, textarea')) return;
      if (!deck.length) return;
      if (e.key === ' ') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === 'k' || e.key === 'K') {
        handleNext(true);
      } else if (e.key === 'a' || e.key === 'A') {
        handleNext(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [deck.length, handleNext]);

  const knownCount = ALL_CARDS.filter((c) => known[c.term]).length;
  const currentCard = deck[idx];

  return (
    <div className="col">
      <h2 className="view-h2">🃏 Flashcards</h2>
      <div className="ctrl">
        <select
          className="field"
          value={unit}
          onChange={(e) => {
            const val = e.target.value;
            setUnit(val);
            rebuildDeck(val, onlyUnknown, known);
          }}
          aria-label="Filter flashcards by unit"
        >
          <option value="all">All units</option>
          {UNITS.map((uName, ui) => (
            <option key={uName} value={ui}>
              {UNIT_EMOJIS[ui]} Unit {ui + 1}: {uName}
            </option>
          ))}
        </select>

        <label style={{ fontSize: '0.88em', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          <input
            type="checkbox"
            checked={onlyUnknown}
            onChange={(e) => {
              const checked = e.target.checked;
              setOnlyUnknown(checked);
              rebuildDeck(unit, checked, known);
            }}
          />
          Only cards I do not know yet
        </label>

        <button
          type="button"
          className="tbtn"
          onClick={() => {
            onResetKnown();
            rebuildDeck(unit, onlyUnknown, {});
          }}
        >
          Reset known
        </button>
      </div>

      {!currentCard ? (
        <div className="fc-card">
          <div className="fc-def">
            🎉 No cards left in this set. Uncheck the filter or click Reset known to review again.
          </div>
        </div>
      ) : (
        <>
          <div
            className={`fc-card ${flipped ? 'back' : ''}`}
            role="button"
            tabIndex={0}
            onClick={() => setFlipped((f) => !f)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') setFlipped((f) => !f);
            }}
          >
            <div className="side-lab tabular">
              {flipped ? '💡 Meaning' : '🏷️ Term'} · {idx + 1} of {deck.length}
            </div>

            {flipped ? (
              <>
                <div className="fc-def">{currentCard.def}</div>
                {currentCard.example && (
                  <div className="fc-eg">
                    <strong>Everyday example:</strong> {currentCard.example}
                  </div>
                )}
                <div className="muted" style={{ fontSize: '0.78em', marginTop: '14px' }}>
                  From{' '}
                  <a
                    href={`#l${currentCard.li + 1}`}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onGoToLesson(currentCard.li);
                    }}
                  >
                    {currentCard.day}: {currentCard.lessonTitle}
                  </a>
                </div>
              </>
            ) : (
              <>
                <div className="fc-term">{currentCard.term}</div>
                <div className="muted" style={{ fontSize: '0.8em', marginTop: '14px' }}>
                  Click or press Space to flip
                </div>
              </>
            )}
          </div>

          <div className="fcbar">
            <button type="button" className="btn" onClick={() => handleNext(false)}>
              🔁 Again (A)
            </button>
            <button type="button" className="btn ok" onClick={() => handleNext(true)}>
              ✅ I know it (K)
            </button>
          </div>
        </>
      )}

      <div className="counts tabular">
        <span>
          Mastered: {knownCount} / {ALL_CARDS.length}
        </span>
      </div>
    </div>
  );
}

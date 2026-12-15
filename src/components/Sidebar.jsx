import { useState, useEffect, useRef } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { UNITS, LESSONS } from '../data/courseData';

const UNIT_EMOJIS = ['📥', '🎧', '⚙️', '🚀', '✨'];

export default function Sidebar({ cur, done, onSelect, mobileOpen }) {
  const [openUnits, setOpenUnits] = useState(() => ({ [LESSONS[cur].u]: true }));
  const activeItemRef = useRef(null);

  useEffect(() => {
    const activeUnit = LESSONS[cur].u;
    setOpenUnits((prev) => (prev[activeUnit] ? prev : { ...prev, [activeUnit]: true }));
  }, [cur]);

  useEffect(() => {
    if (activeItemRef.current) {
      activeItemRef.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [cur, openUnits]);

  const toggleUnit = (ui) => {
    setOpenUnits((prev) => ({ ...prev, [ui]: !prev[ui] }));
  };

  const doneCount = Object.values(done).filter(Boolean).length;

  return (
    <aside className={`side ${mobileOpen ? 'mobile-open' : ''}`} aria-label="Course outline">
      <div className="stat tabular">
        <span>
          {doneCount} of {LESSONS.length} lessons done
        </span>
        <span>⏱️ 4h/day</span>
      </div>

      {UNITS.map((unitName, ui) => {
        const ids = LESSONS.map((_, idx) => idx).filter((idx) => LESSONS[idx].u === ui);
        const unitDone = ids.filter((idx) => done[idx]).length;
        const isOpen = !!openUnits[ui];

        return (
          <div key={unitName} className="unit">
            <button
              type="button"
              className="unit-h"
              onClick={() => toggleUnit(ui)}
              aria-expanded={isOpen}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                {isOpen ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
                <span aria-hidden="true">{UNIT_EMOJIS[ui] || '📘'}</span>
                <span>
                  {ui + 1}. {unitName}
                </span>
              </span>
              <small className="tabular">
                {unitDone}/{ids.length}
              </small>
            </button>

            {isOpen && (
              <ul className="unit-list">
                {ids.map((idx) => {
                  const lesson = LESSONS[idx];
                  const isCur = idx === cur;
                  const isDone = !!done[idx];
                  return (
                    <li key={lesson.t}>
                      <button
                        ref={isCur ? activeItemRef : null}
                        type="button"
                        className={`li-btn ${isCur ? 'cur' : ''} ${isDone ? 'done' : ''}`}
                        onClick={() => onSelect(idx)}
                        aria-current={isCur ? 'page' : undefined}
                      >
                        <span className="chk" aria-hidden="true">
                          {isDone ? '✓' : ''}
                        </span>
                        <span>
                          <span className="tabular" style={{ opacity: 0.72, marginRight: '4px' }}>
                            {lesson.day}:
                          </span>
                          {lesson.t}
                        </span>
                        {lesson.isOptional && <span className="badge-opt">OPT</span>}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}
    </aside>
  );
}

import { useState, useEffect, useRef } from 'react';
import { UNITS, LESSONS, EXAM_POOL } from '../data/courseData';

function shuffle(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function ExamView({ onGoToLesson }) {
  const [count, setCount] = useState(15);
  const [unit, setUnit] = useState('all');
  const [session, setSession] = useState(null);
  const [picked, setPicked] = useState(null);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!session || picked === null || paused) return undefined;
    if (session.idx >= session.set.length) return undefined;

    timerRef.current = setTimeout(() => {
      setSession((prev) => (prev ? { ...prev, idx: prev.idx + 1 } : prev));
      setPicked(null);
    }, 1800);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [session, picked, paused]);

  const startExam = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    const filtered = EXAM_POOL.filter(
      (q) => unit === 'all' || q.u === Number(unit),
    );
    const chosen = shuffle(filtered).slice(0, Math.min(count, filtered.length));
    setSession({ set: chosen, idx: 0, score: 0, missed: [] });
    setPicked(null);
    setPaused(false);
  };

  if (!session) {
    return (
      <div className="col">
        <h2 className="view-h2">🎓 Exam &amp; Scenario Drill</h2>
        <div className="box b-q">
          <span className="box-lab">How it works</span>
          <ul>
            <li>Randomized real-client scenarios pulled from all {LESSONS.length} lessons.</li>
            <li>One question per screen with automatic advance after answering (plus Pause if you want more time).</li>
            <li>At the end, see your score and clickable links to the exact lessons to review.</li>
          </ul>
        </div>

        <div className="ctrl">
          <select
            className="field"
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            aria-label="Number of exam questions"
          >
            <option value={10}>10 questions (~5 min)</option>
            <option value={15}>15 questions (~8 min)</option>
            <option value={25}>25 questions (~12 min)</option>
          </select>

          <select
            className="field"
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
            aria-label="Filter exam by unit"
          >
            <option value="all">All units</option>
            {UNITS.map((uName, ui) => (
              <option key={uName} value={ui}>
                Unit {ui + 1}: {uName}
              </option>
            ))}
          </select>

          <button type="button" className="btn pri" onClick={startExam}>
            Start exam
          </button>
        </div>
      </div>
    );
  }

  const finished = session.idx >= session.set.length;

  if (finished) {
    const pct = Math.round((session.score / session.set.length) * 100);
    const missedLessons = [...new Set(session.missed)].sort((a, b) => a - b);

    return (
      <div className="col">
        <h2 className="view-h2">Exam Result</h2>
        <div className="box b-key">
          <div className="score tabular">
            {session.score} / {session.set.length}
          </div>
          <div className="muted tabular" style={{ marginTop: '6px' }}>
            {pct}% accuracy
          </div>
        </div>

        {missedLessons.length > 0 ? (
          <div className="box b-trap">
            <span className="box-lab">Review these lessons</span>
            <ul>
              {missedLessons.map((li) => (
                <li key={li}>
                  <a
                    href={`#l${li + 1}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onGoToLesson(li);
                    }}
                  >
                    {LESSONS[li].day}: {LESSONS[li].t}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="box b-ex">
            <span className="box-lab">Missed lessons</span>
            <p>None. Every scenario answered accurately.</p>
          </div>
        )}

        <div className="navrow">
          <button type="button" className="btn pri" onClick={() => setSession(null)}>
            New exam
          </button>
        </div>
      </div>
    );
  }

  const currentQ = session.set[session.idx];
  const answered = picked !== null;
  const isRight = picked === currentQ.a;

  const chooseOption = (oi) => {
    if (answered) return;
    setPicked(oi);
    setPaused(false);
    const ok = oi === currentQ.a;
    setSession((prev) => ({
      ...prev,
      score: ok ? prev.score + 1 : prev.score,
      missed: ok ? prev.missed : [...prev.missed, currentQ.li],
    }));
  };

  const nextQuestion = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setPaused(false);
    setSession((prev) => ({ ...prev, idx: prev.idx + 1 }));
    setPicked(null);
  };

  return (
    <div className="col">
      <div className="crumb tabular">
        <span className="pill">
          Question {session.idx + 1} of {session.set.length}
        </span>
        <span>Score: {session.score}</span>
        <span>From {currentQ.day}</span>
      </div>

      <div className="prog" style={{ borderRadius: '6px', marginBottom: '16px' }}>
        <span
          className="prog-fill"
          style={{ width: `${(session.idx / session.set.length) * 100}%` }}
        />
      </div>

      <div className="box b-q">
        <div className="qtext">{currentQ.q}</div>
        <div className="opts">
          {currentQ.o.map((opt, oi) => {
            let cls = 'opt';
            if (answered) {
              if (oi === currentQ.a) cls += ' right';
              else if (oi === picked) cls += ' wrong';
            }
            return (
              <button
                key={oi}
                type="button"
                className={cls}
                disabled={answered}
                onClick={() => chooseOption(oi)}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {answered && (
          <>
            <div className="why">
              <strong>{isRight ? 'Correct.' : 'Review this:'}</strong> {currentQ.why}
            </div>
            <div className="quiz-auto-bar">
              <span>
                {paused
                  ? 'Auto-advance paused.'
                  : session.idx === session.set.length - 1
                    ? 'Showing final result...'
                    : 'Moving to next question automatically...'}
              </span>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  type="button"
                  className="tbtn"
                  onClick={() => setPaused((p) => !p)}
                >
                  {paused ? 'Resume' : 'Pause'}
                </button>
                <button type="button" className="tbtn" onClick={nextQuestion}>
                  {session.idx === session.set.length - 1 ? 'See result →' : 'Next now →'}
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      <div className="navrow">
        <button
          type="button"
          className="btn"
          onClick={() => {
            if (timerRef.current) clearTimeout(timerRef.current);
            setSession(null);
          }}
        >
          Quit
        </button>
      </div>
    </div>
  );
}

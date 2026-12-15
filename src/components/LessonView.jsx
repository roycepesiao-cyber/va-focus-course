import { useState, useEffect, useRef } from 'react';
import {
  ExternalLink,
  PlayCircle,
  FolderCheck,
  Check,
  Copy,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import { UNITS, LESSONS } from '../data/courseData';
import LessonDiagram from './LessonDiagram';

const UNIT_EMOJIS = ['📥', '🎧', '⚙️', '🚀', '✨'];
const LESSON_EMOJIS = [
  '📥', '📅', '📊', '📁',
  '🎫', '🛍️', '📞', '🤝',
  '📋', '💼', '⚡',
  '🤖', '⏱️', '🚀',
  '📱', '🧾',
];

const TIER_COLORS = {
  Green: 'var(--green)',
  Yellow: 'var(--yellow)',
  Orange: 'var(--orange)',
  Red: 'var(--red)',
};

const TRACK_LABELS = {
  ADMIN: { label: 'Resume: ADMIN', cls: 't-admin' },
  SUPPORT_APPT: { label: 'Resume: SUPPORT_APPT', cls: 't-support' },
  BOTH: { label: 'Resumes: ADMIN + SUPPORT', cls: 't-both' },
  OPTIONAL: { label: 'Optional Expansion', cls: 't-opt' },
};

const PROOF_STATUS_META = {
  not_started: { label: 'Mark proof in progress', badge: 'Not started', cls: 't-todo' },
  in_progress: { label: 'Mark proof ready', badge: 'In progress', cls: 't-prog' },
  ready: { label: '✓ Proof ready', badge: 'Ready to send', cls: 't-ready' },
};

function formatInline(text) {
  return String(text)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

export default function LessonView({
  cur,
  done,
  tasks,
  proofStatus,
  onPrev,
  onNext,
  onToggleDone,
  onToggleTask,
  onCycleProofStatus,
}) {
  const lesson = LESSONS[cur];

  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [qScore, setQScore] = useState(0);
  const [qFinished, setQFinished] = useState(false);
  const [paused, setPaused] = useState(false);
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    setQIdx(0);
    setPicked(null);
    setQScore(0);
    setQFinished(false);
    setPaused(false);
    setCopied(false);
    if (timerRef.current) clearTimeout(timerRef.current);
  }, [cur]);

  useEffect(() => {
    if (picked === null || paused || qFinished) return undefined;
    timerRef.current = setTimeout(() => {
      if (qIdx + 1 < lesson.q.length) {
        setQIdx((i) => i + 1);
        setPicked(null);
      } else {
        setQFinished(true);
      }
    }, 1800);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [picked, paused, qFinished, qIdx, lesson.q.length]);

  const handlePickOption = (oi) => {
    if (picked !== null) return;
    setPicked(oi);
    setPaused(false);
    if (oi === lesson.q[qIdx].a) {
      setQScore((s) => s + 1);
    }
  };

  const advanceNow = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setPaused(false);
    if (qIdx + 1 < lesson.q.length) {
      setQIdx((i) => i + 1);
      setPicked(null);
    } else {
      setQFinished(true);
    }
  };

  const resetQuickCheck = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setQIdx(0);
    setPicked(null);
    setQScore(0);
    setQFinished(false);
    setPaused(false);
  };

  const copyMentorPrompt = async () => {
    const text = lesson.proofBuild?.mentorGuide?.prompt;
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // fallback silently if clipboard permission unavailable
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const isDone = !!done[cur];
  const trackInfo = TRACK_LABELS[lesson.track] || TRACK_LABELS.BOTH;
  const pStatus = proofStatus[cur] || 'not_started';
  const pMeta = PROOF_STATUS_META[pStatus];

  const completedStepCount = lesson.proofBuild
    ? lesson.proofBuild.steps.filter((_, si) => tasks[`${cur}-${si}`]).length
    : 0;

  const activeQ = lesson.q[qIdx];

  return (
    <div className="col">
      <div className="crumb">
        <span className="pill">
          {UNIT_EMOJIS[lesson.u] || '📘'} Unit {lesson.u + 1}: {UNITS[lesson.u]}
        </span>
        <span className="tabular">
          {lesson.day} ({lesson.date})
        </span>
        <span className="tabular">
          Lesson {cur + 1} of {LESSONS.length}
        </span>
        <span className={`tag ${trackInfo.cls}`}>{trackInfo.label}</span>
      </div>

      <div className="lesson-hero">
        <div className="lesson-icon-tile" aria-hidden="true">
          {LESSON_EMOJIS[cur] || '📘'}
        </div>
        <h1 className="lesson-h1">{lesson.t}</h1>
      </div>

      <div className="tldr">
        <span className="tldr-lab">💡 In one line</span>
        {lesson.tldr}
      </div>

      {/* W3Schools-style Chapter Jump Strip */}
      <nav className="sec-nav" aria-label="Lesson chapters">
        <a className="sec-link" href="#sec-concept">💡 1. Concept</a>
        <a className="sec-link" href="#sec-deepdive">🧭 2. Step-by-Step</a>
        <a className="sec-link" href="#sec-reference">📋 3. Reference</a>
        <a className="sec-link" href="#sec-case">🎯 4. Client Case</a>
        {lesson.focusVideo && <a className="sec-link" href="#sec-video">🎬 5. Video</a>}
        {lesson.proofBuild && (
          <a className="sec-link" href="#sec-proof">
            🛠️ {lesson.focusVideo ? '6' : '5'}. Proof &amp; Mentor
          </a>
        )}
        <a className="sec-link" href="#sec-quiz">
          ⚡ {lesson.focusVideo ? '7' : '6'}. Quick Check
        </a>
      </nav>

      {/* SECTION 1: CONCEPT & WHY IT MATTERS */}
      <section id="sec-concept" className="chapter first-chapter">
        <h2 className="chapter-h2">💡 1. Why This Matters on a Real Shift</h2>
        <p className="chapter-prose">{lesson.whyItMatters}</p>

        <LessonDiagram cur={cur} />

        {lesson.marketNote && (
          <div className="box b-note">
            <span className="box-lab">📈 2026 market &amp; Reddit context</span>
            <p>{lesson.marketNote}</p>
          </div>
        )}
      </section>

      {/* SECTION 2: STEP-BY-STEP DEEP DIVE */}
      {lesson.deepDive?.length > 0 && (
        <section id="sec-deepdive" className="chapter">
          <h2 className="chapter-h2">🧭 2. Step-by-Step Deep Dive</h2>
          {lesson.deepDive.map((part, idx) => (
            <div key={idx} className="dive-step">
              <h3 className="dive-h3">{part.heading}</h3>
              <p className="chapter-prose" style={{ marginBottom: 0 }}>
                {part.explanation}
              </p>
              {part.steps?.length > 0 && (
                <div className="proc-box">
                  <span className="proc-lab">✅ How to apply this on shift</span>
                  <ol>
                    {part.steps.map((step, si) => (
                      <li
                        key={si}
                        dangerouslySetInnerHTML={{ __html: formatInline(step) }}
                      />
                    ))}
                  </ol>
                </div>
              )}
            </div>
          ))}
        </section>
      )}

      {/* SECTION 3: QUICK REFERENCE & KEY POINTS */}
      <section id="sec-reference" className="chapter">
        <h2 className="chapter-h2">📋 3. Quick Reference &amp; Key Rules</h2>
        <div className="box b-key">
          <span className="box-lab">📌 Key points</span>
          <ul>
            {lesson.pts.map((pt, idx) => (
              <li key={idx} dangerouslySetInnerHTML={{ __html: formatInline(pt) }} />
            ))}
          </ul>

          {lesson.table && (
            <div style={{ overflowX: 'auto' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    {lesson.table.h.map((head) => (
                      <th key={head}>{head}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {lesson.table.r.map((row, ri) => (
                    <tr key={ri}>
                      {row.map((cell, ci) =>
                        lesson.table.tier && ci === 0 ? (
                          <td key={ci} className="tier-cell">
                            <span
                              className="tier-dot"
                              style={{ background: TIER_COLORS[cell] || 'var(--blue)' }}
                            />
                            <strong>{cell}</strong>
                          </td>
                        ) : (
                          <td
                            key={ci}
                            dangerouslySetInnerHTML={{ __html: formatInline(cell) }}
                          />
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 4: CLIENT WALKTHROUGH & COMMON TRAP */}
      <section id="sec-case" className="chapter">
        <h2 className="chapter-h2">🎯 4. Real-World Client Case &amp; Common Trap</h2>
        <div className="box b-ex">
          <span className="box-lab">✅ Real-world client example</span>
          <p>{lesson.ex}</p>
        </div>

        <div className="box b-trap">
          <span className="box-lab">⚠️ Common trap</span>
          <p>{lesson.trap}</p>
        </div>
      </section>

      {/* SECTION 5: VETTED 2026 FOCUS VIDEO */}
      {lesson.focusVideo && (
        <section id="sec-video" className="chapter">
          <h2 className="chapter-h2">🎬 5. Vetted 2026 Focus Video</h2>
          <div className="box b-note">
            <span className="box-lab">▶️ Watch &amp; follow live UI</span>
            <div>
              <a
                href={lesson.focusVideo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="video-title"
              >
                <PlayCircle size={18} />
                <span>{lesson.focusVideo.title}</span>
                <ExternalLink size={14} />
              </a>
              <div className="video-meta tabular">
                {lesson.focusVideo.channel} · Uploaded {lesson.focusVideo.publishedDate} ·{' '}
                {lesson.focusVideo.duration}
              </div>
              <p style={{ fontSize: '0.92em', marginBottom: '6px' }}>
                <strong>Why this video:</strong> {lesson.focusVideo.whyThisVideo}
              </p>
              <p className="muted" style={{ fontSize: '0.86em' }}>
                <strong>Channel reputation:</strong> {lesson.focusVideo.channelReputation}
              </p>

              {lesson.focusVideo.keyChapters?.length > 0 && (
                <div className="video-jumps">
                  {lesson.focusVideo.keyChapters.map((ch) => (
                    <a
                      key={ch.url}
                      href={ch.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="jump-link tabular"
                    >
                      <span>⏩ {ch.time}:</span>
                      <span>{ch.label}</span>
                      <ExternalLink size={12} />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 6: HANDS-ON PROOF PROJECT + ANTIGRAVITY MENTOR GUIDE */}
      {lesson.proofBuild && (
        <section id="sec-proof" className="chapter">
          <h2 className="chapter-h2">
            🛠️ {lesson.focusVideo ? '6' : '5'}. Hands-On Proof Project &amp; Antigravity Mentor
          </h2>
          <div className="box b-ex">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '10px',
                flexWrap: 'wrap',
                marginBottom: '8px',
              }}
            >
              <span className="box-lab" style={{ marginBottom: 0 }}>
                📦 Proof-first build (2 hrs)
              </span>
              <span className={`tag ${pMeta.cls} tabular`}>
                {pMeta.badge} ({completedStepCount}/{lesson.proofBuild.steps.length})
              </span>
            </div>

            <p style={{ fontWeight: 700, marginBottom: '4px' }}>{lesson.proofBuild.title}</p>
            <p className="muted" style={{ fontSize: '0.84em', marginBottom: '10px' }}>
              <FolderCheck
                size={14}
                style={{ display: 'inline', verticalAlign: '-2px', marginRight: '5px' }}
              />
              Save to: <code>{lesson.proofBuild.folder}</code>
            </p>

            <ul className="check-list">
              {lesson.proofBuild.steps.map((step, si) => {
                const isChecked = !!tasks[`${cur}-${si}`];
                return (
                  <li key={si}>
                    <label className={`check-row ${isChecked ? 'checked' : ''}`}>
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => onToggleTask(cur, si)}
                      />
                      <span className="check-text">{step}</span>
                    </label>
                  </li>
                );
              })}
            </ul>

            <div style={{ marginTop: '14px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`btn ok ${pStatus === 'ready' ? 'on' : ''}`}
                style={{ padding: '7px 14px', fontSize: '0.84em' }}
                onClick={() => onCycleProofStatus(cur)}
              >
                {pStatus === 'ready' && <Check size={15} />}
                {pMeta.label}
              </button>
            </div>

            {lesson.proofBuild.mentorGuide && (
              <div className="mentor-panel">
                <h3 className="mentor-h3">
                  <Sparkles size={16} />
                  <span>🤖 Work With Antigravity as Your Mentor</span>
                </h3>
                <ol style={{ margin: '0 0 10px', paddingLeft: '1.25em', fontSize: '0.9em' }}>
                  {lesson.proofBuild.mentorGuide.howToWork.map((step, mi) => (
                    <li key={mi} style={{ margin: '5px 0' }}>
                      {step}
                    </li>
                  ))}
                </ol>

                <div className="mentor-prompt-box">
                  <strong
                    style={{
                      display: 'block',
                      fontSize: '0.82em',
                      marginBottom: '4px',
                      color: 'var(--muted)',
                    }}
                  >
                    💬 Ready-to-paste Mentor Prompt:
                  </strong>
                  {lesson.proofBuild.mentorGuide.prompt}
                </div>

                <button type="button" className="tbtn" onClick={copyMentorPrompt}>
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copied ? 'Copied! Paste into Antigravity chat' : 'Copy Mentor Prompt'}</span>
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* SECTION 7: AUTO-ADVANCING QUICK CHECK */}
      <section id="sec-quiz" className="chapter">
        <h2 className="chapter-h2">
          ⚡ {lesson.focusVideo ? '7' : '6'}. Quick Check (Auto-Advance)
        </h2>

        <div className="box b-q">
          {qFinished ? (
            <div>
              <span className="box-lab">🏆 Quick check complete</span>
              <div className="score tabular" style={{ marginTop: '4px' }}>
                {qScore} / {lesson.q.length}
              </div>
              <p className="muted" style={{ marginTop: '6px', marginBottom: '14px' }}>
                {qScore === lesson.q.length
                  ? 'Strong mastery. You are ready to mark this lesson done and move on.'
                  : 'Good run. Review the Reference section above or retake to lock in 100%.'}
              </p>
              <button type="button" className="btn" onClick={resetQuickCheck}>
                <RotateCcw size={15} />
                <span>Retake Quick Check</span>
              </button>
            </div>
          ) : (
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '10px',
                }}
              >
                <span className="box-lab tabular" style={{ marginBottom: 0 }}>
                  Question {qIdx + 1} of {lesson.q.length}
                </span>
                <span className="muted tabular" style={{ fontSize: '0.82em' }}>
                  Score: {qScore}
                </span>
              </div>

              <div className="prog" style={{ borderRadius: '6px', marginBottom: '14px' }}>
                <span
                  className="prog-fill"
                  style={{ width: `${(qIdx / lesson.q.length) * 100}%` }}
                />
              </div>

              <div className="qtext">{activeQ.q}</div>
              <div className="opts">
                {activeQ.o.map((opt, oi) => {
                  const answered = picked !== null;
                  let cls = 'opt';
                  if (answered) {
                    if (oi === activeQ.a) cls += ' right';
                    else if (oi === picked) cls += ' wrong';
                  }
                  return (
                    <button
                      key={oi}
                      type="button"
                      className={cls}
                      disabled={answered}
                      onClick={() => handlePickOption(oi)}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {picked !== null && (
                <>
                  <div className="why">
                    <strong>{picked === activeQ.a ? '✅ Correct.' : '💡 Review this:'}</strong>{' '}
                    {activeQ.why}
                  </div>
                  <div className="quiz-auto-bar">
                    <span>
                      {paused
                        ? 'Auto-advance paused.'
                        : qIdx + 1 < lesson.q.length
                          ? 'Moving to next question automatically...'
                          : 'Showing your score...'}
                    </span>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        type="button"
                        className="tbtn"
                        onClick={() => setPaused((p) => !p)}
                      >
                        {paused ? 'Resume' : 'Pause'}
                      </button>
                      <button type="button" className="tbtn" onClick={advanceNow}>
                        {qIdx + 1 < lesson.q.length ? 'Next now →' : 'See score →'}
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </section>

      <div className="navrow">
        <button type="button" className="btn" disabled={cur === 0} onClick={onPrev}>
          ← Back
        </button>
        <button
          type="button"
          className={`btn ok ${isDone ? 'on' : ''}`}
          onClick={() => onToggleDone(cur)}
        >
          {isDone ? '✓ Done' : 'Mark done'}
        </button>
        <button
          type="button"
          className="btn pri"
          disabled={cur === LESSONS.length - 1}
          onClick={onNext}
        >
          Next →
        </button>
      </div>
      <div className="hint">Keys: ← → to move between lessons. D to mark done.</div>
    </div>
  );
}

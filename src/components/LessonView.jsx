import { useState, useEffect } from 'react';
import { ExternalLink, PlayCircle, FolderCheck, Check } from 'lucide-react';
import { UNITS, LESSONS } from '../data/courseData';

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
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    setAnswers({});
  }, [cur]);

  const isDone = !!done[cur];
  const trackInfo = TRACK_LABELS[lesson.track] || TRACK_LABELS.BOTH;
  const pStatus = proofStatus[cur] || 'not_started';
  const pMeta = PROOF_STATUS_META[pStatus];

  const completedStepCount = lesson.proofBuild
    ? lesson.proofBuild.steps.filter((_, si) => tasks[`${cur}-${si}`]).length
    : 0;

  return (
    <div className="col">
      <div className="crumb">
        <span className="pill">
          Unit {lesson.u + 1}: {UNITS[lesson.u]}
        </span>
        <span className="tabular">
          {lesson.day} ({lesson.date})
        </span>
        <span className="tabular">
          Lesson {cur + 1} of {LESSONS.length}
        </span>
        <span className={`tag ${trackInfo.cls}`}>{trackInfo.label}</span>
      </div>

      <h1 className="lesson-h1">{lesson.t}</h1>

      <div className="tldr">
        <span className="tldr-lab">In one line</span>
        {lesson.tldr}
      </div>

      <div className="box b-key">
        <span className="box-lab">Key points</span>
        <ul>
          {lesson.pts.map((pt, idx) => (
            <li key={idx} dangerouslySetInnerHTML={{ __html: pt }} />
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
                        <td key={ci}>
                          <span
                            className="tier-dot"
                            style={{ background: TIER_COLORS[cell] || 'var(--blue)' }}
                          />
                          <strong>{cell}</strong>
                        </td>
                      ) : (
                        <td key={ci} dangerouslySetInnerHTML={{ __html: cell }} />
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="box b-ex">
        <span className="box-lab">Real-world client example</span>
        <p>{lesson.ex}</p>
      </div>

      <div className="box b-trap">
        <span className="box-lab">Common trap</span>
        <p>{lesson.trap}</p>
      </div>

      {lesson.marketNote && (
        <div className="box b-note">
          <span className="box-lab">2026 market & Reddit note</span>
          <p>{lesson.marketNote}</p>
        </div>
      )}

      {lesson.focusVideo && (
        <div className="box b-note">
          <span className="box-lab">Vetted 2026 focus video</span>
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
                    <span>Jump to {ch.time}:</span>
                    <span>{ch.label}</span>
                    <ExternalLink size={12} />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {lesson.proofBuild && (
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
              Proof-first hands-on build (2 hrs)
            </span>
            <span className={`tag ${pMeta.cls} tabular`}>
              {pMeta.badge} ({completedStepCount}/{lesson.proofBuild.steps.length})
            </span>
          </div>

          <p style={{ fontWeight: 700, marginBottom: '4px' }}>{lesson.proofBuild.title}</p>
          <p className="muted" style={{ fontSize: '0.84em', marginBottom: '10px' }}>
            <FolderCheck size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '5px' }} />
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

          <div style={{ marginTop: '12px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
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
        </div>
      )}

      <div className="box b-q">
        <span className="box-lab">Quick check</span>
        {lesson.q.map((item, qi) => {
          const picked = answers[qi];
          const answered = picked !== undefined;
          const isRight = picked === item.a;
          return (
            <div key={qi} className="qq">
              <div className="qtext">
                {qi + 1}. {item.q}
              </div>
              <div className="opts">
                {item.o.map((opt, oi) => {
                  let cls = 'opt';
                  if (answered) {
                    if (oi === item.a) cls += ' right';
                    else if (oi === picked) cls += ' wrong';
                  }
                  return (
                    <button
                      key={oi}
                      type="button"
                      className={cls}
                      disabled={answered}
                      onClick={() => setAnswers((prev) => ({ ...prev, [qi]: oi }))}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {answered && (
                <div className="why">
                  <strong>{isRight ? 'Correct.' : 'Review this:'}</strong> {item.why}
                </div>
              )}
            </div>
          );
        })}
      </div>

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

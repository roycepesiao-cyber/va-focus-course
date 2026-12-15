import { useState } from 'react';
import { LESSONS } from '../data/courseData';

const TRACK_TAG = {
  ADMIN: { label: 'ADMIN', cls: 't-admin' },
  SUPPORT_APPT: { label: 'SUPPORT_APPT', cls: 't-support' },
  BOTH: { label: 'BOTH', cls: 't-both' },
  OPTIONAL: { label: 'OPTIONAL', cls: 't-opt' },
};

const STATUS_META = {
  not_started: { label: 'Not started', cls: 't-todo' },
  in_progress: { label: 'In progress', cls: 't-prog' },
  ready: { label: 'Ready to send', cls: 't-ready' },
};

export default function ProofVaultView({
  tasks,
  proofStatus,
  onCycleProofStatus,
  onGoToLesson,
}) {
  const [filter, setFilter] = useState('ALL');

  const items = LESSONS.map((lesson, idx) => ({ lesson, idx })).filter(
    ({ lesson }) => lesson.proofBuild,
  );

  const coreItems = items.filter(({ lesson }) => !lesson.isOptional);
  const readyCore = coreItems.filter(
    ({ idx }) => proofStatus[idx] === 'ready',
  ).length;

  const visible = items.filter(({ lesson }) => {
    if (filter === 'ALL') return true;
    if (filter === 'ADMIN') return lesson.track === 'ADMIN' || lesson.track === 'BOTH';
    if (filter === 'SUPPORT_APPT')
      return lesson.track === 'SUPPORT_APPT' || lesson.track === 'BOTH';
    return lesson.track === filter;
  });

  return (
    <div className="col">
      <h2 className="view-h2">📦 Proof Vault</h2>
      <p className="muted" style={{ marginTop: 0, marginBottom: '14px' }}>
        Proof-First Rule: a skill goes on your resume only after its fresh mock sample is saved inside{' '}
        <code>03-portfolio-proofs/</code>. Core sprint proofs ready:{' '}
        <strong className="tabular">
          {readyCore} / {coreItems.length}
        </strong>
        .
      </p>

      <div className="ctrl">
        <select
          className="field"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          aria-label="Filter proof projects by resume track"
        >
          <option value="ALL">All proofs ({items.length})</option>
          <option value="ADMIN">ADMIN resume proofs</option>
          <option value="SUPPORT_APPT">SUPPORT_APPT resume proofs</option>
          <option value="OPTIONAL">Optional expansion only</option>
        </select>
      </div>

      {visible.map(({ lesson, idx }) => {
        const trackMeta = TRACK_TAG[lesson.track] || TRACK_TAG.BOTH;
        const st = proofStatus[idx] || 'not_started';
        const stMeta = STATUS_META[st];
        const doneSteps = lesson.proofBuild.steps.filter(
          (_, si) => tasks[`${idx}-${si}`],
        ).length;

        return (
          <div key={lesson.t} className="row">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '8px',
                flexWrap: 'wrap',
                marginBottom: '6px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span className={`tag ${trackMeta.cls}`}>{trackMeta.label}</span>
                <span className="muted tabular" style={{ fontSize: '0.82em' }}>
                  {lesson.day} ({lesson.date})
                </span>
              </div>
              <button
                type="button"
                className="tbtn"
                onClick={() => onCycleProofStatus(idx)}
                title="Click to cycle status: Not started -> In progress -> Ready"
              >
                <span className={`tag ${stMeta.cls}`}>{stMeta.label}</span>
              </button>
            </div>

            <div style={{ fontWeight: 700, marginBottom: '4px' }}>
              {lesson.proofBuild.title}
            </div>

            <div className="muted" style={{ fontSize: '0.84em', marginBottom: '8px' }}>
              Folder: <code>{lesson.proofBuild.folder}</code> · Steps checked:{' '}
              <span className="tabular">
                {doneSteps}/{lesson.proofBuild.steps.length}
              </span>
            </div>

            <a
              href={`#l${idx + 1}`}
              style={{ fontSize: '0.84em' }}
              onClick={(e) => {
                e.preventDefault();
                onGoToLesson(idx);
              }}
            >
              Open {lesson.day}: {lesson.t} →
            </a>
          </div>
        );
      })}
    </div>
  );
}

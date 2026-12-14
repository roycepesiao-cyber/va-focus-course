import { ExternalLink } from 'lucide-react';
import { SOURCES } from '../data/courseData';

export default function SourcesView() {
  return (
    <div className="col">
      <h2 className="view-h2">Sources & Verified 2026 Research</h2>
      <p className="muted" style={{ marginTop: 0, marginBottom: '16px' }}>
        Every market insight, Reddit pattern, and YouTube Focus Video in this course was checked in December 2026.
      </p>

      {SOURCES.map(([label, url]) => (
        <div key={url} className="row">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '6px' }}
          >
            <span>{label}</span>
            <ExternalLink size={14} />
          </a>
          <div className="muted" style={{ fontSize: '0.78em', wordBreak: 'break-all', marginTop: '3px' }}>
            {url}
          </div>
        </div>
      ))}
    </div>
  );
}

import { ExternalLink } from 'lucide-react';
import { SOURCES } from '../data/courseData';

export default function SourcesView() {
  const reports = SOURCES.filter(([label]) => !label.startsWith('Focus Video'));
  const videos = SOURCES.filter(([label]) => label.startsWith('Focus Video'));

  return (
    <div className="col">
      <h2 className="view-h2">📚 Sources &amp; Verified 2026 Research</h2>
      <p className="muted" style={{ marginTop: 0, marginBottom: '20px' }}>
        Every market insight, Reddit pattern, and YouTube Focus Video in this course was checked in December 2026.
      </p>

      <h3 className="dive-h3" style={{ marginBottom: '10px' }}>
        📊 2026 Industry Reports &amp; Community Insights ({reports.length})
      </h3>
      {reports.map(([label, url]) => (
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

      <h3 className="dive-h3" style={{ marginTop: '24px', marginBottom: '10px' }}>
        🎬 Vetted 2026 Focus Videos ({videos.length})
      </h3>
      {videos.map(([label, url]) => (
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

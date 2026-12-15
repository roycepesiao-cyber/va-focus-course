import { useState, useEffect } from 'react';
import {
  BookOpen,
  Layers,
  GraduationCap,
  FolderKanban,
  BookMarked,
  Library,
  Sun,
  Moon,
  Eye,
  Menu,
} from 'lucide-react';
import { LESSONS } from './data/courseData';
import { useCourseState } from './hooks/useCourseState';
import Sidebar from './components/Sidebar';
import LessonView from './components/LessonView';
import FlashcardsView from './components/FlashcardsView';
import ExamView from './components/ExamView';
import ProofVaultView from './components/ProofVaultView';
import GlossaryView from './components/GlossaryView';
import SourcesView from './components/SourcesView';

const TABS = [
  { id: 'learn', label: 'Learn', Icon: BookOpen },
  { id: 'flash', label: 'Flashcards', Icon: Layers },
  { id: 'exam', label: 'Exam', Icon: GraduationCap },
  { id: 'proofs', label: 'Proof Vault', Icon: FolderKanban },
  { id: 'gloss', label: 'Glossary', Icon: BookMarked },
  { id: 'src', label: 'Sources', Icon: Library },
];

export default function App() {
  const {
    state,
    setView,
    goToLesson,
    toggleDone,
    markDoneAndNext,
    toggleTask,
    cycleProofStatus,
    setCardKnown,
    resetKnownCards,
    cycleSize,
    toggleTheme,
    toggleFocus,
  } = useCourseState(LESSONS.length);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onHash = () => {
      const m = window.location.hash.match(/^#l(\d+)$/);
      if (m) {
        const idx = Number(m[1]) - 1;
        if (idx !== state.cur) goToLesson(idx);
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [state.cur, goToLesson]);

  useEffect(() => {
    const onKey = (e) => {
      if (state.view !== 'learn' || e.target.matches('input, select, textarea')) return;
      if (e.key === 'ArrowRight') goToLesson(state.cur + 1);
      if (e.key === 'ArrowLeft') goToLesson(state.cur - 1);
      if (e.key === 'd' || e.key === 'D') toggleDone(state.cur);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [state.view, state.cur, goToLesson, toggleDone]);

  const doneCount = Object.values(state.done).filter(Boolean).length;
  const pct = (doneCount / LESSONS.length) * 100;

  const prefersDark =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = state.theme ? state.theme === 'dark' : prefersDark;

  const showSidebar = state.view === 'learn' && !state.focus;

  return (
    <>
      <header className="top">
        <div className="top-row">
          <div className="brand">
            <span className="brand-dot" aria-hidden="true" />
            <span>VA Mastery: Focus Course</span>
          </div>

          <nav className="tabs" role="tablist" aria-label="Course views">
            {TABS.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                role="tab"
                className="tab"
                aria-selected={state.view === id}
                onClick={() => {
                  setView(id);
                  setMobileMenuOpen(false);
                }}
              >
                <Icon size={15} aria-hidden="true" />
                <span>{label}</span>
              </button>
            ))}
          </nav>

          <div className="tools">
            {state.view === 'learn' && (
              <button
                type="button"
                className="tbtn menu-btn"
                onClick={() => setMobileMenuOpen((o) => !o)}
              >
                <Menu size={14} aria-hidden="true" />
                <span>Lessons</span>
              </button>
            )}
            <button
              type="button"
              className="tbtn"
              aria-pressed={state.focus}
              title="Hide the lesson list"
              onClick={toggleFocus}
            >
              <Eye size={14} aria-hidden="true" />
              <span>Focus</span>
            </button>
            <button
              type="button"
              className="tbtn"
              title="Change text size"
              onClick={cycleSize}
            >
              A+
            </button>
            <button
              type="button"
              className="tbtn"
              title="Switch light or dark mode"
              onClick={toggleTheme}
            >
              {isDark ? <Sun size={14} aria-hidden="true" /> : <Moon size={14} aria-hidden="true" />}
              <span>{isDark ? 'Light' : 'Dark'}</span>
            </button>
          </div>
        </div>

        <div className="prog" aria-label="Course completion progress">
          <span className="prog-fill" style={{ width: `${pct}%` }} />
        </div>
      </header>

      <div className={`wrap ${showSidebar ? '' : 'single-col'}`}>
        {showSidebar && (
          <Sidebar
            cur={state.cur}
            done={state.done}
            mobileOpen={mobileMenuOpen}
            onSelect={(idx) => {
              goToLesson(idx);
              setMobileMenuOpen(false);
            }}
          />
        )}

        <main className="main">
          {state.view === 'learn' && (
            <LessonView
              cur={state.cur}
              done={state.done}
              tasks={state.tasks}
              proofStatus={state.proofStatus}
              onPrev={() => goToLesson(state.cur - 1)}
              onNext={() => markDoneAndNext(state.cur)}
              onToggleDone={toggleDone}
              onToggleTask={toggleTask}
              onCycleProofStatus={cycleProofStatus}
            />
          )}

          {state.view === 'flash' && (
            <FlashcardsView
              known={state.known}
              onSetKnown={setCardKnown}
              onResetKnown={resetKnownCards}
              onGoToLesson={goToLesson}
            />
          )}

          {state.view === 'exam' && <ExamView onGoToLesson={goToLesson} />}

          {state.view === 'proofs' && (
            <ProofVaultView
              tasks={state.tasks}
              proofStatus={state.proofStatus}
              onCycleProofStatus={cycleProofStatus}
              onGoToLesson={goToLesson}
            />
          )}

          {state.view === 'gloss' && <GlossaryView onGoToLesson={goToLesson} />}

          {state.view === 'src' && <SourcesView />}
        </main>
      </div>
    </>
  );
}

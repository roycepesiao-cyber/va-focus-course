import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'vaFocusCourseV2';
export const FONT_SIZES = [18, 20, 22, 16];

const DEFAULT_STATE = {
  done: {},
  cur: 0,
  tasks: {},
  proofStatus: {},
  known: {},
  size: 0,
  theme: null,
  focus: false,
  view: 'learn',
};

function readStoredState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_STATE, ...parsed };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useCourseState(totalLessons) {
  const [state, setState] = useState(() => {
    const base = readStoredState();
    const match = window.location.hash.match(/^#l(\d+)$/);
    if (match) {
      const idx = Math.max(0, Math.min(totalLessons - 1, Number(match[1]) - 1));
      return { ...base, cur: idx, view: 'learn' };
    }
    return base;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  useEffect(() => {
    document.documentElement.style.setProperty('--fs', `${FONT_SIZES[state.size]}px`);
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = state.theme ? state.theme === 'dark' : prefersDark;
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  }, [state.size, state.theme]);

  const setView = useCallback((view) => {
    setState((prev) => ({ ...prev, view }));
    window.scrollTo(0, 0);
  }, []);

  const goToLesson = useCallback(
    (index) => {
      const clamped = Math.max(0, Math.min(totalLessons - 1, index));
      try {
        window.history.replaceState(null, '', `#l${clamped + 1}`);
      } catch {
        // ignore
      }
      setState((prev) => ({ ...prev, cur: clamped, view: 'learn' }));
      window.scrollTo(0, 0);
    },
    [totalLessons],
  );

  const toggleDone = useCallback((index) => {
    setState((prev) => ({
      ...prev,
      done: { ...prev.done, [index]: !prev.done[index] },
    }));
  }, []);

  const markDoneAndNext = useCallback(
    (index) => {
      const nextIdx = Math.min(totalLessons - 1, index + 1);
      try {
        window.history.replaceState(null, '', `#l${nextIdx + 1}`);
      } catch {
        // ignore
      }
      setState((prev) => ({
        ...prev,
        done: { ...prev.done, [index]: true },
        cur: nextIdx,
        view: 'learn',
      }));
      window.scrollTo(0, 0);
    },
    [totalLessons],
  );

  const toggleTask = useCallback((lessonIndex, taskIndex) => {
    const key = `${lessonIndex}-${taskIndex}`;
    setState((prev) => {
      const nextTasks = { ...prev.tasks, [key]: !prev.tasks[key] };
      const currentProof = prev.proofStatus[lessonIndex] || 'not_started';
      const nextProof =
        !prev.tasks[key] && currentProof === 'not_started' ? 'in_progress' : currentProof;
      return {
        ...prev,
        tasks: nextTasks,
        proofStatus: { ...prev.proofStatus, [lessonIndex]: nextProof },
      };
    });
  }, []);

  const cycleProofStatus = useCallback((lessonIndex, explicitStatus) => {
    const order = ['not_started', 'in_progress', 'ready'];
    setState((prev) => {
      const cur = prev.proofStatus[lessonIndex] || 'not_started';
      const next = explicitStatus || order[(order.indexOf(cur) + 1) % order.length];
      return {
        ...prev,
        proofStatus: { ...prev.proofStatus, [lessonIndex]: next },
      };
    });
  }, []);

  const setCardKnown = useCallback((term, isKnown) => {
    setState((prev) => ({
      ...prev,
      known: { ...prev.known, [term]: isKnown },
    }));
  }, []);

  const resetKnownCards = useCallback(() => {
    setState((prev) => ({ ...prev, known: {} }));
  }, []);

  const cycleSize = useCallback(() => {
    setState((prev) => ({ ...prev, size: (prev.size + 1) % FONT_SIZES.length }));
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const currentlyDark = prev.theme ? prev.theme === 'dark' : prefersDark;
      return { ...prev, theme: currentlyDark ? 'light' : 'dark' };
    });
  }, []);

  const toggleFocus = useCallback(() => {
    setState((prev) => ({ ...prev, focus: !prev.focus }));
  }, []);

  return {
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
  };
}

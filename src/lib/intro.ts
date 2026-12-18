'use client';

import { useEffect, useState } from 'react';

const INTRO_DONE_EVENT = 'af:intro-done';
let introDone = false;

export function markIntroDone() {
  if (introDone) return;
  introDone = true;
  window.dispatchEvent(new Event(INTRO_DONE_EVENT));
}

// Lets hero content wait until the intro curtain starts lifting
export function useIntroDone() {
  const [done, setDone] = useState(introDone);

  useEffect(() => {
    if (introDone) {
      setDone(true);
      return;
    }
    const handleDone = () => setDone(true);
    window.addEventListener(INTRO_DONE_EVENT, handleDone);
    return () => window.removeEventListener(INTRO_DONE_EVENT, handleDone);
  }, []);

  return done;
}

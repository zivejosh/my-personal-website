import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

export default function ScrollToTop() {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();
  const previousPath = useRef(pathname);

  useEffect(() => {
    const pageChanged = previousPath.current !== pathname;
    previousPath.current = pathname;

    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
      return;
    }

    // Back and forward keep the scroll position the browser restores.
    if (navigationType !== 'POP') {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    // Move focus to the new page so keyboard and screen reader users start there.
    if (pageChanged) {
      document.getElementById('main')?.focus({ preventScroll: true });
    }
  }, [pathname, hash, key, navigationType]);

  return null;
}

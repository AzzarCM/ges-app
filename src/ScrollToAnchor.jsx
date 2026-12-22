import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// Scroll handling on navigation: to the #anchor when the URL has one, otherwise to the top.
// Back/forward and first load (POP) are left to the browser, which restores the previous position.
function ScrollToAnchor() {
  const location = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (!location.hash) {
      if (navigationType !== 'POP') window.scrollTo(0, 0);
      return;
    }

    const timer = setTimeout(() => {
      document
        .getElementById(location.hash.slice(1))
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
    return () => clearTimeout(timer);
  }, [location, navigationType]);

  return null;
}

export default ScrollToAnchor;

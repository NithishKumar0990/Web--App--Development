import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

const ScrollToTopOnRouteChange = () => {
  const location = useLocation();
  const navType = useNavigationType();

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  useEffect(() => {
    const cacheKey = 'scrollPos:' + location.pathname + location.search;
    const container = window; // Fallback to window or your scroll container ref

    if (navType === 'POP') {
      const savedStr = sessionStorage.getItem(cacheKey);
      const savedPosition = savedStr ? parseFloat(savedStr) : 0;
      if (savedPosition <= 0) return;

      const rafId = requestAnimationFrame(() => {
        if (window.lenis) {
          window.lenis.scrollTo(savedPosition, { immediate: true });
        } else {
          window.scrollTo(0, savedPosition);
        }
      });

      return () => cancelAnimationFrame(rafId);
    } else {
      if (location.hash) {
        const targetId = location.hash.substring(1);
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          setTimeout(() => {
            if (window.lenis) {
              window.lenis.scrollTo(targetEl, { offset: -80 });
            } else {
              targetEl.scrollIntoView({ behavior: 'smooth' });
            }
          }, 100);
          return;
        }
      }

      if (window.lenis) {
        window.lenis.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
    }
  }, [location, navType]);

  useEffect(() => {
    const cacheKey = 'scrollPos:' + location.pathname + location.search;
    
    const savePosition = () => {
      const currentY = window.lenis ? window.lenis.scroll : window.scrollY;
      sessionStorage.setItem(cacheKey, currentY.toString());
    };

    window.addEventListener('beforeunload', savePosition);

    return () => {
      window.removeEventListener('beforeunload', savePosition);
      savePosition();
    };
  }, [location]);

  return null;
};

export default ScrollToTopOnRouteChange;

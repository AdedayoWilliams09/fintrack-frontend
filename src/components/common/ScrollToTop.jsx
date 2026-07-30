// FILE: frontend/src/components/common/ScrollToTop.jsx

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 *  ScrollToTop Component
 * Listens for route changes and automatically scrolls the window to the top (0, 0).
 */
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
  top: 0,
  left: 0,
  behavior: 'smooth',
});
  }, [pathname]);

  return null; 
};

export default ScrollToTop;
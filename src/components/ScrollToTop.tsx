import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Force scroll to top with multiple methods for maximum compatibility
    const scrollToTop = () => {
      // Method 1: Basic scrollTo
      window.scrollTo(0, 0);
      
      // Method 2: Scroll with options (for modern browsers)
      if (window.scrollTo) {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: 'instant'
        });
      }
      
      // Method 3: Direct DOM manipulation as fallback
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };
    
    // Execute immediately
    scrollToTop();
    
    // Also execute after a small delay to catch any DOM updates
    const timer = setTimeout(scrollToTop, 50);
    
    return () => {
      clearTimeout(timer);
    };
  }, [pathname]);

  return null;
};

export default ScrollToTop;
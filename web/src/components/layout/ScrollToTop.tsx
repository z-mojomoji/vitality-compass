import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// React Router keeps the scroll position across client-side navigations;
// reset to the top whenever the route changes so each page opens at its start.
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
};

export default ScrollToTop;

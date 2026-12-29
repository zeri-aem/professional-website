import { useLocation } from "react-router-dom";
import { useEffect } from "react";

export default function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");

      // Wait for the page to render
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({
          behavior: "smooth",
        });
      });
    }
  }, [pathname, hash]);

  return null;
}

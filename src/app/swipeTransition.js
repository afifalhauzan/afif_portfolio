import { motion } from "framer-motion";
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from "react";

const EXIT_DURATION = 0.10; // seconds: old page fades into the bg before the next page's stinger

export default function SwipeTransition({ children }) {
  const pathname = usePathname()
  const [isDarkMode, setIsDarkMode] = useState(true); // Default to dark mode
  const [isSwipeVisible, setIsSwipeVisible] = useState(true);
  const router = useRouter();
  // While leaving: { href } of the page to go to
  const [exit, setExit] = useState(null);
  const pushed = useRef(false);
  const finishExit = (href) => {
    if (pushed.current) return;
    pushed.current = true;
    router.push(href);
  };

  // Fallback in case the fade's animation frames are throttled (background tab)
  useEffect(() => {
    if (!exit) return;
    const t = setTimeout(() => finishExit(exit.href), EXIT_DURATION * 1000 + 150);
    return () => clearTimeout(t);
  }, [exit]);

  // Intercept internal link clicks: fade the whole page (navbar included) first, then navigate.
  // The new page then plays its own stinger on mount.
  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.("a[href]");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
      e.preventDefault();
      e.stopPropagation(); // keep next/link from navigating immediately
      router.prefetch(url.pathname + url.search);
      setExit((cur) => cur ?? { href: url.pathname + url.search + url.hash });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  useEffect(() => {
    // Show transition only if going to the Projects page
    if ((pathname == '/projects/1') || (pathname == '/')) {
      setIsSwipeVisible(false)
    } else {
      setIsSwipeVisible(true)
    }
  }, [pathname])

  useEffect(() => {
    const animationDuration = 1600; // Duration in milliseconds (same as transition)
    const savedMode = localStorage.getItem("darkMode");

    if (savedMode === null) {
      // Default to dark mode if no preference exists
      localStorage.setItem("darkMode", "true");
      document.documentElement.classList.add("dark");
    } else {
      const isDark = savedMode === "true";
      document.documentElement.classList.toggle("dark", isDark);
    }

    // Disable scrolling when the animation is active
    document.body.style.overflow = "hidden";

    // Set a timeout to remove the swipe element after the animation finishes
    const timeout = setTimeout(() => {
      setIsSwipeVisible(false);
      document.body.style.overflow = "auto"; // Re-enable scrolling after the animation finishes
    }, animationDuration);

    return () => {
      clearTimeout(timeout); // Cleanup timeout on component unmount
      document.body.style.overflow = "auto"; // Ensure scrolling is re-enabled on cleanup
    };
  }, []); // Run only once after the initial render

  return (
    <div className="relative h-screen bg-gray-50 dark:bg-bluedefault">
      {/* Swipe Animation */}
      {isSwipeVisible && (
        <motion.div
          className="absolute top-0 left-0 w-full h-full bg-bluetextdefault z-50"
          initial={{ y: "-100%" }} // Start above the viewport
          animate={{ y: "100%" }} // Swipe down past the viewport
          exit={{ y: "100%" }} // Exits off-screen at the bottom
          transition={{ duration: 0.8, type: "spring", damping: 30 }} // Smooth timing and easing
        />
      )}

      {/* Exit fade: covers the whole page, navbar included, with the page bg, then navigates */}
      {exit && (
        <motion.div
          className="fixed inset-0 z-[60] bg-backgroundlight dark:bg-bluedefault"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: EXIT_DURATION, ease: "easeIn" }}
          onAnimationComplete={() => finishExit(exit.href)}
        />
      )}

      {/* Main Content */}
      <motion.div
        className="relative"
        initial={{ opacity: 0 }} // Start hidden
        animate={{ opacity: 1 }} // Fade in after swipe completes
        transition={{ delay: 0.5, duration: 0.5 }} // Delay to sync with swipe animation
      >
        {children}
      </motion.div>
    </div>
  );
}

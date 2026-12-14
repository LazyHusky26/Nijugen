import { useEffect, useState } from "react";

// Keeps something on screen for `ms` after `open` turns false so it can play an exit animation:
// render it while `mounted`, and mark it `closing` to run the exit
export function usePresence(open, ms = 130) {
  const [mounted, setMounted] = useState(open);
  if (open && !mounted) setMounted(true);

  useEffect(() => {
    if (open || !mounted) return;
    const timer = setTimeout(() => setMounted(false), ms);
    return () => clearTimeout(timer);
  }, [open, mounted, ms]);

  return { mounted, closing: mounted && !open };
}

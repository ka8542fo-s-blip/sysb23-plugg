import { useEffect, useState } from "react";

// Tillbakalänken flyter nere till vänster när länken högst upp har
// scrollats ur bild ("Visa i kompendiet" landar mitt i ett kapitel).
// Uppläsningens knapp sitter nere till höger, så de krockar inte.
export default function FloatingBackLink({ anchorRef, label, onClick }) {
  const [hidden, setHidden] = useState(true);
  useEffect(() => {
    function update() {
      const el = anchorRef.current;
      if (!el) return setHidden(false);
      const top = document.querySelector("header.sticky")?.getBoundingClientRect().bottom ?? 0;
      const rect = el.getBoundingClientRect();
      setHidden(rect.bottom > top && rect.top < window.innerHeight);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [anchorRef]);
  if (hidden) return null;
  return (
    <button
      type="button"
      onClick={onClick}
      className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-4 z-40 max-w-[calc(100vw-6rem)] truncate rounded-full border border-pine bg-paper px-4 py-3 text-sm font-medium text-pine shadow-lg hover:bg-surface"
    >
      ← {label}
    </button>
  );
}

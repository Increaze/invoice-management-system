import { useEffect } from "react";
import type React from "react";
import { FOCUSABLE_SELECTOR } from "../utils/constants";

export function useFocusTrap<T extends HTMLElement>(
  ref: React.RefObject<T | null>,
  active: boolean,
  onEscapeTarget: () => void,
) {
  useEffect(() => {
    if (!active || !ref.current) {
      return undefined;
    }

    const element = ref.current;
    const previousFocus = document.activeElement as HTMLElement | null;
    const focusable = Array.from(
      element.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
    ).filter((node) => !node.hasAttribute("disabled"));

    focusable[0]?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onEscapeTarget();
      }

      if (event.key !== "Tab" || focusable.length === 0) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    element.addEventListener("keydown", handleKeyDown);

    return () => {
      element.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [active, onEscapeTarget, ref]);
}

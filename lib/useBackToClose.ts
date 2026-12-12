"use client";
import { useEffect, useRef } from "react";

/**
 * While `open`, adds a history entry so the phone's back button/gesture closes the overlay
 * instead of leaving the page. Closing it any other way removes that entry again.
 */
export function useBackToClose(open: boolean, close: () => void) {
  const closedByBack = useRef(false);
  const closeRef = useRef(close);
  closeRef.current = close;

  useEffect(() => {
    if (!open) return;
    closedByBack.current = false;
    history.pushState({ ...history.state, overlay: true }, "");
    const onPop = () => {
      closedByBack.current = true;
      closeRef.current();
    };
    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      if (!closedByBack.current && history.state?.overlay) history.back();
    };
  }, [open]);
}

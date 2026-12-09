"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Every new page starts at the very top.
 *
 * - On a route change, jump (no animation) to the top – unless the URL has a #hash:
 *   those are left to the router so /contact#rfq etc. still land on their anchor
 *   (offset for the sticky header via scroll-padding-top / scroll-margin-top).
 * - history.scrollRestoration is set to "manual" so a reload doesn't reopen the page
 *   half-way down. Because that also switches off the browser's own Back/Forward
 *   restore, this component saves each history entry's position and puts it back
 *   on Back/Forward, so those keep working as normal.
 * - Browsers without the Navigation API (needed to tell history entries apart) keep
 *   native restoration; there only the top-of-page jump on normal navigation applies.
 */

type EntryChangeEvent = Event & { navigationType?: string | null };
type NavigationLike = EventTarget & {
  currentEntry: { key: string } | null;
  activation?: { navigationType: string } | null;
};

const STORAGE_KEY = "rf:scroll-positions";
const MAX_ENTRIES = 50;

function getNavigation() {
  return (window as unknown as { navigation?: NavigationLike }).navigation;
}

function readPositions(): Map<string, number> {
  try {
    return new Map(JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "[]") as [string, number][]);
  } catch {
    return new Map();
  }
}

function writePositions(positions: Map<string, number>) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify([...positions].slice(-MAX_ENTRIES)));
  } catch {
    // storage full or blocked – positions just won't survive a full page load
  }
}

const jumpTo = (top: number) => window.scrollTo({ top, left: 0, behavior: "instant" });

export function ScrollToTop() {
  const pathname = usePathname();
  /** Position to restore once a Back/Forward page has rendered (Navigation API browsers) */
  const restoreTo = useRef<number | null>(null);
  /** Pathname of a Back/Forward seen via popstate (fallback browsers) – leave its scroll to the browser */
  const traversalPath = useRef<string | null>(null);
  /** Pathname currently rendered */
  const renderedPath = useRef<string | null>(null);

  // One-time setup. Declared first so it runs before the route effect below on first load.
  useEffect(() => {
    const nav = getNavigation();

    if (!nav) {
      const onPop = () => {
        traversalPath.current = window.location.pathname;
      };
      window.addEventListener("popstate", onPop);
      return () => window.removeEventListener("popstate", onPop);
    }

    const previousRestoration = history.scrollRestoration;
    history.scrollRestoration = "manual";

    const positions = readPositions();
    let lastY = window.scrollY;

    // Arrived via Back/Forward from another site or a full page load: restore that entry's spot
    if (nav.activation?.navigationType === "traverse" && nav.currentEntry) {
      restoreTo.current = positions.get(nav.currentEntry.key) ?? null;
    }

    const onScroll = () => {
      lastY = window.scrollY;
    };
    // Fires before the URL changes: remember where the visitor was on the entry they're leaving
    const onNavigate = () => {
      const key = nav.currentEntry?.key;
      if (!key) return;
      positions.delete(key); // re-insert so the newest entries survive the MAX_ENTRIES trim
      positions.set(key, lastY);
    };
    const onEntryChange = (e: Event) => {
      if ((e as EntryChangeEvent).navigationType !== "traverse" || !nav.currentEntry) return;
      const y = positions.get(nav.currentEntry.key) ?? 0;
      if (window.location.pathname === renderedPath.current) {
        jumpTo(y); // same page (only the #hash differs) – nothing to wait for
      } else {
        restoreTo.current = y; // applied by the route effect once the page has rendered
      }
    };
    const onPageHide = () => {
      onNavigate();
      writePositions(positions);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    nav.addEventListener("navigate", onNavigate);
    nav.addEventListener("currententrychange", onEntryChange);
    window.addEventListener("pagehide", onPageHide);
    return () => {
      window.removeEventListener("scroll", onScroll);
      nav.removeEventListener("navigate", onNavigate);
      nav.removeEventListener("currententrychange", onEntryChange);
      window.removeEventListener("pagehide", onPageHide);
      writePositions(positions);
      history.scrollRestoration = previousRestoration;
    };
  }, []);

  // Runs after the new page has been committed to the DOM
  useEffect(() => {
    renderedPath.current = pathname;

    if (restoreTo.current !== null) {
      const y = restoreTo.current;
      restoreTo.current = null;
      jumpTo(y);
      return;
    }

    const wasTraversal = traversalPath.current === pathname;
    traversalPath.current = null;
    if (wasTraversal) return; // browser restores Back/Forward position itself

    if (window.location.hash) return; // let the router scroll to the anchor

    jumpTo(0);
  }, [pathname]);

  return null;
}

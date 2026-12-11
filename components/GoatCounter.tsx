"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const ENDPOINT = "https://yongyi.goatcounter.com/count";

declare global {
  interface Window {
    goatcounter?: { count: (vars?: { path?: string }) => void };
  }
}

/**
 * Visit counting through GoatCounter, which sets no cookies and so needs no
 * consent banner.
 *
 * The script counts the page it loads on by itself. This site moves between
 * pages without a reload, though, so on its own it would record only the page a
 * visitor arrived on and miss every project they opened after it. Each later
 * route change is reported by hand.
 *
 * GoatCounter ignores localhost, so running the site locally adds nothing to
 * the numbers.
 */
export function GoatCounter() {
  const pathname = usePathname();
  const arrived = useRef(true);

  useEffect(() => {
    // The page a visitor lands on is counted by the script itself.
    if (arrived.current) {
      arrived.current = false;
      return;
    }
    // The browser's own path rather than the router's, so it matches what the
    // script recorded for the landing page, trailing slash and all.
    window.goatcounter?.count({ path: window.location.pathname });
  }, [pathname]);

  return <Script data-goatcounter={ENDPOINT} src="https://gc.zgo.at/count.js" />;
}

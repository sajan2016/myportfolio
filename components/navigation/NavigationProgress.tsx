"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

function isModifiedClick(event: MouseEvent) {
  return event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
}

export function NavigationProgress() {
  const pathname = usePathname();
  const [originPath, setOriginPath] = useState<string | null>(null);
  const pending = originPath !== null && originPath === pathname;

  useEffect(() => {
    const startIfRouteChange = (href: string) => {
      try {
        const url = new URL(href, window.location.href);
        if (url.origin !== window.location.origin) {
          return;
        }
        if (url.pathname !== window.location.pathname) {
          setOriginPath(window.location.pathname);
        }
      } catch {
        // Ignore invalid URLs from non-navigation anchors.
      }
    };

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || isModifiedClick(event)) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }

      const anchor = target.closest("a");
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) {
        return;
      }

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("mailto:") || href.startsWith("tel:")) {
        return;
      }

      startIfRouteChange(anchor.href);
    };

    const onPopState = () => {
      setOriginPath(pathname);
    };

    document.addEventListener("click", onClick);
    window.addEventListener("popstate", onPopState);

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", onPopState);
    };
  }, [pathname]);

  useEffect(() => {
    if (!pending) {
      return;
    }

    const timeoutId = window.setTimeout(() => setOriginPath(null), 10000);
    return () => window.clearTimeout(timeoutId);
  }, [pending]);

  return (
    <div
      className={`nav-progress${pending ? " nav-progress--pending" : ""}`}
      aria-hidden="true"
    >
      <div className="nav-progress__bar shimmer" />
    </div>
  );
}

"use client";

import Link from "next/link";
import { createContext, useContext, useRef, type ReactNode, type RefObject } from "react";
import type { CaseInput } from "../cases/model";
import type { Locale } from "../content";

type Filters = Pick<CaseInput, "location" | "incident">;
type Transfer = { currentFilters?: Filters; pending?: Filters };
const Navigation = createContext<RefObject<Transfer> | null>(null);

// Shared only by the current locale layout. No history state, URL or storage.
export function DraftNavigation({ children }: { children: ReactNode }) {
  const transfer = useRef<Transfer>({});
  return <Navigation.Provider value={transfer}>{children}</Navigation.Provider>;
}

export function useDraftNavigation() {
  const ref = useContext(Navigation);
  if (!ref) throw new Error("Missing draft navigation provider");
  return ref;
}

export function DraftLink({ locale, children, className, current }: {
  locale: Locale; children: ReactNode; className?: string; current?: boolean;
}) {
  const transfer = useDraftNavigation();
  return <Link href={"/" + locale + "/case"} className={className} aria-current={current ? "page" : undefined}
    onNavigate={() => {
      const filters = transfer.current.currentFilters;
      transfer.current.pending = filters;
      if (filters) window.setTimeout(() => {
        if (transfer.current.pending === filters) delete transfer.current.pending;
      }, 15000);
    }}>{children}</Link>;
}

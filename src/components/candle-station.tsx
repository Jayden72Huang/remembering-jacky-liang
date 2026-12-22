"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { browserCandle } from "../candles/browser";
import { memorial, type Locale } from "../content";

const copy = {
  zh: {
    station: "模拟地铁站台",
    explain: "站台上的每支亮烛都来自一次真实点烛。同一浏览器计一次。",
    loading: "正在读取共享烛光总数…",
    unavailable: "暂时无法读取共享总数。",
    stale: "暂时无法更新，显示上次读到的总数。",
    refresh: "重试读取",
    saving: "正在点烛…",
    failed: "点烛未获确认，请再次点烛重试。",
    storage: "此浏览器无法保存匿名点烛标识。恢复浏览器存储后可重试。",
    confirmed: "你点亮的蜡烛已计入共享总数。",
    total: (n: string) => `已点亮 ${n} 支蜡烛`,
    section: (start: string, end: string) => `本区显示第 ${start} 至 ${end} 支`,
    previous: "上一区",
    next: "下一区",
  },
  en: {
    station: "Simulated subway platform",
    explain: "Every lit candle represents a confirmed tribute. Each browser counts once.",
    loading: "Loading the shared candle count…",
    unavailable: "The shared count is temporarily unavailable.",
    stale: "The count could not be refreshed. Showing the last confirmed total.",
    refresh: "Retry count",
    saving: "Lighting your candle…",
    failed: "Your candle could not be confirmed. Please try lighting it again.",
    storage: "This browser could not save an anonymous candle ID. Enable browser storage to retry.",
    confirmed: "Your candle is included in the shared total.",
    total: (n: string) => `${n} ${n === "1" ? "candle" : "candles"} lit`,
    section: (start: string, end: string) => `This platform section shows candles ${start}–${end}`,
    previous: "Previous",
    next: "Next",
  },
};

const sectionSize = 32n;
const formatters = {
  zh: new Intl.NumberFormat("zh-CN"),
  en: new Intl.NumberFormat("en-US"),
};

function sectionOf(total: bigint) {
  return total > 0n ? (total - 1n) / sectionSize : 0n;
}

async function requestTotal(token?: string) {
  const response = await fetch("/api/candles", {
    cache: "no-store",
    signal: AbortSignal.timeout(25_000),
    ...(token && {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    }),
  });
  if (!response.ok) throw new Error("Candle request failed");
  const data: unknown = await response.json();
  if (!data || typeof data !== "object" || !("total" in data) ||
      typeof data.total !== "string" || !/^(0|[1-9]\d{0,18})$/.test(data.total)) {
    throw new Error("Candle total unavailable");
  }
  return BigInt(data.total);
}

function Platform({ start, displayed, arriving }: {
  start: bigint;
  displayed: number;
  arriving: bigint | null;
}) {
  const candles = Array.from({ length: displayed }, (_, slot) => {
    // Fill from the centre out. Each slot stays fixed as new candles arrive.
    const row = slot < 9 ? 0 : slot < 17 ? 1 : slot < 25 ? 2 : 3;
    const seat = slot - [0, 9, 17, 25][row];
    const even = row === 1 || row === 2;
    const distance = even ? Math.floor(seat / 2) + 0.5 : Math.ceil(seat / 2);
    const offset = distance * (11 - row * 1.25) * (seat % 2 ? -1 : 1);
    const x = 50 + offset + row * 1.5;
    const id = start + BigInt(slot) + 1n;
    const style = {
      left: `${x}%`,
      top: `${88 - row * 17 - (slot * 7 % 5) * 1.15}%`,
      "--depth": 1 - row * 0.15 - (slot % 3) * 0.045,
      zIndex: 5 - row,
    } as CSSProperties;
    return <span className={id === arriving ? "platform-candle platform-candle-arriving" : "platform-candle"}
      key={String(id)} data-candle={String(id)} style={style}>
      <span className="platform-wax" />
      <span className="platform-flame" />
    </span>;
  });

  return <div id="candle-platform" className="candle-scene" aria-hidden="true">
    {candles}
  </div>;
}

export function CandleStation({ locale }: { locale: Locale }) {
  const text = copy[locale];
  const ritual = memorial[locale];
  const number = (n: bigint) => formatters[locale].format(n);
  const [total, setTotal] = useState<bigint | null>(null);
  const [section, setSection] = useState(0n);
  const [arriving, setArriving] = useState<bigint | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [countFailed, setCountFailed] = useState(false);
  const [error, setError] = useState<"storage" | "failed" | null>(null);
  const inFlight = useRef(false);
  const reading = useRef(false);

  async function refresh() {
    if (reading.current) return;
    reading.current = true;
    try {
      const current = await requestTotal();
      setTotal(previous => previous !== null && previous > current ? previous : current);
      setCountFailed(false);
    } catch {
      setCountFailed(true);
    } finally {
      reading.current = false;
    }
  }

  useEffect(() => {
    function readWhenVisible() {
      if (document.visibilityState !== "visible") return;
      void refresh();
      void browserCandle().then(identity => {
        if (identity?.confirmed) {
          setConfirmed(true);
          setError(null);
        }
      }).catch(() => { /* Report unavailable storage if the visitor attempts to light a candle. */ });
    }
    readWhenVisible();
    document.addEventListener("visibilitychange", readWhenVisible);
    const timer = window.setInterval(readWhenVisible, 45_000);
    return () => {
      document.removeEventListener("visibilitychange", readWhenVisible);
      window.clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    if (arriving === null) return;
    const timer = window.setTimeout(() => setArriving(null), 850);
    return () => window.clearTimeout(timer);
  }, [arriving]);

  function changeSection(step: bigint) {
    setArriving(null);
    setSection(value => value + step);
  }

  async function light() {
    if (confirmed || inFlight.current) return;
    inFlight.current = true;
    setBusy(true);
    setError(null);
    try {
      const identity = await browserCandle(true).catch(() => undefined);
      if (!identity) {
        setError("storage");
        return;
      }
      const current = await requestTotal(identity.token);
      // If this local acknowledgement fails, the same token still retries safely.
      await browserCandle(false, true).catch(() => undefined);
      setTotal(previous => previous !== null && previous > current ? previous : current);
      setSection(sectionOf(current));
      // Only the tab that created this identity can animate its confirmed first attempt.
      if (identity.firstAttempt && current > 0n && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setArriving(current);
      }
      setConfirmed(true);
      setCountFailed(false);
    } catch {
      setError("failed");
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }

  const lastSection = sectionOf(total ?? 0n);
  const start = section * sectionSize;
  const remaining = (total ?? 0n) - start;
  const displayed = remaining > sectionSize ? Number(sectionSize) : Number(remaining > 0n ? remaining : 0n);

  return <section className="candle-ritual" aria-labelledby="candle-station-title">
    <button type="button" className="button candle-button" onClick={light} aria-disabled={confirmed || busy}>
      <span className="mark" aria-hidden="true" />{confirmed ? ritual.lit : busy ? text.saving : ritual.light}
    </button>
    <div className="candle-readout">
      <div role="status" aria-atomic="true">
        <p className="candle-total" data-total={total?.toString()}>
          {total === null ? countFailed ? text.unavailable : text.loading : text.total(number(total))}
        </p>
        {total !== null && countFailed && <p>{text.stale}</p>}
        {lastSection > 0n && <p>{text.section(number(start + 1n), number(start + BigInt(displayed)))}</p>}
      </div>
      {countFailed && <button type="button" className="button button-outline" onClick={refresh}>{text.refresh}</button>}
    </div>
    {lastSection > 0n && <nav className="candle-sections" aria-label={text.station}>
      <button type="button" className="button button-outline" disabled={section === 0n}
        onClick={() => changeSection(-1n)}>{text.previous}</button>
      <button type="button" className="button button-outline" disabled={section >= lastSection}
        onClick={() => changeSection(1n)}>{text.next}</button>
    </nav>}
    <p className={error ? "candle-status" : "visually-hidden"} role="status">{error ? text[error] : confirmed ? text.confirmed : ""}</p>
    <Platform start={start} displayed={displayed} arriving={arriving} />
    <details className="candle-notes">
      <summary id="candle-station-title">{text.station}</summary>
      <p>{text.explain}</p>
    </details>
  </section>;
}

"use client";

import {
  createContext, useContext, useEffect, useRef, useState,
  type KeyboardEvent, type ReactNode, type RefObject,
} from "react";
import {
  branches, categories, offerings, photoOrder, reelLabels,
  type Category, type PhotoKey, type ReelId,
} from "@/data/cafe";

export type Filter = "all" | Category;

function getOpenStatus(branchIndex: number, date: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Manila", weekday: "short", hour: "2-digit",
    minute: "2-digit", hourCycle: "h23",
  }).formatToParts(date);
  const p = Object.fromEntries(parts.map((x) => [x.type, x.value]));
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday);
  const minutes = (Number(p.hour) % 24) * 60 + Number(p.minute);
  const weekend = (d: number) => d === 0 || d === 6;
  let open = false;
  let until = "";
  let opening = 780;
  let opens = "1:00 PM";
  if (branchIndex === 0) {
    opening = 600;
    opens = "10:00 AM";
    const previous = (day + 6) % 7;
    if (weekend(previous) && minutes < 120) {
      open = true;
      until = "2:00 AM";
    } else if (minutes >= 600) {
      open = true;
      until = weekend(day) ? "2:00 AM" : "12:00 MN";
    }
  } else if (minutes >= 780 && minutes < 1320) {
    open = true;
    until = "10:00 PM";
  }
  return {
    open,
    text: open
      ? "Open now · Until " + until
      : "Closed now · Opens " + (minutes < opening ? "" : "tomorrow ") + opens,
  };
}

function useCafeState() {
  const [filter, setFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState("egg");
  const [branchIndex, setBranchIndex] = useState(0);
  const [branchChanged, setBranchChanged] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [tickerPaused, setTickerPaused] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [now, setNow] = useState<Date | null>(null);
  const [activeNav, setActiveNav] = useState<string | null>(null);
  const [activeDock, setActiveDock] = useState<string | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [reelActive, setReelActive] = useState<Record<ReelId, number>>({
    "mobile-offerings": 0, "gallery-reel": 0, "reviews-reel": 0,
  });
  const dialogRef = useRef<HTMLDialogElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const visible = offerings.filter((o) => filter === "all" || o.category === filter);
  const featured = offerings.find((o) => o.id === selected) ?? offerings[0];
  const branch = branches[branchIndex];
  const openStatus = now ? getOpenStatus(branchIndex, now) : null;
  const labels: Record<ReelId, string[]> = {
    ...reelLabels,
    "mobile-offerings": visible.map((o) => o.title),
  };

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width:768px)");
    const desktopQuery = window.matchMedia("(min-width:769px)");
    const reduced = window.matchMedia("(prefers-reduced-motion:reduce)");
    const sync = () => setMobile(mobileQuery.matches);
    const closeDesktopMenu = (e: MediaQueryListEvent) => { if (e.matches) setMenuOpen(false); };
    const updateTime = () => { if (!document.hidden) setNow(new Date()); };
    sync();
    updateTime();
    const timer = window.setInterval(updateTime, 30000);
    mobileQuery.addEventListener("change", sync);
    desktopQuery.addEventListener("change", closeDesktopMenu);
    document.addEventListener("visibilitychange", updateTime);

    let pending = 0;
    const updateProgress = () => {
      pending = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.transform =
          "scaleX(" + (max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0) + ")";
      }
    };
    const onScroll = () => {
      if (!pending) pending = requestAnimationFrame(updateProgress);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    updateProgress();

    const outside = (e: MouseEvent) => {
      if (e.target instanceof Element && !e.target.closest(".header")) setMenuOpen(false);
    };
    const escape = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape" && document.getElementById("main-nav")?.classList.contains("open")) {
        setMenuOpen(false);
        document.getElementById("menu-toggle")?.focus();
      }
    };
    document.addEventListener("click", outside);
    document.addEventListener("keydown", escape);

    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveNav(entry.target.id);
      });
    }, { rootMargin: "-20% 0px -65% 0px" });
    document.querySelectorAll("main section[id]").forEach((s) => navObserver.observe(s));

    const dockObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveDock(entry.target.id);
      });
    }, { rootMargin: "-25% 0px -55% 0px", threshold: 0 });
    document.querySelectorAll("main > section").forEach((s) => dockObserver.observe(s));

    const reveal = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove("reveal-pending");
          reveal.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: "0px 0px -16px 0px" });
    const revealed = Array.from(document.querySelectorAll(
      ".proof-grid,.story-grid,.section-head,.reviews-head,.craft-grid,.branch-layout,.connect-grid"
    ));
    if (!reduced.matches) {
      revealed.forEach((el) => {
        if (el.getBoundingClientRect().top > window.innerHeight) {
          el.classList.add("reveal", "reveal-pending");
          reveal.observe(el);
        }
      });
    }
    const focus = (e: FocusEvent) => {
      if (!(e.target instanceof Element)) return;
      const item = e.target.closest(".reveal-pending");
      if (item) {
        item.classList.remove("reveal-pending");
        reveal.unobserve(item);
      }
    };
    document.addEventListener("focusin", focus);

    return () => {
      window.clearInterval(timer);
      if (pending) cancelAnimationFrame(pending);
      mobileQuery.removeEventListener("change", sync);
      desktopQuery.removeEventListener("change", closeDesktopMenu);
      document.removeEventListener("visibilitychange", updateTime);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateProgress);
      document.removeEventListener("click", outside);
      document.removeEventListener("keydown", escape);
      document.removeEventListener("focusin", focus);
      navObserver.disconnect();
      dockObserver.disconnect();
      reveal.disconnect();
      revealed.forEach((el) => el.classList.remove("reveal-pending"));
    };
  }, []);

  function reelItems(id: ReelId): HTMLElement[] {
    const el = document.getElementById(id);
    if (!el) return [];
    const selector = id === "gallery-reel" ? ".gallery-tile" : id === "reviews-reel" ? ".review-card" : ".mobile-offering";
    return Array.from(el.querySelectorAll<HTMLElement>(selector)).filter((x) => !x.hidden);
  }

  function target(el: HTMLElement, item: HTMLElement) {
    const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
    return Math.max(0, Math.min(
      el.scrollWidth - el.clientWidth,
      el.scrollLeft + item.getBoundingClientRect().left - el.getBoundingClientRect().left - pad
    ));
  }

  function updateReel(id: ReelId) {
    const el = document.getElementById(id);
    if (!el || !window.matchMedia("(max-width:768px)").matches) return;
    const items = reelItems(id);
    if (!items.length) return;
    let best = 0;
    let dist = Infinity;
    items.forEach((item, i) => {
      const d = Math.abs(target(el, item) - el.scrollLeft);
      if (d < dist - 0.5) {
        dist = d;
        best = i;
      }
    });
    setReelActive((prev) => prev[id] === best ? prev : { ...prev, [id]: best });
  }

  function goReel(id: ReelId, index: number, instant = false) {
    const el = document.getElementById(id);
    const items = reelItems(id);
    if (!el || !items.length) return;
    const next = Math.max(0, Math.min(items.length - 1, index));
    const reduced = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    el.scrollTo({ left: target(el, items[next]), behavior: instant || reduced ? "instant" : "smooth" });
  }

  useEffect(() => {
    const ids: ReelId[] = ["mobile-offerings", "gallery-reel", "reviews-reel"];
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        ids.forEach(updateReel);
      });
    };
    window.addEventListener("resize", update, { passive: true });
    update();
    return () => {
      window.removeEventListener("resize", update);
      if (frame) cancelAnimationFrame(frame);
    };
    // Reel helpers only read the DOM and use functional state updates.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mobile]);

  function chooseFilter(next: Filter) {
    setFilter(next);
    const items = offerings.filter((o) => next === "all" || o.category === next);
    setSelected(items[0].id);
    document.getElementById("mobile-offerings")?.scrollTo({ left: 0, behavior: "instant" });
    setReelActive((prev) => ({ ...prev, "mobile-offerings": 0 }));
    const tab = document.getElementById("tab-" + next);
    const list = tab?.parentElement;
    if (tab && list && list.scrollWidth > list.clientWidth) {
      const a = tab.getBoundingClientRect();
      const r = list.getBoundingClientRect();
      if (a.left < r.left + 12) list.scrollBy({ left: a.left - r.left - 20, behavior: "instant" });
      else if (a.right > r.right - 12) list.scrollBy({ left: a.right - r.right + 20, behavior: "instant" });
    }
  }

  function chooseBranch(index: number) {
    setBranchIndex(index);
    setBranchChanged(true);
    setNow(new Date());
  }

  function openPhoto(key: PhotoKey, trigger: HTMLElement) {
    returnFocus.current = trigger;
    setPhotoIndex(Math.max(0, photoOrder.indexOf(key)));
    setLightboxOpen(true);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    document.body.classList.add("locked");
    document.getElementById("lb-close")?.focus();
  }

  function closePhoto() {
    dialogRef.current?.close();
  }

  function photoClosed() {
    setLightboxOpen(false);
    document.body.classList.remove("locked");
    returnFocus.current?.focus({ preventScroll: true });
  }

  function showPhoto(delta: number) {
    setPhotoIndex((i) => (i + delta + photoOrder.length) % photoOrder.length);
  }

  function reelProps(id: ReelId, label: string) {
    return {
      onScroll: () => updateReel(id),
      onKeyDown: (e: KeyboardEvent<HTMLDivElement>) => {
        if (!mobile) return;
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          goReel(id, reelActive[id] + (e.key === "ArrowRight" ? 1 : -1), true);
        }
      },
      tabIndex: mobile ? 0 : undefined,
      role: mobile ? "region" : undefined,
      "aria-label": mobile ? label : undefined,
    };
  }

  return {
    filter, chooseFilter, visible, featured, setSelected,
    branchIndex, branch, chooseBranch, branchChanged, openStatus,
    mapOpen, setMapOpen, menuOpen, setMenuOpen, tickerPaused, setTickerPaused,
    mobile, activeNav, activeDock, photoIndex, lightboxOpen,
    openPhoto, closePhoto, photoClosed, showPhoto,
    dialogRef, progressRef, touchStart,
    reelActive, labels, goReel, reelProps,
  };
}

export function tabKeys(
  e: KeyboardEvent<HTMLButtonElement>,
  index: number,
  count: number,
  select: (index: number) => void
) {
  let next: number | null = null;
  if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (index + 1) % count;
  if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (index - 1 + count) % count;
  if (e.key === "Home") next = 0;
  if (e.key === "End") next = count - 1;
  if (next !== null) {
    e.preventDefault();
    const tabs = e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    tabs?.[next]?.focus();
    select(next);
  }
}

type CafeContextValue = ReturnType<typeof useCafeState>;
const CafeContext = createContext<CafeContextValue | null>(null);

export function CafeProvider({ children }: { children: ReactNode }) {
  const value = useCafeState();
  return <CafeContext.Provider value={value}>{children}</CafeContext.Provider>;
}

export function useCafe() {
  const value = useContext(CafeContext);
  if (!value) throw new Error("useCafe must be used within CafeProvider");
  return value;
}

export const filters: Filter[] = ["all", ...(Object.keys(categories) as Category[])];
export type DialogRef = RefObject<HTMLDialogElement | null>;

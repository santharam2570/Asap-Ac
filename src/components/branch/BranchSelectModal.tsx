"use client";

import { useEffect, useId, useMemo, useRef } from "react";
import { useBranch } from "@/components/branch/BranchProvider";
import { Icon } from "@/components/ui/Icon";
import { branches } from "@/config/site";
import { categories } from "@/data/categories";
import { courses } from "@/data/courses";
import { branchLabels, type BranchId } from "@/lib/branch";
import type { CategoryId } from "@/types/course";

const BRANCH_ORDER: BranchId[] = ["coimbatore", "trichy"];

const branchMeta: Record<BranchId, { area: string }> = {
  coimbatore: { area: "Peelamedu" },
  trichy: { area: "Cantonment" },
};

const AUTO_SHOWN_KEY = "asap-branch-modal-auto-shown";
const SCROLLS_BEFORE_MODAL = 3;
const GESTURE_GAP_MS = 400;

function courseFromHref(href: string | null) {
  if (!href) return null;
  const path = href.split("?")[0] ?? href;
  const match = path.match(/^\/courses\/([^/]+)/);
  if (!match) return null;
  return courses.find((c) => c.slug === match[1]) ?? null;
}

function listingLabelFromHref(href: string | null) {
  if (!href) return null;
  const [path, query = ""] = href.split("?");
  if (path !== "/courses") return null;
  const category = new URLSearchParams(query).get("category") as CategoryId | null;
  if (category) {
    const cat = categories.find((c) => c.id === category);
    return cat ? cat.name : "SAP courses";
  }
  return "All SAP courses";
}

export function BranchSelectModal() {
  const titleId = useId();
  const {
    branchId,
    setBranch,
    isPending,
    modalOpen,
    openBranchModal,
    closeBranchModal,
    label,
    pendingHref,
  } = useBranch();
  const scrollDowns = useRef(0);
  const inGesture = useRef(false);
  const lastY = useRef(0);
  const gestureTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const pendingCourse = useMemo(() => courseFromHref(pendingHref), [pendingHref]);
  const listingLabel = useMemo(() => listingLabelFromHref(pendingHref), [pendingHref]);
  const isCourseFlow = Boolean(pendingHref);

  useEffect(() => {
    if (branchId) return;

    lastY.current = typeof window !== "undefined" ? window.scrollY : 0;

    const markAutoShown = () => {
      try {
        sessionStorage.setItem(AUTO_SHOWN_KEY, "1");
      } catch {
        /* ignore */
      }
    };

    const alreadyShown = () => {
      try {
        return sessionStorage.getItem(AUTO_SHOWN_KEY) === "1";
      } catch {
        return false;
      }
    };

    const trigger = () => {
      if (alreadyShown()) return;
      markAutoShown();
      openBranchModal();
    };

    const onScroll = () => {
      if (branchId || alreadyShown()) return;
      const y = window.scrollY;
      const goingDown = y > lastY.current + 10;
      lastY.current = y;
      if (!goingDown) return;

      if (!inGesture.current) {
        inGesture.current = true;
        scrollDowns.current += 1;
        if (scrollDowns.current >= SCROLLS_BEFORE_MODAL) trigger();
      }

      if (gestureTimer.current) clearTimeout(gestureTimer.current);
      gestureTimer.current = setTimeout(() => {
        inGesture.current = false;
      }, GESTURE_GAP_MS);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (gestureTimer.current) clearTimeout(gestureTimer.current);
    };
  }, [branchId, openBranchModal]);

  useEffect(() => {
    if (!modalOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [modalOpen]);

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeBranchModal();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalOpen, closeBranchModal]);

  if (!modalOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6" role="presentation">
      <button
        type="button"
        aria-label="Close branch selection"
        className="absolute inset-0 bg-ink-950/70 backdrop-blur-sm animate-fade-up"
        onClick={closeBranchModal}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 w-full max-w-2xl overflow-hidden rounded-[1.75rem] border border-ink-100 bg-white shadow-2xl shadow-ink-950/30 animate-zoom-in"
      >
        <div className="relative overflow-hidden bg-ink-950 px-6 py-7 text-center sm:px-8 sm:py-8">
          <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60" aria-hidden />
          <div
            className="pointer-events-none absolute top-1/2 left-1/2 size-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-600/30 blur-3xl"
            aria-hidden
          />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              closeBranchModal();
            }}
            className="absolute top-4 right-4 z-20 flex size-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            aria-label="Close"
          >
            <Icon name="close" className="size-4" />
          </button>
          <p className="relative z-0 text-xs font-bold tracking-[0.2em] text-brand-300 uppercase">
            {isCourseFlow ? "Continue to course" : "Choose your centre"}
          </p>
          <h2 id={titleId} className="relative z-0 mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
            Select your <span className="text-brand-400">branch</span>
          </h2>
          <p className="relative z-0 mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-300">
            {pendingCourse
              ? "Choose Coimbatore or Trichy to open this course with that branch's location, phone, WhatsApp, duration details and local contact information."
              : listingLabel
                ? "Choose Coimbatore or Trichy to browse courses with that branch's phone, address, WhatsApp and classroom details."
                : branchId
                  ? `Currently viewing ${label}. Switch below to update contact details across the site.`
                  : "Choose Coimbatore or Trichy to personalise phone numbers, address, WhatsApp, maps and local course details across the site."}
          </p>
        </div>

        {pendingCourse && (
          <div className="border-b border-ink-100 bg-ink-50/80 px-5 py-4 sm:px-6">
            <p className="text-[11px] font-bold tracking-[0.18em] text-brand-600 uppercase">Selected course</p>
            <p className="mt-1 font-display text-lg font-extrabold text-ink-950">{pendingCourse.title}</p>
            <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-ink-500">{pendingCourse.summary}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink-700 ring-1 ring-ink-100">
                <Icon name="calendar" className="size-3.5 text-brand-600" />
                {pendingCourse.durationWeeks} weeks
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink-700 ring-1 ring-ink-100">
                <Icon name="clock" className="size-3.5 text-brand-600" />
                {pendingCourse.hours} hours
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink-700 ring-1 ring-ink-100">
                <Icon name="signal" className="size-3.5 text-brand-600" />
                {pendingCourse.level}
              </span>
              {pendingCourse.code && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink-700 ring-1 ring-ink-100">
                  {pendingCourse.code}
                </span>
              )}
            </div>
          </div>
        )}

        {listingLabel && !pendingCourse && (
          <div className="border-b border-ink-100 bg-ink-50/80 px-5 py-4 sm:px-6">
            <p className="text-[11px] font-bold tracking-[0.18em] text-brand-600 uppercase">Browsing</p>
            <p className="mt-1 font-display text-lg font-extrabold text-ink-950">{listingLabel}</p>
            <p className="mt-1 text-sm text-ink-500">
              After you pick a branch, course pages will show that centre&apos;s contact details and location.
            </p>
          </div>
        )}

        <div className="grid gap-3 p-5 sm:grid-cols-2 sm:gap-4 sm:p-6">
          {BRANCH_ORDER.map((id) => {
            const branch = branches.find((b) => b.id === id)!;
            const active = branchId === id;
            return (
              <button
                key={id}
                type="button"
                disabled={isPending}
                onClick={() => setBranch(id)}
                aria-pressed={active}
                className={`group flex flex-col rounded-2xl border p-5 text-left transition-all duration-300 ${
                  active
                    ? "border-brand-500 bg-brand-50 shadow-md shadow-brand-900/10 ring-2 ring-brand-500/30"
                    : "border-ink-100 bg-white hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-900/5"
                } ${isPending ? "cursor-wait opacity-80" : ""}`}
              >
                <span className="flex items-start justify-between gap-2">
                  <span
                    className={`flex size-11 items-center justify-center rounded-xl transition-colors ${
                      active
                        ? "bg-brand-600 text-white"
                        : "bg-brand-50 text-brand-600 group-hover:bg-brand-600 group-hover:text-white"
                    }`}
                  >
                    <Icon name="building" className="size-5" />
                  </span>
                  {active && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-brand-600 px-2 py-0.5 text-[10px] font-bold tracking-wide text-white uppercase">
                      <Icon name="check" className="size-3" strokeWidth={3} />
                      Active
                    </span>
                  )}
                </span>
                <span className="mt-4 font-display text-lg font-extrabold text-ink-950">
                  {branchLabels[id]} Branch
                </span>
                <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-brand-600">
                  <Icon name="pin" className="size-3.5" />
                  {branchMeta[id].area}
                </span>
                <span className="mt-3 text-xs leading-relaxed text-ink-500">
                  {branch.addressLines[0]}
                  <br />
                  {branch.addressLines[branch.addressLines.length - 1]}
                </span>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-ink-700">
                  <Icon name="phone" className="size-3.5 text-brand-600" />
                  {branch.phone}
                </span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700">
                  {pendingCourse
                    ? `View course in ${branchLabels[id]}`
                    : active
                      ? "Selected"
                      : `Continue with ${branchLabels[id]}`}
                  <Icon
                    name="arrowRight"
                    className={`size-4 transition-transform ${active ? "" : "group-hover:translate-x-1"}`}
                  />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

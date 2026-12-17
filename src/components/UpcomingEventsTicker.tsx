import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, ChevronLeft, ChevronRight, Globe, MapPin, Timer } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getEffectiveEventMode } from '../config/rbacAndData';

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getCountdownParts(targetMs: number, nowMs: number): CountdownParts {
  const diffSec = Math.max(0, Math.floor((targetMs - nowMs) / 1000));
  const days = Math.floor(diffSec / 86400);
  const hours = Math.floor((diffSec % 86400) / 3600);
  const minutes = Math.floor((diffSec % 3600) / 60);
  const seconds = diffSec % 60;
  return { days, hours, minutes, seconds };
}

const pad2 = (n: number) => String(n).padStart(2, '0');

export const UpcomingEventsTicker: React.FC = () => {
  const { events } = useApp();
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [manualIndex, setManualIndex] = useState<number | null>(null);

  // 1-second live countdown clock
  useEffect(() => {
    const timer = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Sort upcoming approved events chronologically
  const upcomingEvents = useMemo(() => {
    return events
      .filter((ev) => {
        if (ev.status !== 'approved') return false;
        const ts = new Date(ev.dateISO).getTime();
        return Number.isFinite(ts) && ts > nowMs;
      })
      .sort((a, b) => new Date(a.dateISO).getTime() - new Date(b.dateISO).getTime());
  }, [events, nowMs]);

  const defaultIndex = useMemo(() => {
    if (upcomingEvents.length === 0) return 0;
    const contestOrWorkshopIdx = upcomingEvents.findIndex(
      (ev) => ev.category === 'Contest' || ev.category === 'Workshop'
    );
    return contestOrWorkshopIdx >= 0 ? contestOrWorkshopIdx : 0;
  }, [upcomingEvents]);

  const activeIndex = useMemo(() => {
    if (upcomingEvents.length === 0) return 0;
    if (manualIndex === null) return defaultIndex;
    return ((manualIndex % upcomingEvents.length) + upcomingEvents.length) % upcomingEvents.length;
  }, [upcomingEvents.length, manualIndex, defaultIndex]);

  const activeEvent = upcomingEvents[activeIndex];

  const handlePrev = () => {
    if (upcomingEvents.length <= 1) return;
    setManualIndex(activeIndex - 1);
  };

  const handleNext = () => {
    if (upcomingEvents.length <= 1) return;
    setManualIndex(activeIndex + 1);
  };

  if (!activeEvent) {
    return (
      <div className="interactive-card w-full card-pad-lg rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#121821] flex flex-col justify-between">
        <div>
          <p className="font-mono text-xs font-semibold text-[#009942] dark:text-[#00EA64]">
            Next Up on Campus
          </p>
          <h3 className="font-mono text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-2">
            Upcoming Schedule
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
            New coding contests, DSA workshops, and placement bootcamps are being scheduled. Browse
            past campus events or check back soon.
          </p>
        </div>
        <div className="mt-stack-sm pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
            0 upcoming events scheduled
          </span>
          <Link
            to="/events"
            className="interactive-transition px-4 py-2 rounded-md text-xs font-semibold bg-[#00EA64] text-[#0B0F14] hover:bg-[#00d35a] whitespace-nowrap shrink-0"
          >
            View All Events
          </Link>
        </div>
      </div>
    );
  }

  const targetMs = new Date(activeEvent.dateISO).getTime();
  const countdown = getCountdownParts(targetMs, nowMs);
  const formattedDate = new Date(activeEvent.dateISO).toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
  const isOnline = getEffectiveEventMode(activeEvent) === 'online';

  return (
    <div
      aria-label="Next Up on Campus Live Countdown"
      className="interactive-card w-full card-pad-lg rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#121821] flex flex-col justify-between"
    >
      <div className="space-y-4">
        {/* Top Row: Kicker + Switcher */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#009942] dark:text-[#00EA64]">
            <Timer className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Next Up on Campus · {activeEvent.category}</span>
          </div>

          {upcomingEvents.length > 1 && (
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous upcoming event"
                className="interactive-transition p-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-[#00EA64] hover:text-slate-900 dark:hover:text-white"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <span className="font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400 px-1.5 whitespace-nowrap">
                {activeIndex + 1}/{upcomingEvents.length}
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next upcoming event"
                className="interactive-transition p-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-[#00EA64] hover:text-slate-900 dark:hover:text-white"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Event Title & Metadata */}
        <div>
          <h3 className="font-mono text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug">
            <Link
              to={`/events/${encodeURIComponent(activeEvent.id)}`}
              className="interactive-transition hover:text-[#009942] dark:hover:text-[#00EA64]"
            >
              {activeEvent.title}
            </Link>
          </h3>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-mono text-slate-500 dark:text-slate-400 mt-2.5">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#009942] dark:text-[#00EA64] shrink-0" />
              <span>{formattedDate}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              {isOnline ? (
                <Globe className="w-3.5 h-3.5 text-[#009942] dark:text-[#00EA64] shrink-0" />
              ) : (
                <MapPin className="w-3.5 h-3.5 text-[#009942] dark:text-[#00EA64] shrink-0" />
              )}
              <span>{activeEvent.venue}</span>
            </span>
            <span>{activeEvent.membersOnly ? 'Members Only' : 'Open to All'}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
          {activeEvent.description}
        </p>

        {/* Flat Live Ticking Countdown Strip */}
        <div
          className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3"
          aria-live="off"
          aria-label={`Starts in ${countdown.days} days, ${countdown.hours} hours, ${countdown.minutes} minutes, ${countdown.seconds} seconds`}
        >
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
            Starts in
          </span>
          <div className="flex items-baseline gap-3 sm:gap-4 font-mono tabular-nums">
            <div className="flex items-baseline gap-1">
              <span className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {pad2(countdown.days)}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">d</span>
            </div>
            <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
              :
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {pad2(countdown.hours)}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">h</span>
            </div>
            <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
              :
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {pad2(countdown.minutes)}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">m</span>
            </div>
            <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
              :
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-lg sm:text-xl font-bold text-[#009942] dark:text-[#00EA64]">
                {pad2(countdown.seconds)}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">s</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="mt-stack-sm pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {upcomingEvents.length} upcoming event{upcomingEvents.length === 1 ? '' : 's'} scheduled
        </span>
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/events"
            className="interactive-transition text-xs font-mono text-slate-600 dark:text-slate-300 hover:text-[#009942] dark:hover:text-[#00EA64] whitespace-nowrap"
          >
            All Events
          </Link>
          <Link
            to={`/events/${encodeURIComponent(activeEvent.id)}`}
            className="interactive-transition px-4 py-2 rounded-md text-xs font-semibold bg-[#00EA64] text-[#0B0F14] hover:bg-[#00d35a] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <span>Event Details &amp; RSVP</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
};

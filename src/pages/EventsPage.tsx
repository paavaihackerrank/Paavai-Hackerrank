import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  Globe,
  Lock,
  MapPin,
  QrCode,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SafeImage } from '../components/SafeImage';
import { DriveDocumentViewer } from '../components/DriveDocumentViewer';
import { SectionDivider } from '../components/SectionDivider';
import { PageSeo, toAbsoluteUrl } from '../components/PageSeo';
import { CHAPTER_IMAGES, getEffectiveEventMode } from '../config/rbacAndData';

function formatCountdown(targetISO: string, nowMs: number) {
  const diff = new Date(targetISO).getTime() - nowMs;
  if (diff <= 0) return null;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export const EventsPage: React.FC = () => {
  const {
    events,
    registrations,
    currentUser,
    can,
    registerForEvent,
    cancelRegistration,
  } = useApp();

  const [searchParams, setSearchParams] = useSearchParams();
  const queryFilter = (searchParams.get('q') || '').trim();
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'members' | 'past'>('all');
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [viewerDoc, setViewerDoc] = useState<{ url: string; title: string; subtitle?: string } | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  // Only approved events appear on the public Events page
  const approvedEvents = useMemo(
    () =>
      events
        .filter((e) => e.status === 'approved')
        .sort((a, b) => new Date(b.dateISO).getTime() - new Date(a.dateISO).getTime()),
    [events]
  );

  const filteredEvents = useMemo(() => {
    const qLower = queryFilter.toLowerCase();
    return approvedEvents.filter((ev) => {
      const isUpcoming = new Date(ev.dateISO).getTime() > nowMs;
      if (filter === 'upcoming' && !isUpcoming) return false;
      if (filter === 'past' && isUpcoming) return false;
      if (filter === 'members' && !ev.membersOnly) return false;
      if (qLower) {
        const hay = `${ev.title} ${ev.category} ${ev.venue} ${ev.description}`.toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });
  }, [approvedEvents, filter, nowMs, queryFilter]);

  const nextEvent = approvedEvents.find((e) => new Date(e.dateISO).getTime() > nowMs) || approvedEvents[0];

  const { upcomingEvents, pastEvents } = useMemo(() => {
    const upcoming: typeof filteredEvents = [];
    const past: typeof filteredEvents = [];
    for (const ev of filteredEvents) {
      if (new Date(ev.dateISO).getTime() > nowMs) {
        upcoming.push(ev);
      } else {
        past.push(ev);
      }
    }
    return { upcomingEvents: upcoming, pastEvents: past };
  }, [filteredEvents, nowMs]);

  const showSplitSections = filter === 'all' && upcomingEvents.length > 0 && pastEvents.length > 0;

  const renderEventCard = (ev: (typeof filteredEvents)[number]) => {
    const countdown = formatCountdown(ev.dateISO, nowMs);
    const isPast = !countdown;
    const regCount = registrations.filter((r) => r.eventId === ev.id).length;
    const isRegistered = Boolean(
      currentUser &&
        registrations.some((r) => r.eventId === ev.id && r.userId === currentUser.id)
    );
    const isMembersBlockedForGuest = !currentUser;

    return (
      <article
        key={ev.id}
        className="interactive-card rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121821] flex flex-col"
      >
        <div className="aspect-[16/9] relative overflow-hidden bg-slate-900">
          <SafeImage
            src={ev.bannerImage}
            alt={ev.title}
            className="w-full h-full object-cover"
            fallbackTitle={ev.title}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14]/95 via-[#0B0F14]/45 to-transparent" />
          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-3 text-xs font-mono text-slate-100">
            <span className="min-w-0 truncate">
              {ev.category}
              {getEffectiveEventMode(ev) === 'online'
                ? ' · Online'
                : getEffectiveEventMode(ev) === 'hybrid'
                ? ' · Hybrid'
                : ''}{' '}
              · {ev.membersOnly ? 'Members Only' : 'Open Event'}
            </span>
            <span className="tabular-nums whitespace-nowrap shrink-0">
              {regCount} / {ev.capacity} seats
            </span>
          </div>
        </div>

        <div className="card-pad flex-1 flex flex-col justify-between stack-gap-sm">
          <div className="space-y-3">
            <h2 className="font-mono text-xl font-bold text-slate-900 dark:text-white">
              <Link
                to={`/events/${encodeURIComponent(ev.id)}`}
                className="interactive-transition hover:text-[#009942] dark:hover:text-[#00EA64]"
              >
                {ev.title}
              </Link>
            </h2>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                {new Date(ev.dateISO).toLocaleString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
              <span className="inline-flex items-center gap-1.5">
                {getEffectiveEventMode(ev) === 'online' ? (
                  <Globe className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                ) : (
                  <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                )}
                {ev.venue}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                Host: {ev.createdByName}
              </span>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
              {ev.description}
            </p>

            {ev.unstopUrl && (
              <div className="p-3 rounded-lg border border-sky-500/30 bg-sky-500/5 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-sky-800 dark:text-sky-300">
                  <span className="font-semibold">Unstop Synced</span>
                  {ev.unstopRegistrationsCount !== undefined && (
                    <span className="tabular-nums">
                      {ev.unstopRegistrationsCount.toLocaleString('en-IN')} registered
                    </span>
                  )}
                  {ev.unstopMode && <span>· {ev.unstopMode}</span>}
                  {ev.unstopPrize && <span>· Prize: {ev.unstopPrize}</span>}
                </div>
                <a
                  href={ev.unstopUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive-transition inline-flex items-center gap-1 font-mono font-semibold text-sky-700 dark:text-sky-300 hover:underline whitespace-nowrap shrink-0"
                >
                  <span>Unstop</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>

          {/* Live Countdown Timer */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-4">
            {countdown ? (
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400">
                  <Clock className="w-3.5 h-3.5 text-[#009942] dark:text-[#00EA64]" aria-hidden="true" />
                  Starts in
                </span>
                <div className="flex items-center gap-3 font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-white">
                  <span>{String(countdown.days).padStart(2, '0')}d</span>
                  <span className="text-slate-400">:</span>
                  <span>{String(countdown.hours).padStart(2, '0')}h</span>
                  <span className="text-slate-400">:</span>
                  <span>{String(countdown.minutes).padStart(2, '0')}m</span>
                  <span className="text-slate-400">:</span>
                  <span className="text-[#009942] dark:text-[#00EA64]">
                    {String(countdown.seconds).padStart(2, '0')}s
                  </span>
                </div>
              </div>
            ) : (
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                Event completed · Recap available in Gallery
              </p>
            )}

            {/* Action Row */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                <Link
                  to={`/events/${encodeURIComponent(ev.id)}`}
                  className="interactive-transition text-xs font-mono font-semibold text-[#009942] dark:text-[#00EA64] hover:underline whitespace-nowrap"
                >
                  View Details →
                </Link>
                {ev.documentUrl && (
                  <button
                    type="button"
                    onClick={() =>
                      setViewerDoc({
                        url: ev.documentUrl!,
                        title: `${ev.title} — Event Document`,
                        subtitle: `${ev.category} · ${ev.venue}`,
                      })
                    }
                    className="interactive-transition inline-flex items-center gap-1 text-xs font-mono text-slate-600 dark:text-slate-300 hover:text-[#009942] dark:hover:text-[#00EA64] whitespace-nowrap"
                  >
                    <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Event Doc</span>
                  </button>
                )}
              </div>

              {isPast ? (
                <span className="text-xs font-mono text-slate-500">Registration closed</span>
              ) : isRegistered ? (
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-[#009942] dark:text-[#00EA64]">
                    <CheckCircle2 className="w-4 h-4" />
                    Registered
                  </span>
                  <button
                    type="button"
                    onClick={() => cancelRegistration(ev.id)}
                    className="interactive-transition px-3 py-1.5 rounded-md text-xs font-medium border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-red-500"
                  >
                    Cancel
                  </button>
                </div>
              ) : isMembersBlockedForGuest ? (
                <Link
                  to="/login"
                  className="interactive-transition px-4 py-2 rounded-md text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-[#00EA64] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Login to Register</span>
                </Link>
              ) : can('canRegisterForEvents') ? (
                <button
                  type="button"
                  onClick={() => registerForEvent(ev.id)}
                  className="interactive-transition px-4 py-2 rounded-md text-xs font-semibold bg-[#00EA64] text-[#0B0F14] hover:bg-[#00d35a] whitespace-nowrap shrink-0"
                >
                  Register Now
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="page-shell">
      <PageSeo
        title={queryFilter ? `Events matching "${queryFilter}"` : 'Events & Coding Sprints'}
        description={
          queryFilter
            ? `Browse ${filteredEvents.length} HackerRank Campus Crew coding events matching "${queryFilter}" at Paavai Engineering College.`
            : `Browse ${approvedEvents.length} upcoming coding contests, DSA workshops, and hackathons hosted by HackerRank Campus Crew at Paavai Engineering College.`
        }
        canonicalPath="/events"
        image={nextEvent?.bannerImage || CHAPTER_IMAGES.hackathonArena}
        keywords={['Coding Contests', 'DSA Workshops', 'Hackathons', 'Paavai Events']}
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'HackerRank Campus Crew Events',
          itemListElement: approvedEvents.slice(0, 10).map((ev, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            url: toAbsoluteUrl(`/events/${encodeURIComponent(ev.id)}`),
            name: ev.title,
          })),
        }}
      />
      <header className="flex flex-col md:flex-row md:items-end justify-between grid-gutter">
        <div className="space-y-3 max-w-2xl">
          <p className="font-mono text-xs font-semibold text-[#009942] dark:text-[#00EA64]">
            Campus Schedule · Contests & Technical Labs
          </p>
          <h1 className="font-mono text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Events & Coding Sprints
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Browse upcoming algorithmic contests, workshops, and bootcamps at Paavai Engineering
            College. Sign in to reserve your seat.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-start md:self-auto max-w-full">
          <Link
            to="/checkin"
            className="interactive-transition h-9 px-3.5 rounded-lg text-xs font-mono font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#121821] text-slate-800 dark:text-slate-100 hover:border-[#00EA64] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <QrCode className="w-3.5 h-3.5 text-[#009942] dark:text-[#00EA64]" aria-hidden="true" />
            <span>QR Check-In</span>
          </Link>

          {/* Segmented Filter Control */}
          <div className="h-9 flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-[#121821] border border-slate-200 dark:border-slate-800 overflow-x-auto max-w-full">
            {(
              [
                ['all', 'All'],
                ['upcoming', 'Upcoming'],
                ['members', 'Members'],
                ['past', 'Past'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`interactive-transition h-7 px-2.5 sm:px-3 rounded-md text-xs font-medium inline-flex items-center whitespace-nowrap shrink-0 ${
                  filter === key
                    ? 'bg-white dark:bg-[#1B2432] text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <SectionDivider contained={false} spacing="compact" />

      {queryFilter && (
        <div className="px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121821] flex items-center justify-between gap-3 text-xs font-mono">
          <span className="text-slate-600 dark:text-slate-300">
            Showing events matching <strong className="text-slate-900 dark:text-white">&quot;{queryFilter}&quot;</strong> ({filteredEvents.length})
          </span>
          <button
            type="button"
            onClick={() => {
              const next = new URLSearchParams(searchParams);
              next.delete('q');
              setSearchParams(next);
            }}
            className="text-[#009942] dark:text-[#00EA64] hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Clear filter</span>
          </button>
        </div>
      )}

      {filteredEvents.length === 0 ? (
        <div className="card-pad-lg space-section-y-sm text-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121821]">
          <p className="font-mono text-sm text-slate-600 dark:text-slate-400">
            No events match this filter right now.
          </p>
        </div>
      ) : showSplitSections ? (
        <div className="flex flex-col">
          <section aria-label="Upcoming Campus Events" className="grid grid-cols-1 md:grid-cols-2 grid-gutter">
            {upcomingEvents.map(renderEventCard)}
          </section>

          <SectionDivider contained={false} label="Completed & Past Events" />

          <section aria-label="Past Campus Events" className="grid grid-cols-1 md:grid-cols-2 grid-gutter">
            {pastEvents.map(renderEventCard)}
          </section>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 grid-gutter">
          {filteredEvents.map(renderEventCard)}
        </div>
      )}

      <DriveDocumentViewer
        url={viewerDoc?.url ?? null}
        title={viewerDoc?.title}
        subtitle={viewerDoc?.subtitle}
        onClose={() => setViewerDoc(null)}
      />
    </div>
  );
};

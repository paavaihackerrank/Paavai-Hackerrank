import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Calendar, ChevronRight, Code2, Megaphone, Trophy, Users } from 'lucide-react';
import { CHAPTER_IMAGES } from '../config/rbacAndData';
import { mergeLearningResources } from '../config/curatedResources';
import { useApp } from '../context/AppContext';
import { SafeImage } from '../components/SafeImage';
import { MemberSpotlight } from '../components/MemberSpotlight';
import { SectionDivider } from '../components/SectionDivider';
import { UpcomingEventsTicker } from '../components/UpcomingEventsTicker';
import { PageSeo, SITE_NAME } from '../components/PageSeo';

export const HomePage: React.FC = () => {
  const {
    siteSettings,
    announcements,
    events,
    leaderboard,
    resources,
    teamMembers,
    currentUser,
    can,
  } = useApp();

  const approvedAnnouncements = useMemo(
    () => announcements.filter((a) => a.status === 'approved'),
    [announcements]
  );
  const approvedEvents = useMemo(
    () => events.filter((e) => e.status === 'approved'),
    [events]
  );

  const topThree = useMemo(
    () => [...leaderboard].sort((a, b) => b.score - a.score).slice(0, 3),
    [leaderboard]
  );
  const totalProblemsSolved = useMemo(
    () => leaderboard.reduce((sum, entry) => sum + (Number(entry.problemsSolved) || 0), 0),
    [leaderboard]
  );
  const allResources = useMemo(() => mergeLearningResources(resources), [resources]);
  const activeTracksCount = useMemo(
    () => new Set(allResources.map((r) => r.track)).size,
    [allResources]
  );

  return (
    <div>
      <PageSeo
        title={SITE_NAME}
        description={`${siteSettings.tagline} Official competitive programming hub, live events, campus leaderboard, and DSA learning roadmaps of ${siteSettings.chapterName} at ${siteSettings.collegeName}.`}
        canonicalPath="/"
        image={CHAPTER_IMAGES.hero}
        imageAlt="HackerRank Campus Crew coding session at Paavai Engineering College"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'EducationalOrganization',
          name: `${siteSettings.chapterName} – ${siteSettings.collegeName}`,
          description:
            'Official student-led competitive programming and computer science community at Paavai Engineering College, Namakkal.',
          slogan: siteSettings.tagline,
          address: {
            '@type': 'PostalAddress',
            streetAddress: siteSettings.campusLocation,
            addressLocality: 'Namakkal',
            addressRegion: 'Tamil Nadu',
            postalCode: '637018',
            addressCountry: 'IN',
          },
        }}
      />
      {/* Approved Campus Announcement Strip */}
      {approvedAnnouncements.length > 0 && (
        <div className="overflow-hidden border-b border-slate-200 dark:border-slate-800/80 bg-slate-100/90 dark:bg-[#101720]">
          <div className="layout-container py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 text-xs">
            <div className="flex items-start sm:items-center gap-2.5 min-w-0 flex-1">
              <Megaphone className="w-3.5 h-3.5 mt-0.5 sm:mt-0 text-[#009942] dark:text-[#00EA64] shrink-0" aria-hidden="true" />
              <p className="min-w-0 flex-1 line-clamp-2 sm:truncate text-slate-600 dark:text-slate-300 leading-snug">
                <strong className="font-mono font-semibold text-slate-900 dark:text-white mr-1.5">
                  {approvedAnnouncements[0].title}:
                </strong>
                <span>{approvedAnnouncements[0].message}</span>
              </p>
            </div>
            <Link
              to="/events"
              className="interactive-transition font-mono text-[#009942] dark:text-[#00EA64] hover:underline whitespace-nowrap shrink-0 inline-flex items-center gap-1 self-start sm:self-auto"
            >
              <span>View schedule</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-tech-grid py-[var(--space-hero-y)]">
        <div className="layout-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 grid-gutter items-stretch">
            {/* Left Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 min-w-0 flex flex-col justify-center stack-y-sm"
            >
              <p className="font-mono text-xs sm:text-sm font-medium text-[#009942] dark:text-[#00EA64] break-words">
                {siteSettings.chapterName} · {siteSettings.collegeName}
              </p>

              <h1 className="font-mono text-fluid-hero font-bold text-slate-900 dark:text-white">
                {siteSettings.tagline}
              </h1>

              <p className="text-sm min-[360px]:text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                The official student-led competitive programming community at{' '}
                <span className="font-medium text-slate-900 dark:text-white">
                  {siteSettings.collegeName}
                </span>
                . Practice structured DSA roadmaps, compete in weekly timed contests, and climb the
                verified campus leaderboard alongside peers across every engineering department.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {can('canSubmitJoinRequest') && siteSettings.applicationsOpen ? (
                  <Link
                    to="/join"
                    className="interactive-transition w-full min-[420px]:w-auto h-11 px-4 min-[360px]:px-6 rounded-lg font-semibold text-sm border border-transparent bg-[#00EA64] text-[#0B0F14] hover:bg-[#00d35a] inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
                  >
                    <span>Request to Join</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                ) : can('canAccessCrewDashboard') ? (
                  <Link
                    to="/dashboard"
                    className="interactive-transition w-full min-[420px]:w-auto h-11 px-4 min-[360px]:px-6 rounded-lg font-semibold text-sm border border-transparent bg-[#00EA64] text-[#0B0F14] hover:bg-[#00d35a] inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
                  >
                    <span>Open Crew Dashboard</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                ) : (
                  <Link
                    to="/resources"
                    className="interactive-transition w-full min-[420px]:w-auto h-11 px-4 min-[360px]:px-6 rounded-lg font-semibold text-sm border border-transparent bg-[#00EA64] text-[#0B0F14] hover:bg-[#00d35a] inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
                  >
                    <span>Start Learning Roadmap</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                )}

                <Link
                  to="/events"
                  className="interactive-transition w-full min-[420px]:w-auto h-11 px-4 min-[360px]:px-6 rounded-lg font-medium text-sm border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-[#00EA64] inline-flex items-center justify-center whitespace-nowrap shrink-0"
                >
                  Explore Events
                </Link>
              </div>
            </motion.div>

            {/* Right Visual Anchor (16:9 / stretched cleanly) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 min-w-0"
            >
              <div className="relative h-full min-h-[220px] min-[360px]:min-h-[280px] lg:min-h-[400px] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900">
                <SafeImage
                  src={CHAPTER_IMAGES.hero}
                  alt="Paavai Engineering College students collaborating during a HackerRank Campus Crew coding session"
                  className="w-full h-full object-cover"
                  fallbackTitle="Paavai Campus Coding Lab"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14]/90 via-[#0B0F14]/30 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 card-pad text-white">
                  <p className="font-mono text-xs text-[#00EA64]">
                    Namakkal Campus · Weekly Algorithmic Labs
                  </p>
                  <p className="text-sm sm:text-base font-medium mt-1 text-slate-100">
                    Hands-on problem solving across CSE, IT, AI & DS, Cyber Security, and ECE.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Full-width Quantitative Proof Strip below Hero Split (100% live from Firestore) */}
          <div className="mt-stack pt-stack border-t border-slate-200 dark:border-slate-800/90 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 grid-gutter">
            <div>
              <p className="font-mono text-2xl sm:text-3xl font-bold tabular-nums text-slate-900 dark:text-white">
                {teamMembers.length}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                Active Campus Lead &amp; Crew mentors
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl sm:text-3xl font-bold tabular-nums text-slate-900 dark:text-white">
                {approvedEvents.length}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                Published campus contests &amp; workshops
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl sm:text-3xl font-bold tabular-nums text-slate-900 dark:text-white">
                {totalProblemsSolved.toLocaleString()}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                Problems solved across {leaderboard.length} ranked coder{leaderboard.length === 1 ? '' : 's'}
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl sm:text-3xl font-bold tabular-nums text-[#009942] dark:text-[#00EA64]">
                {activeTracksCount} {activeTracksCount === 1 ? 'Track' : 'Tracks'}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                {allResources.length} student &amp; faculty module{allResources.length === 1 ? '' : 's'} available
              </p>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider spacing="compact" />

      {/* About the Crew Section */}
      <section className="layout-container section-band">
        <div className="grid grid-cols-1 lg:grid-cols-12 grid-gutter items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono text-xs font-semibold text-[#009942] dark:text-[#00EA64]">
              About the Chapter
            </p>
            <h2 className="font-mono text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Built by Paavai students for disciplined problem solving.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              The HackerRank Campus Crew at Paavai Engineering College bridges classroom computer
              science theory and technical hiring standards. Every week, senior mentors publish
              curated practice sheets, run proctored mock coding rounds, and review optimal code
              live on campus.
            </p>
            <div className="pt-2">
              <Link
                to="/team"
                className="interactive-transition inline-flex items-center gap-1.5 text-sm font-medium text-[#009942] dark:text-[#00EA64] hover:underline"
              >
                <span>Meet the Campus Lead & Crew</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 grid-gutter">
            <div className="interactive-card card-pad rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121821]">
              <Code2 className="w-5 h-5 text-[#009942] dark:text-[#00EA64] mb-3" aria-hidden="true" />
              <h3 className="font-mono text-base font-semibold text-slate-900 dark:text-white">
                01. Structured Roadmaps
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                Step-by-step progression from Big-O basics and SQL aggregations to Dynamic
                Programming, Graphs, and placement mock tests.
              </p>
            </div>

            <div className="interactive-card card-pad rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121821]">
              <Trophy className="w-5 h-5 text-[#009942] dark:text-[#00EA64] mb-3" aria-hidden="true" />
              <h3 className="font-mono text-base font-semibold text-slate-900 dark:text-white">
                02. Weekly Rated Contests
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                Compete against peers in timed HackerRank contests with transparent campus rankings
                and detailed post-contest editorials.
              </p>
            </div>

            <div className="interactive-card card-pad rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121821]">
              <Users className="w-5 h-5 text-[#009942] dark:text-[#00EA64] mb-3" aria-hidden="true" />
              <h3 className="font-mono text-base font-semibold text-slate-900 dark:text-white">
                03. Peer Code Reviews
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                Get feedback on runtime complexity, clean code style, and edge-case testing directly
                from Campus Crew mentors.
              </p>
            </div>

            <div className="interactive-card card-pad rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121821]">
              <Calendar className="w-5 h-5 text-[#009942] dark:text-[#00EA64] mb-3" aria-hidden="true" />
              <h3 className="font-mono text-base font-semibold text-slate-900 dark:text-white">
                04. Placement Bootcamps
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                Dedicated SQL clinics, interview coding sprints, and mock technical panels tailored
                for 3rd and 4th-year placement drives.
              </p>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider spacing="compact" />

      {/* Spotlight Row: Next Upcoming Event + Current Top 3 Coders */}
      <section className="bg-white dark:bg-[#0E141C]">
        <div className="layout-container section-band grid grid-cols-1 lg:grid-cols-12 grid-gutter">
          {/* Next Event Live Countdown Card */}
          <div className="lg:col-span-7 flex min-w-0">
            <UpcomingEventsTicker />
          </div>

          {/* Top 3 Leaderboard Snapshot */}
          <div className="interactive-card lg:col-span-5 min-w-0 card-pad-lg rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#121821] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-xs text-[#009942] dark:text-[#00EA64]">
                  Campus Standings
                </p>
                <Link
                  to="/leaderboard"
                  className="interactive-transition text-xs font-mono text-slate-500 hover:text-slate-900 dark:hover:text-white"
                >
                  Full table →
                </Link>
              </div>
              <h3 className="font-mono text-xl font-bold text-slate-900 dark:text-white mt-2">
                Current Top Coders
              </h3>

              {topThree.length === 0 ? (
                <p className="text-sm text-slate-500 mt-4">
                  No leaderboard standings published yet.
                </p>
              ) : (
                <div className="mt-stack-sm divide-y divide-slate-200 dark:divide-slate-800">
                  {topThree.map((entry, idx) => (
                    <div key={entry.id} className="py-3 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="font-mono text-sm font-bold tabular-nums w-6 text-[#009942] dark:text-[#00EA64]">
                          #{idx + 1}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                            {entry.name}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {entry.department} · {entry.year}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100 shrink-0">
                        {entry.score.toLocaleString()} pts
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-4">
              {can('canViewFullLeaderboard')
                ? `Full campus standings unlocked (${leaderboard.length} coders).`
                : 'Guests preview Top 10 rankings. Log in to view all standings.'}
            </p>
          </div>
        </div>
      </section>

      <SectionDivider spacing="compact" />

      {/* Weekly Member Spotlight */}
      <MemberSpotlight />

      <SectionDivider spacing="compact" />

      {/* Bottom CTA Band */}
      <section className="layout-container section-band">
        <div className="interactive-card card-pad-lg rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121821] flex flex-col lg:flex-row lg:items-center justify-between grid-gutter">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-mono text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Ready to represent Paavai on the HackerRank leaderboard?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
              {!currentUser && siteSettings.applicationsOpen
                ? 'Apply for membership to unlock complete DSA & SQL study tracks, members-only coding clinics, and verified contest rankings.'
                : 'Explore upcoming campus coding contests, structured DSA & SQL practice tracks, and live leaderboard standings.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to={!currentUser && siteSettings.applicationsOpen ? '/join' : '/events'}
              className="interactive-transition w-full min-[420px]:w-auto h-11 px-6 rounded-lg text-sm font-semibold border border-transparent bg-[#00EA64] text-[#0B0F14] hover:bg-[#00d35a] inline-flex items-center justify-center whitespace-nowrap shrink-0"
            >
              {!currentUser && siteSettings.applicationsOpen
                ? 'Submit Join Request'
                : 'Browse Upcoming Contests'}
            </Link>
            <Link
              to="/contact"
              className="interactive-transition w-full min-[420px]:w-auto h-11 px-6 rounded-lg text-sm font-medium border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-[#00EA64] inline-flex items-center justify-center whitespace-nowrap shrink-0"
            >
              Read FAQ
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

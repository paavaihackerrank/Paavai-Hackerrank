import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Activity,
  ArrowLeft,
  Award,
  CalendarCheck,
  Check,
  Code2,
  ExternalLink,
  FileText,
  Flame,
  Github,
  Linkedin,
  Share2,
  ShieldCheck,
  Trophy,
  User as UserIcon,
} from 'lucide-react';
import { PracticeSummary } from '../config/rbacAndData';
import { useApp } from '../context/AppContext';
import { MemberAvatar } from '../components/MemberAvatar';
import { DriveDocumentViewer } from '../components/DriveDocumentViewer';
import { PageSeo, SITE_NAME, toAbsoluteUrl } from '../components/PageSeo';
import { SkeletonLoader } from '../components/SkeletonLoader';

const normalize = (v?: string) => (v || '').trim().toLowerCase().replace(/^@/, '');

interface ResolvedPublicMember {
  id: string;
  name: string;
  department: string;
  year: string;
  bio: string;
  photoUrl?: string;
  documentUrl?: string;
  role: 'lead' | 'crew' | 'member';
  designation: string;
  hackerRankHandle?: string;
  hackerRankUrl?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  skills: string[];
  completedDsaCount?: number;
  completedRoadmapCount?: number;
  rank?: number;
  score?: number;
  problemsSolved?: number;
  streak?: number;
  lastPracticeAt?: string;
  eventsAttended?: number;
  recentPractices: PracticeSummary[];
}

export const MemberProfileDetailPage: React.FC = () => {
  const { memberId } = useParams<{ memberId: string }>();
  const {
    authReady,
    profilesLoaded,
    teamMembers,
    publicProfiles,
    leaderboard,
    resources,
    currentUser,
    siteSettings,
    addToast,
  } = useApp();

  const [copiedLink, setCopiedLink] = useState(false);
  const [viewerDoc, setViewerDoc] = useState<{ url: string; title: string; subtitle?: string } | null>(null);
  const totalDsaModules = resources.filter((r) => r.track === 'DSA').length;
  const decodedParam = decodeURIComponent(memberId || '').trim();
  const normalizedParam = normalize(decodedParam);

  const member = useMemo<ResolvedPublicMember | null>(() => {
    if (!decodedParam) return null;

    const sortedLb = [...leaderboard].sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      const solvedDiff = (b.solvedCount ?? b.problemsSolved) - (a.solvedCount ?? a.problemsSolved);
      if (solvedDiff !== 0) return solvedDiff;
      const evDiff = (b.eventsAttended ?? 0) - (a.eventsAttended ?? 0);
      if (evDiff !== 0) return evDiff;
      return a.name.localeCompare(b.name);
    });

    const matchedTeam = teamMembers.find(
      (tm) =>
        tm.uid === decodedParam ||
        tm.id === decodedParam ||
        (tm.hackerRankHandle && normalize(tm.hackerRankHandle) === normalizedParam) ||
        normalize(tm.name) === normalizedParam
    );

    const matchedProfile = publicProfiles.find(
      (pp) =>
        pp.uid === decodedParam ||
        pp.id === decodedParam ||
        (matchedTeam && pp.uid === matchedTeam.uid) ||
        (pp.hackerRankHandle && normalize(pp.hackerRankHandle) === normalizedParam) ||
        normalize(pp.name) === normalizedParam
    );

    const uidCandidate = matchedProfile?.uid || matchedTeam?.uid || '';
    const nameCandidate = matchedProfile?.name || matchedTeam?.name || '';
    const handleCandidate =
      matchedProfile?.hackerRankHandle || matchedTeam?.hackerRankHandle || '';

    const lbIndex = sortedLb.findIndex(
      (lb) =>
        lb.id === decodedParam ||
        lb.uid === decodedParam ||
        (uidCandidate && (lb.uid === uidCandidate || lb.id === uidCandidate)) ||
        (handleCandidate && normalize(lb.hackerRankHandle) === normalize(handleCandidate)) ||
        (nameCandidate && normalize(lb.name) === normalize(nameCandidate)) ||
        normalize(lb.hackerRankHandle) === normalizedParam ||
        normalize(lb.name) === normalizedParam
    );
    const matchedLb = lbIndex >= 0 ? sortedLb[lbIndex] : undefined;

    if (!matchedTeam && !matchedProfile && !matchedLb) {
      return null;
    }

    const handle =
      matchedProfile?.hackerRankHandle ||
      matchedTeam?.hackerRankHandle ||
      matchedLb?.hackerRankHandle ||
      '';
    const role: ResolvedPublicMember['role'] = matchedTeam?.role || 'member';
    const designation =
      matchedTeam?.designation ||
      (role === 'lead'
        ? 'Campus Lead'
        : role === 'crew'
          ? 'Campus Crew Member'
          : 'Student Community Member');

    const solvedCount = Math.max(
      matchedProfile?.hackerRankSolvedCount ?? 0,
      matchedLb?.solvedCount ?? matchedLb?.problemsSolved ?? 0
    );

    return {
      id: matchedProfile?.uid || matchedTeam?.uid || matchedTeam?.id || matchedLb?.uid || matchedLb?.id || decodedParam,
      name: matchedProfile?.name || matchedTeam?.name || matchedLb?.name || 'Community Member',
      department:
        matchedProfile?.department || matchedTeam?.department || matchedLb?.department || 'CSE',
      year: matchedProfile?.year || matchedTeam?.year || matchedLb?.year || 'Student',
      bio:
        matchedProfile?.bio ||
        matchedTeam?.bio ||
        `Active ${designation} at ${siteSettings.collegeName} practicing competitive programming and DSA.`,
      photoUrl: matchedProfile?.photoUrl || matchedTeam?.photoUrl || '',
      documentUrl: matchedProfile?.documentUrl,
      role,
      designation,
      hackerRankHandle: handle,
      hackerRankUrl:
        matchedProfile?.hackerRankUrl ||
        (handle ? `https://www.hackerrank.com/profile/${handle.replace(/^@/, '')}` : undefined),
      githubUrl: matchedProfile?.githubUrl,
      linkedinUrl: matchedProfile?.linkedinUrl,
      skills:
        matchedProfile?.skills && matchedProfile.skills.length > 0
          ? matchedProfile.skills
          : matchedLb
            ? ['Competitive Programming', 'DSA']
            : ['Problem Solving'],
      completedDsaCount: matchedProfile?.completedDsaCount,
      completedRoadmapCount: matchedProfile?.completedRoadmapCount,
      rank: lbIndex >= 0 ? lbIndex + 1 : matchedProfile?.rank,
      score: matchedLb?.score,
      problemsSolved:
        solvedCount > 0 || matchedProfile?.hackerRankSolvedCount !== undefined || matchedLb !== undefined
          ? solvedCount
          : undefined,
      streak: matchedProfile?.streak,
      lastPracticeAt: matchedProfile?.lastPracticeAt,
      eventsAttended: matchedLb?.eventsAttended ?? matchedProfile?.eventsAttended,
      recentPractices: matchedProfile?.recentPractices ?? [],
    };
  }, [
    decodedParam,
    normalizedParam,
    teamMembers,
    publicProfiles,
    leaderboard,
    siteSettings.collegeName,
  ]);

  const handleCopyLink = async () => {
    try {
      const shareUrl =
        typeof window !== 'undefined'
          ? window.location.href
          : `/members/${encodeURIComponent(decodedParam)}`;
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      addToast('Profile link copied', 'Share this public member profile URL.', 'success');
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      addToast('Copy failed', 'Copy the URL directly from your browser address bar.', 'info');
    }
  };

  if (!member) {
    if (!authReady || !profilesLoaded) {
      return <SkeletonLoader variant="route" label="Loading member profile..." />;
    }

    return (
      <div className="page-shell-compact">
        <PageSeo
          title="Member Profile Not Found"
          description="This HackerRank Campus Crew member profile could not be found."
          noIndex
        />
        <Link
          to="/team"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#009942] dark:text-[#00EA64] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Campus Crew</span>
        </Link>

        <div className="card-pad-lg space-section-y-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121821] text-center space-y-3">
          <UserIcon className="w-8 h-8 text-slate-400 mx-auto" aria-hidden="true" />
          <h1 className="font-mono text-2xl font-bold text-slate-900 dark:text-white">
            Member Profile Not Found
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
            No public community profile matched this identifier. Explore our Campus Crew roster or
            live leaderboard standings.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link
              to="/team"
              className="h-9 px-4 rounded-lg text-xs font-semibold border border-transparent bg-[#00EA64] text-[#0B0F14] hover:bg-[#00d35a] inline-flex items-center justify-center"
            >
              Meet Campus Crew
            </Link>
            <Link
              to="/leaderboard"
              className="h-9 px-4 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#00EA64] inline-flex items-center justify-center"
            >
              View Leaderboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const profileUrl =
    typeof window !== 'undefined' && window.location?.origin
      ? `${window.location.origin}/members/${encodeURIComponent(member.id)}`
      : `/members/${encodeURIComponent(member.id)}`;

  const sameAs = [member.hackerRankUrl, member.githubUrl, member.linkedinUrl].filter(
    (u): u is string => Boolean(u)
  );

  const personSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: member.name,
    jobTitle: member.designation,
    description: member.bio,
    url: profileUrl,
    image: toAbsoluteUrl(member.photoUrl),
    affiliation: {
      '@type': 'EducationalOrganization',
      name: SITE_NAME,
    },
    knowsAbout: member.skills,
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  const isOwnProfile = Boolean(currentUser && currentUser.id === member.id);

  return (
    <div className="page-shell-narrow">
      <PageSeo
        title={`${member.name} – ${member.designation}`}
        description={`${member.name} (${member.department}, ${member.year}) · ${member.designation} at ${siteSettings.collegeName}.${member.skills.length ? ` Skills: ${member.skills.slice(0, 4).join(', ')}.` : ''} ${member.bio}`}
        canonicalPath={`/members/${encodeURIComponent(member.id)}`}
        type="profile"
        image={member.photoUrl}
        imageAlt={`${member.name} profile photo`}
        profile={{
          username: member.hackerRankHandle || member.id,
        }}
        keywords={[
          member.name,
          member.designation,
          member.department,
          member.year,
          member.hackerRankHandle || '',
          ...member.skills,
        ]}
        structuredData={personSchema}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to={member.role === 'member' ? '/leaderboard' : '/team'}
          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#009942] dark:text-[#00EA64] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{member.role === 'member' ? 'Back to Leaderboard' : 'Back to Campus Crew'}</span>
        </Link>

        <div className="flex items-center gap-2">
          {isOwnProfile && (
            <Link
              to="/profile"
              className="px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-[#00EA64] text-[#0B0F14] hover:bg-[#00d35a] transition-colors"
            >
              Edit My Profile
            </Link>
          )}
          <button
            type="button"
            onClick={handleCopyLink}
            className="px-3 py-1.5 rounded-lg text-xs font-mono border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#121821] text-slate-700 dark:text-slate-200 hover:border-[#00EA64] inline-flex items-center gap-1.5 transition-colors"
          >
            {copiedLink ? (
              <Check className="w-3.5 h-3.5 text-[#009942] dark:text-[#00EA64]" aria-hidden="true" />
            ) : (
              <Share2 className="w-3.5 h-3.5 text-[#009942] dark:text-[#00EA64]" aria-hidden="true" />
            )}
            <span>{copiedLink ? 'Link Copied' : 'Share Profile'}</span>
          </button>
        </div>
      </div>

      <article className="card-pad-lg rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121821] stack-y">
        <header className="flex flex-col sm:flex-row sm:items-center grid-gutter border-b border-slate-200 dark:border-slate-800 pb-stack-sm">
          <MemberAvatar
            name={member.name}
            photoUrl={member.photoUrl}
            variant={member.role}
            sizeClass="w-20 h-20 sm:w-24 sm:h-24"
            textClass="text-2xl"
          />

          <div className="flex-1 min-w-0 space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#009942] dark:text-[#00EA64]">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {member.designation} · {siteSettings.collegeName}
              </span>
            </div>

            <h1 className="font-mono text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white truncate">
              {member.name}
            </h1>

            <p className="text-xs sm:text-sm font-mono text-slate-500 dark:text-slate-400">
              {member.department} · {member.year}
              {member.hackerRankHandle ? ` · HackerRank: ${member.hackerRankHandle}` : ''}
            </p>
          </div>
        </header>

        <section className="space-y-2.5">
          <h2 className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
            Community Bio
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            {member.bio}
          </p>
        </section>

        {member.role !== 'lead' && member.role !== 'crew' && (
          <>
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-y border-slate-200 dark:border-slate-800 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800">
              <div className="py-4 md:pr-4 space-y-1">
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Trophy className="w-3.5 h-3.5 text-[#009942] dark:text-[#00EA64] shrink-0" aria-hidden="true" />
                  <span>Campus Rank</span>
                </p>
                <p className="font-mono text-xl font-bold text-slate-900 dark:text-white tabular-nums">
                  {member.rank !== undefined ? `#${member.rank}` : 'Active'}
                </p>
                {member.score !== undefined && (
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                    {member.score.toLocaleString()} pts
                  </p>
                )}
              </div>

              <div className="py-4 md:pl-4 lg:px-5 space-y-1 md:border-l lg:border-l-0 border-slate-200 dark:border-slate-800">
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Code2 className="w-3.5 h-3.5 text-[#009942] dark:text-[#00EA64] shrink-0" aria-hidden="true" />
                  <span>HackerRank Solved</span>
                </p>
                <p className="font-mono text-xl font-bold text-slate-900 dark:text-white tabular-nums">
                  {member.problemsSolved !== undefined ? member.problemsSolved : '—'}
                </p>
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  {member.lastPracticeAt
                    ? `Last active: ${member.lastPracticeAt}`
                    : 'Live HackerRank practice'}
                </p>
              </div>

              <div className="py-4 md:pr-4 lg:px-5 space-y-1">
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-[#009942] dark:text-[#00EA64] shrink-0" aria-hidden="true" />
                  <span>Roadmap Progress</span>
                </p>
                <p className="font-mono text-xl font-bold text-slate-900 dark:text-white tabular-nums">
                  {member.completedRoadmapCount !== undefined
                    ? `${member.completedRoadmapCount} modules`
                    : 'Exploring'}
                </p>
                {member.completedDsaCount !== undefined && (
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                    {member.completedDsaCount}
                    {totalDsaModules > 0 ? ` / ${totalDsaModules}` : ''} DSA completed
                  </p>
                )}
              </div>

              <div className="py-4 md:pl-4 lg:pl-5 space-y-1 md:border-l lg:border-l-0 border-slate-200 dark:border-slate-800">
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-[#009942] dark:text-[#00EA64] shrink-0" aria-hidden="true" />
                  <span>Streak &amp; Events</span>
                </p>
                <p className="font-mono text-xl font-bold text-slate-900 dark:text-white tabular-nums">
                  {member.streak !== undefined ? `${member.streak}d streak` : '0d streak'}
                </p>
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400 inline-flex items-center gap-1 tabular-nums">
                  <CalendarCheck className="w-3 h-3 text-[#009942] dark:text-[#00EA64] shrink-0" aria-hidden="true" />
                  <span>{member.eventsAttended ?? 0} verified check-ins</span>
                </p>
              </div>
            </section>

            {member.recentPractices.length > 0 && (
              <section className="space-y-3">
                <h2 className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-[#009942] dark:text-[#00EA64]" aria-hidden="true" />
                  <span>Recent Coding Activity History</span>
                </h2>
                <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0F14]">
                  {member.recentPractices.slice(0, 8).map((item, idx) => (
                    <div
                      key={`${item.date}-${item.title}-${idx}`}
                      className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                    >
                      <div className="min-w-0 space-y-0.5">
                        <p className="font-medium text-slate-900 dark:text-white truncate">
                          {item.title}
                        </p>
                        <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          {item.platform} · {item.date} · +{item.count} completion{item.count === 1 ? '' : 's'}
                        </p>
                      </div>
                      {item.notesUrl && (
                        <button
                          type="button"
                          onClick={() =>
                            setViewerDoc({
                              url: item.notesUrl!,
                              title: item.title,
                              subtitle: `${item.platform} · ${item.date}`,
                            })
                          }
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono border border-[#00EA64]/40 bg-[#00EA64]/10 text-[#009942] dark:text-[#00EA64] hover:bg-[#00EA64]/20 inline-flex items-center gap-1 self-start sm:self-center shrink-0 transition-colors"
                        >
                          <FileText className="w-3 h-3" aria-hidden="true" />
                          <span>View Notes</span>
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </>
        )}

        {member.skills.length > 0 && (
          <section className="space-y-3">
            <h2 className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
              Technical Focus & Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {member.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 rounded-lg text-xs font-mono border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B0F14] text-slate-700 dark:text-slate-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {(member.documentUrl || member.hackerRankUrl || member.githubUrl || member.linkedinUrl) && (
          <section className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-3">
            {member.documentUrl && (
              <button
                type="button"
                onClick={() =>
                  setViewerDoc({
                    url: member.documentUrl!,
                    title: `${member.name} — Portfolio / Resume`,
                    subtitle: `${member.designation} · ${member.department}`,
                  })
                }
                className="px-3.5 py-2 rounded-lg text-xs font-mono font-semibold bg-[#00EA64] text-[#0B0F14] hover:bg-[#00d35a] inline-flex items-center gap-1.5 transition-colors"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>View Portfolio / Project Doc</span>
              </button>
            )}
            {member.hackerRankUrl && (
              <a
                href={member.hackerRankUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-lg text-xs font-mono border border-[#00EA64]/40 bg-[#00EA64]/10 text-[#009942] dark:text-[#00EA64] inline-flex items-center gap-1.5 hover:bg-[#00EA64]/20 transition-colors"
              >
                <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>HackerRank</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            )}
            {member.githubUrl && (
              <a
                href={member.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-lg text-xs font-mono border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 hover:border-[#00EA64] transition-colors"
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                <span>GitHub</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            )}
            {member.linkedinUrl && (
              <a
                href={member.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-lg text-xs font-mono border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 hover:border-[#00EA64] transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            )}
          </section>
        )}
      </article>

      <DriveDocumentViewer
        url={viewerDoc?.url ?? null}
        title={viewerDoc?.title}
        subtitle={viewerDoc?.subtitle}
        onClose={() => setViewerDoc(null)}
      />
    </div>
  );
};

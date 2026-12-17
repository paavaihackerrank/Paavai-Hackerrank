import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  BookOpen,
  CheckCircle2,
  Circle,
  ExternalLink,
  FileText,
  GraduationCap,
  Lock,
  Users,
  X,
} from 'lucide-react';
import {
  CHAPTER_IMAGES,
  ResourceAudience,
  ResourceTrack,
  getEffectiveResourceAudience,
} from '../config/rbacAndData';
import { mergeLearningResources } from '../config/curatedResources';
import { useApp } from '../context/AppContext';
import { isGoogleDriveUrl } from '../lib/driveUtils';
import { DriveDocumentViewer } from '../components/DriveDocumentViewer';
import { PageSeo } from '../components/PageSeo';
import { SectionDivider } from '../components/SectionDivider';

type AudienceFilter = 'all' | 'students' | 'faculty';

const AUDIENCE_OPTIONS: Array<{ id: AudienceFilter; label: string }> = [
  { id: 'all', label: 'All Resources' },
  { id: 'students', label: 'For Students' },
  { id: 'faculty', label: 'For Faculty Members' },
];

const TRACKS: Array<'All' | ResourceTrack> = [
  'All',
  'DSA',
  'Python',
  'Java',
  'SQL',
  'Problem Solving',
  'Faculty & Teaching',
];

function getAudienceDisplayLabel(audience: ResourceAudience): string {
  if (audience === 'faculty') return 'Faculty';
  if (audience === 'both') return 'Students & Faculty';
  return 'Students';
}

export const ResourcesPage: React.FC = () => {
  const { resources, can, currentUser, completedResourceIds, toggleResourceCompleted } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const queryFilter = (searchParams.get('q') || '').trim();
  const initialAudienceParam = searchParams.get('audience');
  const [selectedAudience, setSelectedAudience] = useState<AudienceFilter>(
    initialAudienceParam === 'faculty' || initialAudienceParam === 'students'
      ? initialAudienceParam
      : 'all'
  );
  const [selectedTrack, setSelectedTrack] = useState<'All' | ResourceTrack>('All');
  const [viewerDoc, setViewerDoc] = useState<{ url: string; title: string; subtitle?: string } | null>(null);

  const canViewFull = can('canViewFullResources');

  const allResources = useMemo(() => mergeLearningResources(resources), [resources]);

  const studentCount = useMemo(
    () =>
      allResources.filter((r) => {
        const aud = getEffectiveResourceAudience(r);
        return aud === 'students' || aud === 'both';
      }).length,
    [allResources]
  );

  const facultyCount = useMemo(
    () =>
      allResources.filter((r) => {
        const aud = getEffectiveResourceAudience(r);
        return aud === 'faculty' || aud === 'both';
      }).length,
    [allResources]
  );

  const filtered = useMemo(() => {
    const qLower = queryFilter.toLowerCase();
    return allResources.filter((r) => {
      const aud = getEffectiveResourceAudience(r);
      if (selectedAudience === 'students' && aud === 'faculty') return false;
      if (selectedAudience === 'faculty' && aud === 'students') return false;
      if (selectedTrack !== 'All' && r.track !== selectedTrack) return false;
      if (qLower) {
        const hay = `${r.title} ${r.track} ${r.level} ${aud} ${r.summary} ${(r.topics || []).join(' ')}`.toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });
  }, [allResources, selectedAudience, selectedTrack, queryFilter]);

  const studentModules = useMemo(
    () => allResources.filter((r) => getEffectiveResourceAudience(r) !== 'faculty'),
    [allResources]
  );
  const unlockedCount = allResources.filter((r) => canViewFull || r.access === 'basic').length;
  const completedCount = studentModules.filter((r) => completedResourceIds.includes(r.id)).length;

  const handleAudienceChange = (nextAudience: AudienceFilter) => {
    setSelectedAudience(nextAudience);
    if (nextAudience === 'students' && selectedTrack === 'Faculty & Teaching') {
      setSelectedTrack('All');
    }
    const next = new URLSearchParams(searchParams);
    if (nextAudience === 'all') {
      next.delete('audience');
    } else {
      next.set('audience', nextAudience);
    }
    setSearchParams(next, { replace: true });
  };

  return (
    <div className="page-shell">
      <PageSeo
        title={queryFilter ? `Resources: "${queryFilter}"` : 'Student & Faculty Learning Resources'}
        description={`Explore ${allResources.length} curated student coding roadmaps and faculty teaching guides across DSA, Python, Java, SQL, Problem Solving, and Faculty & Teaching by HackerRank Campus Crew at Paavai Engineering College.`}
        canonicalPath="/resources"
        image={CHAPTER_IMAGES.dsaWorkshop}
        keywords={[
          'DSA Roadmap',
          'Python Track',
          'Java Practice',
          'SQL Problems',
          'Faculty Teaching Resources',
          'Paavai',
        ]}
      />

      <header className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between grid-gutter">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-xs font-semibold text-[#009942] dark:text-[#00EA64]">
              Student &amp; Faculty Hub · {studentCount} Student · {facultyCount} Faculty Modules
            </p>
            <h1 className="font-mono text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Learning Roadmap &amp; Faculty Resources
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
              {canViewFull
                ? 'Full member access unlocked: explore all student practice roadmaps across DSA, Python, Java, SQL, and Problem Solving, plus faculty contest-authoring and lab-mapping guides.'
                : 'Open starter modules and faculty teaching guides are available without sign-in. Paavai students can log in to unlock intermediate and advanced placement sprints.'}
            </p>
          </div>

          {currentUser && (
            <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121821] min-w-[230px]">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-500 dark:text-slate-400">Student Roadmap</span>
                <span className="font-semibold text-[#009942] dark:text-[#00EA64] tabular-nums">
                  {completedCount} / {studentModules.length}
                </span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-[#00EA64] transition-all duration-300"
                  style={{
                    width: `${
                      studentModules.length
                        ? Math.round((completedCount / studentModules.length) * 100)
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Audience Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 pt-2">
          {AUDIENCE_OPTIONS.map((opt) => {
            const Icon =
              opt.id === 'students'
                ? GraduationCap
                : opt.id === 'faculty'
                  ? Users
                  : BookOpen;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleAudienceChange(opt.id)}
                className={`interactive-transition h-9 px-3.5 rounded-lg text-xs font-mono font-medium border inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                  selectedAudience === opt.id
                    ? 'bg-[#00EA64] text-[#0B0F14] border-transparent font-semibold'
                    : 'bg-white dark:bg-[#121821] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-[#00EA64]/60'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>

        {/* Track Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {TRACKS.map((track) => (
            <button
              key={track}
              type="button"
              onClick={() => setSelectedTrack(track)}
              className={`interactive-transition h-8 px-3 rounded-lg text-xs font-mono font-medium border inline-flex items-center justify-center whitespace-nowrap shrink-0 ${
                selectedTrack === track
                  ? 'border-[#00EA64] bg-[#00EA64]/15 text-[#009942] dark:text-[#00EA64] font-semibold'
                  : 'bg-white dark:bg-[#121821] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-[#00EA64]/60'
              }`}
            >
              {track}
            </button>
          ))}
        </div>
      </header>

      {queryFilter && (
        <div className="px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121821] flex items-center justify-between gap-3 text-xs font-mono">
          <span className="text-slate-600 dark:text-slate-300">
            Showing resources matching <strong className="text-slate-900 dark:text-white">&quot;{queryFilter}&quot;</strong> ({filtered.length})
          </span>
          <button
            type="button"
            onClick={() => {
              const next = new URLSearchParams(searchParams);
              next.delete('q');
              setSearchParams(next);
            }}
            className="interactive-transition text-[#009942] dark:text-[#00EA64] hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Clear filter</span>
          </button>
        </div>
      )}

      {/* Faculty Open Access Callout */}
      {selectedAudience === 'faculty' && (
        <div className="card-pad rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121821] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Users className="w-5 h-5 text-[#009942] dark:text-[#00EA64] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-mono text-sm font-semibold text-slate-900 dark:text-white">
                Faculty &amp; Lab Coordinator Toolkit (Open Access)
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                All HackerRank lab-mapping guides, contest authoring handbooks, automated grading rubrics, and benchmark problem sets are openly available to faculty mentors without a student account.
              </p>
            </div>
          </div>
          <Link
            to="/team"
            className="interactive-transition px-4 py-2 rounded-md text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-[#00EA64] whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            Coordinate with Crew
          </Link>
        </div>
      )}

      {/* Resource Access Banner for Guests */}
      {!canViewFull && selectedAudience !== 'faculty' && (
        <div className="card-pad rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121821] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Lock className="w-5 h-5 text-[#009942] dark:text-[#00EA64] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-mono text-sm font-semibold text-slate-900 dark:text-white">
                Basic &amp; Faculty Preview ({unlockedCount} of {allResources.length} modules unlocked)
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                Sign in with your Paavai student account to unlock Trees, Graphs, Dynamic Programming, Competitive Algorithms, and the 50-Problem Placement Sprint.
              </p>
            </div>
          </div>
          <Link
            to="/login"
            className="interactive-transition px-4 py-2 rounded-md text-xs font-semibold bg-[#00EA64] text-[#0B0F14] hover:bg-[#00d35a] whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            Sign In to Unlock All
          </Link>
        </div>
      )}

      <SectionDivider spacing="compact" />

      {/* Roadmap Modules Grid */}
      {filtered.length === 0 ? (
        <div className="card-pad-lg space-section-y-sm text-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121821] space-y-3">
          <p className="font-mono text-sm text-slate-600 dark:text-slate-400">
            No resources matched the selected audience and track filters.
          </p>
          <button
            type="button"
            onClick={() => {
              handleAudienceChange('all');
              setSelectedTrack('All');
              if (queryFilter) {
                const next = new URLSearchParams(searchParams);
                next.delete('q');
                next.delete('audience');
                setSearchParams(next);
              }
            }}
            className="interactive-transition px-4 py-2 rounded-lg text-xs font-mono font-semibold border border-[#00EA64] text-[#009942] dark:text-[#00EA64] hover:bg-[#00EA64]/10"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 grid-gutter">
          {filtered.map((res, index) => {
            const audience = getEffectiveResourceAudience(res);
            const isLocked = res.access === 'full' && !canViewFull;
            const isCompleted = completedResourceIds.includes(res.id);
            const unitLabel = res.track === 'Faculty & Teaching' ? 'guides' : 'problems';

            return (
              <article
                key={res.id}
                className={`card-pad rounded-xl border bg-white dark:bg-[#121821] flex flex-col justify-between stack-gap-sm interactive-card ${
                  isLocked
                    ? 'border-slate-200/80 dark:border-slate-800/70 opacity-85'
                    : 'border-slate-200 dark:border-slate-800 hover:border-[#00EA64]/50'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs font-mono text-slate-500 dark:text-slate-400">
                    <span className="whitespace-nowrap">
                      {String(index + 1).padStart(2, '0')}. {res.track} · {res.level}
                    </span>
                    <span className="tabular-nums whitespace-nowrap">
                      {res.problemCount} {unitLabel} · {res.estimatedHours}h
                    </span>
                  </div>

                  <p className="text-[11px] font-mono font-medium text-[#009942] dark:text-[#00EA64]">
                    Audience: {getAudienceDisplayLabel(audience)}
                  </p>

                  <h2 className="font-mono text-lg font-bold text-slate-900 dark:text-white leading-snug">
                    {res.title}
                  </h2>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {res.summary}
                  </p>

                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400 pt-1">
                    Topics: {res.topics.join(' · ')}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2.5">
                  {isLocked ? (
                    <>
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400 whitespace-nowrap">
                        <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                        Members Only
                      </span>
                      <Link
                        to="/login"
                        className="interactive-transition text-xs font-mono font-semibold text-[#009942] dark:text-[#00EA64] hover:underline whitespace-nowrap shrink-0"
                      >
                        Login to access →
                      </Link>
                    </>
                  ) : (
                    <>
                      {currentUser ? (
                        <button
                          type="button"
                          onClick={() => toggleResourceCompleted(res.id)}
                          className={`interactive-transition inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap shrink-0 ${
                            isCompleted
                              ? 'text-[#009942] dark:text-[#00EA64]'
                              : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          {isCompleted ? (
                            <CheckCircle2 className="w-4 h-4 shrink-0" />
                          ) : (
                            <Circle className="w-4 h-4 shrink-0" />
                          )}
                          <span>{isCompleted ? 'Completed' : 'Mark complete'}</span>
                        </button>
                      ) : (
                        <span className="text-xs font-mono text-slate-500 dark:text-slate-400 whitespace-nowrap">
                          {audience === 'faculty' ? 'Open Faculty Guide' : 'Open Starter Module'}
                        </span>
                      )}

                      <div className="flex flex-wrap items-center gap-3">
                        {(res.documentUrl || isGoogleDriveUrl(res.url)) && (
                          <button
                            type="button"
                            onClick={() =>
                              setViewerDoc({
                                url: res.documentUrl || res.url,
                                title: res.title,
                                subtitle: `${res.track} · ${res.level} · ${getAudienceDisplayLabel(audience)}`,
                              })
                            }
                            className="interactive-transition inline-flex items-center gap-1 text-xs font-mono font-semibold text-[#009942] dark:text-[#00EA64] hover:underline whitespace-nowrap shrink-0"
                          >
                            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Study Doc</span>
                          </button>
                        )}
                        <a
                          href={res.url}
                          target="_blank"
                          rel="noreferrer"
                          className="interactive-transition inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-900 dark:text-white hover:text-[#009942] dark:hover:text-[#00EA64] whitespace-nowrap shrink-0"
                        >
                          <span>
                            {res.track === 'Faculty & Teaching' ? 'Open Guide' : 'Open Practice'}
                          </span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </>
                  )}
                </div>
              </article>
            );
          })}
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

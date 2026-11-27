import {
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Github,
  Mail,
  RefreshCw,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Header } from './components/Header';
import { ProjectMockup } from './components/ProjectMockup';
import { ProjectModal } from './components/ProjectModal';
import {
  CAPSTONE_SHOWCASE,
  HERO_METRICS,
  PORTFOLIO_PROJECTS,
  PROFILE,
  PortfolioProject,
  ProjectCategory,
  SKILL_GROUPS,
} from './data/portfolioData';

interface LiveGitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  updated_at: string;
  stargazers_count: number;
}

const FALLBACK_REPOS: LiveGitHubRepo[] = [
  {
    id: 1,
    name: 'blooddms',
    html_url: 'https://github.com/hearty28/blooddms',
    description: 'Blood Donor Management System with admin dashboard and stock workflows.',
    language: 'PHP',
    updated_at: '2025-05-01T00:00:00Z',
    stargazers_count: 0,
  },
  {
    id: 2,
    name: 'final-proj',
    html_url: 'https://github.com/hearty28/final-proj',
    description: 'Multi-page HTML5 and CSS3 personal anthology site.',
    language: 'HTML',
    updated_at: '2024-12-01T00:00:00Z',
    stargazers_count: 0,
  },
  {
    id: 3,
    name: 'wvsu',
    html_url: 'https://github.com/hearty28/wvsu',
    description: 'West Visayas State University responsive web landing page.',
    language: 'HTML',
    updated_at: '2024-11-15T00:00:00Z',
    stargazers_count: 0,
  },
  {
    id: 4,
    name: 'weather-forecast',
    html_url: 'https://github.com/hearty28/weather-forecast',
    description: 'Responsive weather forecast interface built with HTML, CSS, and Bootstrap.',
    language: 'HTML',
    updated_at: '2024-11-01T00:00:00Z',
    stargazers_count: 0,
  },
  {
    id: 5,
    name: 'hearty-s-website',
    html_url: 'https://github.com/hearty28/hearty-s-website',
    description: 'Personal multi-page edition built in HTML5 and CSS3.',
    language: 'HTML',
    updated_at: '2024-10-15T00:00:00Z',
    stargazers_count: 0,
  },
  {
    id: 6,
    name: 'mountains',
    html_url: 'https://github.com/hearty28/mountains',
    description: 'CSS layout and alpine horizon typography study.',
    language: 'CSS',
    updated_at: '2024-10-01T00:00:00Z',
    stargazers_count: 0,
  },
  {
    id: 7,
    name: 'MOUNTAIN',
    html_url: 'https://github.com/hearty28/MOUNTAIN',
    description: 'Stylesheet composition experiment for scenic hero framing.',
    language: 'CSS',
    updated_at: '2024-09-25T00:00:00Z',
    stargazers_count: 0,
  },
  {
    id: 8,
    name: 'heart',
    html_url: 'https://github.com/hearty28/heart',
    description: 'Personal CSS practice repository.',
    language: 'CSS',
    updated_at: '2024-09-17T00:00:00Z',
    stargazers_count: 0,
  },
  {
    id: 9,
    name: 'hearty28',
    html_url: 'https://github.com/hearty28/hearty28',
    description: 'Config files for my GitHub profile.',
    language: 'Markdown',
    updated_at: '2024-09-17T00:00:00Z',
    stargazers_count: 0,
  },
];

const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'web', label: 'Web & UI' },
  { id: 'studies', label: 'CSS Studies' },
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [avatarError, setAvatarError] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [liveRepos, setLiveRepos] = useState<LiveGitHubRepo[]>(FALLBACK_REPOS);
  const [isSyncingRepos, setIsSyncingRepos] = useState(false);
  const [repoSyncNote, setRepoSyncNote] = useState<string>('Verified GitHub index');

  const syncGitHubRepos = useCallback(async () => {
    setIsSyncingRepos(true);
    try {
      const response = await fetch(
        'https://api.github.com/users/hearty28/repos?sort=updated&per_page=15'
      );
      if (!response.ok) {
        throw new Error('GitHub API rate limit reached');
      }
      const data: LiveGitHubRepo[] = await response.json();
      if (Array.isArray(data) && data.length > 0) {
        setLiveRepos(data);
        setRepoSyncNote(`Live from GitHub (${data.length} repos)`);
      }
    } catch {
      setRepoSyncNote('Showing cached GitHub index');
    } finally {
      setIsSyncingRepos(false);
    }
  }, []);

  useEffect(() => {
    void syncGitHubRepos();
  }, [syncGitHubRepos]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const languageSummary = useMemo(() => {
    const counts = new Map<string, number>();
    for (const repo of liveRepos) {
      const lang = repo.language || 'Config';
      counts.set(lang, (counts.get(lang) || 0) + 1);
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([name, count]) => ({ name, count }));
  }, [liveRepos]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const metrics = useMemo(() => {
    const repoCount = liveRepos.length > 0 ? String(liveRepos.length) : HERO_METRICS[0].value;
    return [
      { ...HERO_METRICS[0], value: repoCount },
      HERO_METRICS[1],
      HERO_METRICS[2],
      HERO_METRICS[3],
    ];
  }, [liveRepos.length]);

  const flagshipProject = PORTFOLIO_PROJECTS[0];

  const getBentoSpanClass = (index: number, total: number) => {
    if (total === 1) return 'lg:col-span-12';
    if (total === 2) return 'lg:col-span-6';
    if (total === 3) return 'lg:col-span-4';
    if (index === 0) return 'lg:col-span-7';
    if (index === 1) return 'lg:col-span-5';
    if (index === total - 1 && total === 6) return 'lg:col-span-12';
    return 'lg:col-span-4';
  };

  return (
    <div className="min-h-screen bg-[#F2F7F4] text-[#11221B]">
      <Header />

      <main>
        {/* 01. Editorial Broadsheet Hero & 3-Tile Identity Grid */}
        <section
          id="about"
          className="mx-auto max-w-6xl px-4 pt-10 pb-14 sm:px-6 lg:px-8 lg:pt-14 lg:pb-16"
        >
          <div className="border-b border-[#D5E3DA] pb-5">
            <p className="text-xs font-medium tracking-wide text-[#43594E]">
              {PROFILE.institution} · {PROFILE.location} · CIT 240 Open Source Portfolio
            </p>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="font-serif text-4xl font-medium tracking-tight text-[#11221B] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]">
                Building clear, resilient web systems from{' '}
                <span className="italic text-emerald-700">semantic markup</span> to dynamic web
                apps.
              </h1>
            </div>

            <div className="lg:col-span-4 lg:pb-1">
              <p className="text-sm leading-relaxed text-[#43594E]">{PROFILE.bio}</p>
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <a
                  href="#projects"
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                >
                  <span>Browse Hearty&apos;s Works</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-[#D5E3DA] bg-white px-4 py-2 text-xs font-semibold text-[#11221B] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E6F0EA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>@{PROFILE.handle}</span>
                </a>
              </div>
            </div>
          </div>

          {/* 3-Tile Asymmetric Identity Row */}
          <div className="mt-10 grid items-stretch gap-5 md:grid-cols-12">
            {/* Tile 1: Profile & Career Goal */}
            <article className="flex flex-col justify-between rounded-2xl border border-[#D5E3DA] bg-white p-6 md:col-span-5">
              <div className="flex items-start gap-4 sm:gap-5">
                {!avatarError ? (
                  <img
                    src={PROFILE.avatarUrl}
                    alt={`${PROFILE.name} profile portrait`}
                    referrerPolicy="no-referrer"
                    onError={() => setAvatarError(true)}
                    className="h-36 w-28 shrink-0 rounded-xl border border-[#D5E3DA] object-cover object-[50%_28%]"
                  />
                ) : (
                  <div
                    aria-label={`${PROFILE.name} monogram`}
                    className="flex h-36 w-28 shrink-0 items-center justify-center rounded-xl bg-emerald-800 font-serif text-2xl font-semibold text-white"
                  >
                    HE
                  </div>
                )}

                <div className="min-w-0 pt-1">
                  <h2 className="font-serif text-xl font-semibold text-[#11221B]">
                    {PROFILE.name}
                  </h2>
                  <p className="mt-1 text-xs font-medium leading-snug text-emerald-800">
                    {PROFILE.role}
                  </p>
                  <p className="mt-2 font-mono text-xs text-[#43594E]">
                    github.com/{PROFILE.handle}
                  </p>
                  <p className="mt-1 text-xs text-[#43594E]">{PROFILE.location}</p>
                </div>
              </div>

              <p className="mt-5 border-t border-[#E6F0EA] pt-4 text-sm leading-relaxed text-[#43594E]">
                {PROFILE.careerGoal}
              </p>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#E6F0EA] pt-4">
                <span className="truncate font-mono text-xs text-[#43594E]">{PROFILE.email}</span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#D5E3DA] px-3 py-1.5 text-xs font-semibold text-[#11221B] whitespace-nowrap shrink-0 transition-colors hover:bg-[#E6F0EA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-700" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </article>

            {/* Tile 2: Flagship Capstone Preview */}
            <article className="flex flex-col justify-between rounded-2xl border border-[#D5E3DA] bg-white p-6 md:col-span-4">
              <div className="flex items-center justify-between text-xs text-[#43594E]">
                <span>Featured Capstone</span>
                <span className="font-mono">blooddms</span>
              </div>

              <div className="my-4">
                <ProjectMockup type="blooddms" title={flagshipProject.title} compact />
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-[#43594E]">PHP · MySQL · JS</span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(flagshipProject)}
                  className="inline-flex min-h-[38px] items-center gap-1 text-xs font-semibold text-emerald-800 whitespace-nowrap hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                >
                  <span>Inspect Capstone</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>

            {/* Tile 3: Soft Sage Folio Index */}
            <aside className="flex flex-col justify-between rounded-2xl border border-[#C8DBD0] bg-[#E5EFE9] p-6 text-[#11221B] md:col-span-3">
              <div className="text-xs font-semibold text-[#43594E]">Folio Index</div>

              <dl className="my-4 space-y-4">
                {metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="border-b border-[#C8DBD0] pb-3 last:border-b-0 last:pb-0"
                  >
                    <dt className="text-[11px] text-[#43594E]">{metric.label}</dt>
                    <dd className="mt-0.5 font-mono text-xl font-semibold tabular-nums text-[#11221B]">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <a
                href="#showcase"
                className="inline-flex items-center justify-between text-xs font-semibold text-emerald-800 hover:underline"
              >
                <span>Open Source Dossier</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </aside>
          </div>
        </section>

        {/* Subtle Editorial Marquee Ribbon */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-y border-[#D5E3DA] bg-[#F8FBF9] py-3"
        >
          <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap font-serif text-sm italic text-[#43594E]">
            <span>
              selected works · hearty esteva folio · cit 240 open source · blooddms capstone ·
              semantic html5 · responsive css grid · github.com/hearty28
            </span>
            <span>
              selected works · hearty esteva folio · cit 240 open source · blooddms capstone ·
              semantic html5 · responsive css grid · github.com/hearty28
            </span>
          </div>
        </div>

        {/* 02. Featured Projects */}
        <section
          id="projects"
          className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
        >
          <div className="flex flex-col justify-between gap-6 border-b border-[#D5E3DA] pb-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wide text-emerald-800">
                01. Selected Works
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#11221B] sm:text-4xl">
                Hearty&apos;s Featured Projects
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#D5E3DA] bg-white p-1"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = activeCategory === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(option.id)}
                    className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${
                      isActive
                        ? 'bg-emerald-700 text-white'
                        : 'text-[#43594E] hover:text-[#11221B]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {filteredProjects.map((project, index) => {
              const spanClass = getBentoSpanClass(index, filteredProjects.length);
              const isWideFinalStrip =
                filteredProjects.length === 6 && index === filteredProjects.length - 1;

              return (
                <article
                  key={project.id}
                  className={`${spanClass} flex flex-col justify-between rounded-2xl border border-[#D5E3DA] bg-white p-6 transition-colors duration-150 hover:border-[#B8D0C2]`}
                >
                  {isWideFinalStrip ? (
                    <div className="grid items-center gap-6 md:grid-cols-12">
                      <div className="md:col-span-5">
                        <ProjectMockup type={project.mockupType} title={project.title} compact />
                      </div>
                      <div className="flex flex-col justify-between md:col-span-7">
                        <div>
                          <div className="flex items-center gap-2 text-xs text-[#43594E]">
                            <span>{project.categoryLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{project.year}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono">{project.techStack.join(' · ')}</span>
                          </div>
                          <h3 className="mt-2 font-serif text-2xl font-medium tracking-tight text-[#11221B]">
                            {project.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#43594E]">
                            {project.summary}
                          </p>
                        </div>

                        <div className="mt-5 flex flex-wrap items-center gap-2.5">
                          {project.liveDemoUrl && (
                            <a
                              href={project.liveDemoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                            >
                              <span>Live Demo</span>
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#11221B] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                          >
                            Details
                          </button>
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-[#D5E3DA] px-4 py-2 text-xs font-semibold text-[#11221B] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E6F0EA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                          >
                            <span>GitHub</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div>
                        <ProjectMockup
                          type={project.mockupType}
                          title={project.title}
                          compact={index !== 0}
                        />

                        <div className="mt-5 flex items-center gap-2 text-xs text-[#43594E]">
                          <span>{project.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{project.year}</span>
                        </div>

                        <h3 className="mt-1.5 font-serif text-xl font-medium tracking-tight text-[#11221B]">
                          {project.title}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-[#43594E]">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-6 border-t border-[#E6F0EA] pt-4">
                        <div className="font-mono text-xs text-[#43594E]">
                          {project.techStack.join(' · ')}
                        </div>

                        <div className="mt-4 flex flex-wrap items-center gap-2">
                          {project.liveDemoUrl ? (
                            <a
                              href={project.liveDemoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                            >
                              <span>Live Demo</span>
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setSelectedProject(project)}
                              className="inline-flex min-h-[40px] flex-1 items-center justify-center rounded-lg bg-[#11221B] px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                            >
                              Preview
                            </button>
                          )}

                          {project.liveDemoUrl && (
                            <button
                              type="button"
                              onClick={() => setSelectedProject(project)}
                              className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-[#D5E3DA] px-3 py-2 text-xs font-semibold text-[#11221B] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E6F0EA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                            >
                              Details
                            </button>
                          )}

                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-[#D5E3DA] px-3 py-2 text-xs font-semibold text-[#11221B] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E6F0EA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                          >
                            <span>GitHub</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>
                    </>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* 03. Technical Skills Matrix — Sticky Rail + Editorial Specification Ledger */}
        <section id="skills" className="border-t border-[#D5E3DA] bg-[#F8FBF9] py-16 lg:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="lg:sticky lg:top-24">
                  <p className="text-xs font-semibold tracking-wide text-emerald-800">
                    02. Capabilities & Stack
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#11221B] sm:text-4xl">
                    Technical Skills Matrix
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[#43594E]">
                    Structured competencies across client-side markup, responsive styling, PHP/MySQL
                    server workflows, and open-source repository management.
                  </p>
                </div>
              </div>

              <div className="divide-y divide-[#D5E3DA] border-t border-[#D5E3DA] lg:col-span-8 lg:border-t-0">
                {SKILL_GROUPS.map((group) => (
                  <article key={group.id} className="py-8 first:pt-0 last:pb-0">
                    <div className="grid gap-6 md:grid-cols-12">
                      <div className="md:col-span-5">
                        <span className="font-mono text-xs text-[#5E7669]">{group.index}</span>
                        <h3 className="mt-1 text-lg font-bold text-[#11221B]">{group.title}</h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#43594E]">
                          {group.description}
                        </p>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2 md:col-span-7">
                        {group.items.map((item) => (
                          <div
                            key={item.name}
                            className="rounded-xl border border-[#D5E3DA] bg-[#F2F7F4] p-4"
                          >
                            <div className="text-sm font-semibold text-[#11221B]">{item.name}</div>
                            <div className="mt-1 text-xs leading-relaxed text-[#43594E]">
                              {item.context}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 04. Open Source & Capstone Showcase — Two-Column Dossier + Live GitHub Feed */}
        <section
          id="showcase"
          className="mx-auto max-w-6xl border-t border-[#D5E3DA] px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-[#D5E3DA] pb-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wide text-emerald-800">
                03. CIT 240 & Open Source
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#11221B] sm:text-4xl">
                Capstone & Repository Dossier
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs text-[#43594E]">{repoSyncNote}</span>
              <button
                type="button"
                onClick={() => void syncGitHubRepos()}
                disabled={isSyncingRepos}
                className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-[#D5E3DA] bg-white px-3 py-1.5 text-xs font-medium text-[#11221B] whitespace-nowrap shrink-0 transition-colors hover:bg-[#E6F0EA] disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${isSyncingRepos ? 'animate-spin' : ''}`} />
                <span>Sync GitHub</span>
              </button>
            </div>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* Left: Capstone Deliverables */}
            <div className="space-y-5 lg:col-span-6">
              {CAPSTONE_SHOWCASE.map((item) => (
                <article
                  key={item.index}
                  className="rounded-2xl border border-[#D5E3DA] bg-white p-6"
                >
                  <div className="flex items-center justify-between text-xs text-[#43594E]">
                    <span className="font-mono">{item.index}</span>
                    <span>{item.courseContext}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-xl font-medium text-[#11221B]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#43594E]">{item.description}</p>
                  <ul className="mt-4 space-y-1.5 border-t border-[#E6F0EA] pt-3.5 text-xs text-[#43594E]">
                    {item.deliverables.map((deliverable) => (
                      <li key={deliverable} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-700"
                        />
                        <span>{deliverable}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4">
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 hover:underline"
                    >
                      <span>Inspect Repository</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            {/* Right: Live GitHub Index + Language Breakdown */}
            <div className="flex flex-col rounded-2xl border border-[#D5E3DA] bg-white lg:col-span-6">
              <div className="border-b border-[#D5E3DA] p-6">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-sm font-bold text-[#11221B]">
                    GitHub Repositories (@{PROFILE.handle})
                  </h3>
                  <a
                    href={`${PROFILE.githubUrl}?tab=repositories`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 whitespace-nowrap hover:underline"
                  >
                    <span>Open GitHub</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#43594E]">
                  {languageSummary.map((item) => (
                    <span key={item.name} className="font-mono tabular-nums">
                      {item.name}: {item.count}
                    </span>
                  ))}
                </div>
              </div>

              <div className="divide-y divide-[#E6F0EA]">
                {liveRepos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-4 px-6 py-3.5 transition-colors hover:bg-[#F2F7F4]"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="truncate font-mono text-xs font-semibold text-[#11221B]">
                          {repo.name}
                        </span>
                        <span aria-hidden="true" className="text-[#C8DBD0]">
                          ·
                        </span>
                        <span className="font-mono text-[11px] text-[#43594E]">
                          {repo.language || 'Config'}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-xs text-[#43594E]">
                        {repo.description || 'Public coursework and web development repository.'}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#5E7669]" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 05. Soft Sage Contact Band */}
        <section id="contact" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
          <div className="rounded-2xl border border-[#C8DBD0] bg-[#E5EFE9] p-6 text-[#11221B] sm:p-10 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold tracking-wide text-emerald-800">04. Contact</p>
                <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#11221B] sm:text-4xl">
                  Let&apos;s build something meaningful together.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#43594E]">
                  Available for web development collaborations, CIT 240 open source reviews, and
                  software internship conversations.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Email Directly</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[#C8DBD0] bg-white px-4 py-2.5 text-xs font-semibold text-[#11221B] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#F2F7F4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-700" />
                        <span>Email Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <dl className="divide-y divide-[#D5E3DA] rounded-xl border border-[#D5E3DA] bg-white px-6 text-sm">
                  <div className="flex items-center justify-between gap-4 py-4">
                    <dt className="text-[#43594E]">Email</dt>
                    <dd className="font-medium text-[#11221B]">
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="inline-flex items-center gap-1.5 hover:text-emerald-800"
                      >
                        <Mail className="h-4 w-4" />
                        <span>{PROFILE.email}</span>
                      </a>
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-4 py-4">
                    <dt className="text-[#43594E]">GitHub</dt>
                    <dd className="font-medium text-[#11221B]">
                      <a
                        href={PROFILE.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 hover:text-emerald-800"
                      >
                        <Github className="h-4 w-4" />
                        <span>github.com/{PROFILE.handle}</span>
                      </a>
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-4 py-4">
                    <dt className="text-[#43594E]">Location</dt>
                    <dd className="font-medium text-[#11221B]">{PROFILE.location}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#D5E3DA] bg-[#F8FBF9] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-[#43594E] sm:flex-row sm:px-6 lg:px-8">
          <p>
            © 2026 {PROFILE.name}. Built for CIT 240: Open Source Programming.
          </p>
          <div className="flex items-center gap-6">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#11221B]"
            >
              GitHub
            </a>
            <a href={`mailto:${PROFILE.email}`} className="hover:text-[#11221B]">
              Email
            </a>
            <a href="#about" className="hover:text-[#11221B]">
              Back to Top
            </a>
          </div>
        </div>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}

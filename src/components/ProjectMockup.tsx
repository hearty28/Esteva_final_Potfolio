import { PortfolioProject } from '../data/portfolioData';

interface ProjectMockupProps {
  type: PortfolioProject['mockupType'];
  title: string;
  compact?: boolean;
}

export function ProjectMockup({ type, title, compact = false }: ProjectMockupProps) {
  const heightClass = compact ? 'h-52' : 'h-72 sm:h-80';

  if (type === 'blooddms') {
    return (
      <div
        role="img"
        aria-label={`${title} interface preview`}
        className={`relative w-full ${heightClass} overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 p-4`}
      >
        <div className="flex items-center justify-between border-b border-zinc-200 pb-2.5">
          <span className="font-mono text-[11px] font-medium text-zinc-500">
            admin_dashboard.php
          </span>
          <span className="font-mono text-[11px] text-rose-600">PHP · MySQL</span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2.5">
          <div className="rounded-lg border border-zinc-200 bg-white p-2.5">
            <div className="text-[10px] font-medium text-zinc-500">Accepted Units</div>
            <div className="mt-1 font-mono text-lg font-semibold tabular-nums text-zinc-950">
              148
            </div>
          </div>
          <div className="rounded-lg border border-zinc-200 bg-white p-2.5">
            <div className="text-[10px] font-medium text-zinc-500">Pending Queue</div>
            <div className="mt-1 font-mono text-lg font-semibold tabular-nums text-rose-600">
              12
            </div>
          </div>
          <div className="rounded-lg border border-zinc-200 bg-white p-2.5">
            <div className="text-[10px] font-medium text-zinc-500">Stock Alerts</div>
            <div className="mt-1 font-mono text-lg font-semibold tabular-nums text-zinc-950">
              O- / AB+
            </div>
          </div>
        </div>

        <div className="mt-3 rounded-lg border border-zinc-200 bg-white p-3">
          <div className="flex items-center justify-between text-[11px] font-medium text-zinc-500">
            <span>Recent Blood Requests</span>
            <span className="font-mono">blood_requests.php</span>
          </div>
          <div className="mt-2 space-y-1.5 font-mono text-[11px]">
            <div className="flex items-center justify-between border-b border-zinc-100 pb-1 text-zinc-700">
              <span>REQ-204 · Type O+</span>
              <span className="text-emerald-700">Approved</span>
            </div>
            <div className="flex items-center justify-between border-b border-zinc-100 pb-1 text-zinc-700">
              <span>REQ-205 · Type A-</span>
              <span className="text-amber-700">Review</span>
            </div>
            <div className="flex items-center justify-between text-zinc-700">
              <span>REQ-206 · Type B+</span>
              <span className="text-emerald-700">Dispatched</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'weather') {
    return (
      <div
        role="img"
        aria-label={`${title} interface preview`}
        className={`relative w-full ${heightClass} overflow-hidden rounded-xl border border-zinc-200 bg-slate-50 p-4`}
      >
        <div className="flex items-center justify-between border-b border-zinc-200 pb-2.5">
          <span className="font-mono text-[11px] font-medium text-zinc-500">
            forecasting21.netlify.app
          </span>
          <span className="font-mono text-[11px] text-blue-600">Weather Forecast</span>
        </div>

        <div className="mt-3 flex items-end justify-between rounded-lg border border-zinc-200 bg-white p-4">
          <div>
            <div className="text-xs font-medium text-zinc-500">Current Forecast</div>
            <div className="mt-1 font-mono text-3xl font-semibold tabular-nums text-zinc-950">
              28°C
            </div>
            <div className="mt-1 text-xs text-zinc-600">Partly Cloudy · Humidity 68%</div>
          </div>
          <svg
            viewBox="0 0 64 48"
            className="h-12 w-16 text-blue-600"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="24" cy="18" r="9" stroke="currentColor" strokeWidth="2.5" />
            <path
              d="M22 38h24a8 8 0 0 0 1-15.9A11 11 0 0 0 25.5 21 8.5 8.5 0 0 0 22 38Z"
              className="fill-blue-50 stroke-current"
              strokeWidth="2.5"
            />
          </svg>
        </div>

        <div className="mt-3 grid grid-cols-4 gap-2 text-center font-mono text-[11px]">
          {[
            { day: 'MON', temp: '30°' },
            { day: 'TUE', temp: '29°' },
            { day: 'WED', temp: '31°' },
            { day: 'THU', temp: '28°' },
          ].map((item) => (
            <div key={item.day} className="rounded-lg border border-zinc-200 bg-white py-2">
              <div className="text-[10px] text-zinc-500">{item.day}</div>
              <div className="mt-1 font-semibold tabular-nums text-zinc-950">{item.temp}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'wvsu') {
    return (
      <div
        role="img"
        aria-label={`${title} interface preview`}
        className={`relative w-full ${heightClass} overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 p-4`}
      >
        <div className="flex items-center justify-between border-b border-zinc-200 pb-2.5">
          <span className="font-mono text-[11px] font-medium text-zinc-500">wvsu/index.html</span>
          <span className="font-mono text-[11px] text-zinc-500">HTML5 · Bootstrap</span>
        </div>

        <div className="mt-3 rounded-lg border border-zinc-200 bg-white p-4">
          <div className="text-[11px] font-medium text-rose-700">
            West Visayas State University
          </div>
          <div className="mt-1 font-serif text-lg font-medium text-zinc-950">
            Academic Excellence & Open Computing
          </div>
          <div className="mt-2 h-1.5 w-2/3 rounded bg-zinc-200" />
          <div className="mt-1.5 h-1.5 w-1/2 rounded bg-zinc-200" />
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <div className="rounded-lg border border-zinc-200 bg-white p-3">
            <div className="text-[11px] font-semibold text-zinc-900">CICT Track</div>
            <div className="mt-1 text-[11px] text-zinc-500">Open Source & Web Systems</div>
          </div>
          <div className="rounded-lg border border-zinc-200 bg-white p-3">
            <div className="text-[11px] font-semibold text-zinc-900">Campus Portal</div>
            <div className="mt-1 text-[11px] text-zinc-500">Responsive Grid Layout</div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'anthology') {
    return (
      <div
        role="img"
        aria-label={`${title} interface preview`}
        className={`relative w-full ${heightClass} overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 p-4`}
      >
        <div className="flex items-center justify-between border-b border-zinc-200 pb-2.5">
          <span className="font-mono text-[11px] font-medium text-zinc-500">
            heart-final-project.netlify.app
          </span>
          <span className="font-mono text-[11px] text-zinc-500">5 Linked Pages</span>
        </div>

        <div className="mt-3 flex items-center gap-4 border-b border-zinc-200 pb-2 text-[11px] font-medium text-zinc-600">
          <span className="text-zinc-950 underline underline-offset-4">Home</span>
          <span>About</span>
          <span>Activity</span>
          <span>Family</span>
          <span>Contact</span>
        </div>

        <div className="mt-3 grid grid-cols-5 gap-2.5">
          <div className="col-span-3 rounded-lg border border-zinc-200 bg-white p-3">
            <div className="text-xs font-semibold text-zinc-950">Personal Anthology</div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-500">
              Unified navigation across biography, coursework logs, and family chapters.
            </p>
          </div>
          <div className="col-span-2 flex flex-col justify-between rounded-lg border border-zinc-200 bg-white p-3 font-mono text-[10px] text-zinc-500">
            <span>about.html</span>
            <span>activity.html</span>
            <span>family.html</span>
            <span>contact.html</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'personal') {
    return (
      <div
        role="img"
        aria-label={`${title} interface preview`}
        className={`relative w-full ${heightClass} overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 p-4`}
      >
        <div className="flex items-center justify-between border-b border-zinc-200 pb-2.5">
          <span className="font-mono text-[11px] font-medium text-zinc-500">
            hearty-s-website
          </span>
          <span className="font-mono text-[11px] text-zinc-500">Pure HTML & CSS</span>
        </div>

        <div className="mt-3 rounded-lg border border-zinc-200 bg-white p-4">
          <div className="font-serif text-base font-medium text-zinc-950">
            Stories, Recipes & Early Web Craft
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-[11px]">
            <div className="rounded border border-zinc-200 p-2 text-zinc-700">about.html</div>
            <div className="rounded border border-zinc-200 p-2 text-zinc-700">food.html</div>
            <div className="rounded border border-zinc-200 p-2 text-zinc-700">family.html</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${title} interface preview`}
      className={`relative w-full ${heightClass} overflow-hidden rounded-xl border border-slate-200 bg-slate-800 p-4 text-white`}
    >
      <div className="flex items-center justify-between border-b border-slate-700 pb-2.5">
        <span className="font-mono text-[11px] text-slate-300">hearrrttt.netlify.app</span>
        <span className="font-mono text-[11px] text-slate-300">MOUNTAIN</span>
      </div>
      <div className="relative mt-4 flex h-36 flex-col justify-between overflow-hidden rounded-lg border border-slate-700 bg-gradient-to-b from-slate-700 to-slate-800 p-4">
        <div className="font-serif text-lg font-medium tracking-tight text-white">
          WANDERLUST
        </div>
        <svg viewBox="0 0 320 90" className="w-full text-slate-600" fill="none" aria-hidden="true">
          <path
            d="M0 85 L68 30 L124 68 L196 14 L268 64 L320 38 L320 90 L0 90 Z"
            fill="currentColor"
            opacity="0.65"
          />
          <path
            d="M0 85 L92 48 L156 75 L235 28 L320 72 L320 90 L0 90 Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </div>
  );
}

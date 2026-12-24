import type { ReactNode } from 'react';

const KOITO_URL = "https://koito.lenny.wtf";

type BarProps = {
  className?: string;
};

export const SkeletonBar = ({ className = 'w-24' }: BarProps) => (
  <span
    aria-hidden="true"
    className={`inline-block rounded-4xl bg-current opacity-20 motion-safe:animate-pulse ${className}`}
  />
);

type FrameProps = {
  /** Same root classes the real widget uses. */
  className: string;
  children: ReactNode;
};

const Frame = ({ className, children }: FrameProps) => (
  <div className={className} role="status" aria-busy="true">
    {children}
  </div>
);

/** Mirrors the widgets' title line: <p class="text-xs opacity-60"><code>icon ~/name</code></p> */
const TitleLine = ({ width = 'w-44' }: { width?: string }) => (
  <p className="text-xs opacity-60">
    <code className="inline-flex items-center gap-1">
      <SkeletonBar className="h-[1.25em] w-[1.25em] rounded-xs" />
      <SkeletonBar className={`h-[1em] ${width}`} />
    </code>
  </p>
);

/** Mirrors the widgets' footer: <p><small class="opacity-60">Powered by …</small></p> */
const FootLine = ({ className = 'mt-2', width = 'w-1/2' }: { className?: string; width?: string }) => (
  <p className={className}>
    <small className="opacity-60">
      <SkeletonBar className={`h-[0.9em] ${width}`} />
    </small>
  </p>
);

const WEEKS = 53;
const DAYS_PER_WEEK = 7;
const LEVEL_SQUARES = 5;

export const GitHubSkeleton = () => (
  <Frame className="rounded-4xl p-4 border-2 shadow-md bg-zinc-900 min-w-0">
    <TitleLine width="w-28" />
    <p className="mt-1 min-h-[1.6em]">
      <SkeletonBar className="h-[1em] w-1/2" />
    </p>
    <div className="mt-2 min-w-0">
      <div className="flex gap-px mt-1 sm:mt-0 sm:gap-0.75">
        {Array.from({ length: WEEKS }, (_, week) => (
          <div key={week} className="flex min-w-0 flex-1 flex-col gap-1 sm:gap-0.75">
            {Array.from({ length: DAYS_PER_WEEK }, (_, day) => (
              <SkeletonBar key={day} className="w-full aspect-square rounded-xs" />
            ))}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-1 mt-2 text-[10px]">
        <SkeletonBar className="h-[1em] w-9" />
        {Array.from({ length: LEVEL_SQUARES }, (_, level) => (
          <SkeletonBar key={level} className="h-2.5 w-2.5 rounded-xs" />
        ))}
        <SkeletonBar className="h-[1em] w-9" />
      </div>
    </div>
    <FootLine width="w-1/2" />
  </Frame>
);

export const NowPlayingSkeleton = () => (
  <a href={KOITO_URL} target="_blank" rel="noreferrer" className="no-underline">
    <Frame className="rounded-4xl p-4 bg-zinc-900 shadow-md transition-transform koito">
      <TitleLine width="w-14" />
      <p className="mt-1">
        <SkeletonBar className="h-[1em] w-3/4" />
      </p>
    </Frame>
  </a>
);

export const MoscowClockSkeleton = () => (
  <Frame className="rounded-4xl p-4 border-2 shadow-md bg-zinc-900 min-w-0">
    <TitleLine width="w-24" />
    <p className="mt-1">
      <SkeletonBar className="h-[1em] w-20" />
    </p>
    <p>
      <small>
        <SkeletonBar className="h-[0.9em] w-32" />
      </small>
    </p>
    <small className="opacity-60">
      <SkeletonBar className="h-[0.9em] w-24" />
    </small>
  </Frame>
);

export const MoscowWeatherSkeleton = () => (
  <Frame className="rounded-4xl p-4 border-2 shadow-md bg-zinc-900 min-w-0 transition-transform">
    <TitleLine width="w-10" />
    <p className="mt-1">
      <SkeletonBar className="h-[1em] w-1/2" />
    </p>
    <p>
      <small>
        <SkeletonBar className="h-[0.9em] w-3/4" />
      </small>
    </p>
    <FootLine className="" width="w-28" />
  </Frame>
);
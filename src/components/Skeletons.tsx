import { Card } from './Card';
import { CardLink } from './CardLink';
import { ICON_CLOCK, ICON_GITHUB, ICON_KOITO, ICON_WEATHER } from './icons';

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
  <Card label="~/github_activity" icon={ICON_GITHUB} busy>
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
  </Card>
);

export const NowPlayingSkeleton = () => (
  <CardLink label="~/koito" icon={ICON_KOITO} href={KOITO_URL} viewBox="0 0 512 512" className="koito" busy>
    <div className="mt-2 flex items-center gap-2 min-w-0">
      <SkeletonBar className="h-12 w-12 shrink-0 rounded-2xl!" />
      <div className="min-w-0">
        <p className="mt-0.5">
          <SkeletonBar className="h-[1em] w-3/4" />
        </p>
        <p className="-mt-1">
          <small>
            <SkeletonBar className="h-[0.9em] w-5/6" />
          </small>
        </p>
      </div>
    </div>
  </CardLink>
);

export const MoscowClockSkeleton = () => (
  <Card label="~/current_time" icon={ICON_CLOCK} wrapperClassName="flex-1" busy>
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
  </Card>
);

export const MoscowWeatherSkeleton = () => (
  <Card label="~/wttr" icon={ICON_WEATHER} wrapperClassName="flex-1" busy>
    <p className="mt-1">
      <SkeletonBar className="h-[1em] w-1/2" />
    </p>
    <p>
      <small>
        <SkeletonBar className="h-[0.9em] w-3/4" />
      </small>
    </p>
    <FootLine className="" width="w-28" />
  </Card>
);
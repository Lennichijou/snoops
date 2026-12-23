import { Fragment, useCallback, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import {
  Cloud,
  CloudDrizzle,
  CloudLightning,
  CloudRain,
  CloudSnow,
  Sun,
  WaterDrop,
  Wind,
  type IconDefinition,
  type IconPack,
} from '@boxicons/js';
import BoxIcon from './BoxIcon';
import { MoscowWeatherSkeleton } from './Skeletons';

const WTTR_URL = 'https://wttr.in/Moscow';
const API_URL = '/api/weather';
const POLL_INTERVAL_MS = 10 * 60_000;

type Weather = {
  description: string;
  temp: number | null;
  feelsLike: number | null;
  humidity: number | null;
  windSpeed: number | null;
  windDir: string | null;
  code: number | null;
  min: number | null;
  max: number | null;
};

type State = { kind: 'loading' | 'error' } | { kind: 'ready'; weather: Weather };

const WIND_DIRS: Record<string, string> = {
  N: 'С', NNE: 'ССВ', NE: 'СВ', ENE: 'ВСВ',
  E: 'В', ESE: 'ВЮВ', SE: 'ЮВ', SSE: 'ЮЮВ',
  S: 'Ю', SSW: 'ЮЮЗ', SW: 'ЮЗ', WSW: 'ЗЮЗ',
  W: 'З', WNW: 'ЗСЗ', NW: 'СЗ', NNW: 'ССЗ',
};

const ICONS: Record<number, { icon: IconDefinition; pack: IconPack }> = {
  113: { icon: Sun, pack: 'filled' },
  116: { icon: Cloud, pack: 'filled' }, 119: { icon: Cloud, pack: 'filled' }, 122: { icon: Cloud, pack: 'filled' },
  143: { icon: Cloud, pack: 'filled' }, 248: { icon: Cloud, pack: 'filled' }, 260: { icon: Cloud, pack: 'filled' },
  176: { icon: CloudDrizzle, pack: 'basic' }, 263: { icon: CloudDrizzle, pack: 'basic' }, 266: { icon: CloudDrizzle, pack: 'basic' },
  281: { icon: CloudDrizzle, pack: 'basic' }, 284: { icon: CloudDrizzle, pack: 'basic' }, 311: { icon: CloudDrizzle, pack: 'basic' },
  293: { icon: CloudRain, pack: 'filled' }, 296: { icon: CloudRain, pack: 'filled' }, 299: { icon: CloudRain, pack: 'filled' }, 302: { icon: CloudRain, pack: 'filled' },
  308: { icon: CloudRain, pack: 'filled' }, 314: { icon: CloudRain, pack: 'filled' }, 317: { icon: CloudRain, pack: 'filled' }, 320: { icon: CloudRain, pack: 'filled' },
  353: { icon: CloudRain, pack: 'filled' }, 356: { icon: CloudRain, pack: 'filled' }, 359: { icon: CloudRain, pack: 'filled' }, 362: { icon: CloudRain, pack: 'filled' },
  365: { icon: CloudRain, pack: 'filled' }, 368: { icon: CloudRain, pack: 'filled' },
  323: { icon: CloudSnow, pack: 'basic' }, 326: { icon: CloudSnow, pack: 'basic' }, 329: { icon: CloudSnow, pack: 'basic' }, 332: { icon: CloudSnow, pack: 'basic' },
  335: { icon: CloudSnow, pack: 'basic' }, 338: { icon: CloudSnow, pack: 'basic' }, 350: { icon: CloudSnow, pack: 'basic' }, 371: { icon: CloudSnow, pack: 'basic' },
  374: { icon: CloudSnow, pack: 'basic' }, 377: { icon: CloudSnow, pack: 'basic' },
  200: { icon: CloudLightning, pack: 'filled' }, 386: { icon: CloudLightning, pack: 'filled' }, 389: { icon: CloudLightning, pack: 'filled' },
  392: { icon: CloudLightning, pack: 'filled' }, 395: { icon: CloudLightning, pack: 'filled' },
};

const iconFor = (code: number | null) => ICONS[code ?? -1] ?? { icon: Cloud, pack: 'filled' as const };

const formatTemp = (temp: number | null) => (temp === null ? '?' : `${temp}°`);

const MoscowWeather = () => {
  const [state, setState] = useState<State>({ kind: 'loading' });

  const load = useCallback(async (signal: AbortSignal) => {
    try {
      const response = await fetch(API_URL, { signal });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

      setState({ kind: 'ready', weather: (await response.json()) as Weather });
    } catch {
      if (!signal.aborted) setState({ kind: 'error' });
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal);

    const interval = setInterval(() => {
      if (!controller.signal.aborted) load(controller.signal);
    }, POLL_INTERVAL_MS);

    return () => {
      controller.abort();
      clearInterval(interval);
    };
  }, [load]);

  const { kind } = state;
  const weather = kind === 'ready' ? state.weather : null;

  const details: ReactNode[] = weather
    ? [
        weather.windSpeed !== null ? (
          <>
            <BoxIcon icon={Wind} ariaLabel="ветер" />{' '}
            {weather.windDir ? `${WIND_DIRS[weather.windDir] ?? weather.windDir}` : ''}{', '}
            {weather.windSpeed} км/ч
          </>
        ) : null,
        weather.humidity !== null ? (
          <>
            <BoxIcon icon={WaterDrop} pack="filled" ariaLabel="влажность" /> {weather.humidity}%
          </>
        ) : null,
        weather.min !== null && weather.max !== null ? (
          <>{`${formatTemp(weather.min)}…${formatTemp(weather.max)} сегодня`}</>
        ) : null,
      ].filter(Boolean)
    : [];

  if (kind === 'loading') return <MoscowWeatherSkeleton />;

  return (
      <div className="rounded-4xl p-4 border-2 shadow-md bg-zinc-900 min-w-0 transition-transform">
        <p className="text-xs opacity-60"><code>
          <svg xmlns="http://www.w3.org/2000/svg" width="1.25em" height="1.25em" viewBox="0 0 24 24" className="icon-stuff">
	<path d="M0 0h24v24H0z" fill="none" />
	<path fill="currentColor" d="M12 2C6.49 2 2 6.49 2 12c0 .55.45 1 1 1h8v6c0 1.65 1.35 3 3 3s3-1.35 3-3v-1h-2v1c0 .55-.45 1-1 1s-1-.45-1-1v-6h8c.55 0 1-.45 1-1c0-5.51-4.49-10-10-10" />
</svg> ~/wttr</code></p>
<p className='mt-1'><b>Москва: </b>
          {kind === 'error' && <span className="">не удалось получить данные с wttr.in</span>}
          {weather && (
            <span className="">
              <BoxIcon {...iconFor(weather?.code ?? null)} /> {formatTemp(weather.temp)}, {weather.description.toLowerCase()}
            </span>
          )}
        </p>
        {weather && (
          <p className="">
            <small>
              {details.map((detail, index) => (
                <Fragment key={index}>
                  {index > 0 && ', '}
                  {detail}
                </Fragment>
              ))}
            </small>
          </p>
        )}
        <p className="">
          <small className="opacity-60">
            Powered by <a href={WTTR_URL} target="_blank" rel="noreferrer">wttr.in</a>.{' '}
          </small>
        </p>
      </div>
  );
};

export default MoscowWeather;

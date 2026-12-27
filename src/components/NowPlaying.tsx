import { useCallback, useEffect, useState } from 'react';
import { NoEntry, Pause, Play, type IconDefinition } from '@boxicons/js';
import BoxIcon from './BoxIcon';
import { CardLink } from './CardLink';
import { ICON_KOITO } from './icons';
import { NowPlayingSkeleton } from './Skeletons';

const KOITO_URL = import.meta.env.KOITO_URL;
const API_URL = '/api/koito';
const POLL_INTERVAL_MS = 30_000;

type Track = {
  title: string;
  artists: string[];
  album: string | null;
  cover: string | null;
};

type Kind = 'loading' | 'playing' | 'last' | 'idle' | 'error';

type State =
  | { kind: 'loading' | 'idle' | 'error' }
  | { kind: 'playing' | 'last'; track: Track };

const NowPlaying = () => {
  const [state, setState] = useState<State>({ kind: 'loading' });

  const load = useCallback(async (signal: AbortSignal) => {
    try {
      const response = await fetch(API_URL, { signal });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

      const body = (await response.json()) as { state: Kind; track: Track | null };

      if ((body.state === 'playing' || body.state === 'last') && body.track) {
        setState({ kind: body.state, track: body.track });
        return;
      }

      setState({ kind: body.state === 'error' ? 'error' : body.state });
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
  const track = 'track' in state ? state.track : null;

  let icon: IconDefinition | null = null;
  let text = '';

  if (kind === 'error') {
    icon = NoEntry;
    text = 'Не удалось связаться с Koito';
  } else if (kind === 'idle') {
    text = 'Ничего';
  } else if (track) {
    icon = kind === 'last' ? Pause : Play;
  }

  if (kind === 'loading') return <NowPlayingSkeleton />;

  return (
    <CardLink label="~/koito" icon={ICON_KOITO} href={KOITO_URL} viewBox="0 0 512 512" className="koito">
      {track ? (
        <div className="mt-2 flex items-center gap-2 min-w-0">
          {track.cover && (
            <img
              src={track.cover}
              alt=""
              width="48"
              height="48"
              loading="lazy"
              className="h-12 w-12 shrink-0 rounded-2xl border-2 object-cover"
            />
          )}
          <div className="min-w-0">
            <p className="mt-0.5">
              {icon ? <BoxIcon icon={icon} pack="filled" /> : null} <b>{track.title}</b>
            </p>
            <p className="-mt-1">
            {track.artists.length > 0 && (
              
                <small className="">{track.artists.join(', ')}</small>
              
            )}
            {track.album && (
               <><small className="opacity-60"> - {track.album}</small></>
            )}
            </p>
          </div>
        </div>
      ) : (
        <p className="mt-1">
          {icon ? <BoxIcon icon={icon} pack="filled" /> : null} {text}
        </p>
      )}
    </CardLink>
  );
};

export default NowPlaying;

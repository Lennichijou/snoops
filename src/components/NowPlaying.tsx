import { useCallback, useEffect, useState } from 'react';
import { NoEntry, Pause, Play, type IconDefinition } from '@boxicons/js';
import BoxIcon from './BoxIcon';
import { CardLink } from './CardLink';
import { ICON_KOITO } from './icons';
import { NowPlayingSkeleton } from './Skeletons';

const KOITO_URL = import.meta.env.KOITO_URL;
const API_URL = '/api/koito';
const POLL_INTERVAL_MS = 30_000;

type Track = { title: string; artists: string[] };

type Kind = 'loading' | 'playing' | 'last' | 'idle' | 'error';

type State =
  | { kind: 'loading' | 'idle' | 'error' }
  | { kind: 'playing' | 'last'; track: Track };

const formatTrack = ({ title, artists }: Track) =>
  artists.length > 0 ? `${artists.join(', ')} - ${title}` : title;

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
    text = formatTrack(track);
  }

  if (kind === 'loading') return <NowPlayingSkeleton />;

  return (
    <CardLink label="~/koito" icon={ICON_KOITO} href={KOITO_URL} viewBox="0 0 512 512" className="koito">
      <p className="mt-1">
        {icon ? <BoxIcon icon={icon} pack="filled" /> : null} {text}
      </p>
    </CardLink>
  );
};

export default NowPlaying;

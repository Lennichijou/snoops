import type { APIRoute } from "astro";

const KOITO_URL = import.meta.env.KOITO_URL;
const NOW_PLAYING_URL = `${KOITO_URL}/apis/web/v1/now-playing`;
const LAST_LISTENED_URL = `${KOITO_URL}/apis/web/v1/listens?limit=1&period=all_time&page=0`;
const albumUrl = (id: number) => `${KOITO_URL}/apis/web/v1/album/${id}`;
const TIMEOUT_MS = 2500;

type KoitoImage = {
  xs: string;
  small: string;
  medium: string;
  large: string;
  xl: string;
};

type KoitoTrack = {
  title: string;
  artists: { name: string }[] | null;
  image?: KoitoImage | null;
  album_id?: number | null;
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });

const fetchKoito = async (url: string, signal: AbortSignal): Promise<unknown> => {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return await response.json();
};

const coverUrl = (image: KoitoImage | null | undefined) =>
  image?.small ? `${KOITO_URL}${image.small}` : null;

const albumTitle = async (albumId: number | null | undefined, signal: AbortSignal) => {
  if (!albumId) return null;
  try {
    const album = (await fetchKoito(albumUrl(albumId), signal)) as { title?: string };
    return album.title ?? null;
  } catch {
    return null;
  }
};

const toTrack = (track: KoitoTrack, album: string | null) => ({
  title: track.title,
  artists: track.artists?.map((artist) => artist.name) ?? [],
  album,
  cover: coverUrl(track.image),
});

export const GET: APIRoute = async () => {
  const signal = AbortSignal.timeout(TIMEOUT_MS);

  try {
    const nowPlaying = (await fetchKoito(NOW_PLAYING_URL, signal)) as {
      currently_playing: boolean;
      track: KoitoTrack | null;
    };

    if (nowPlaying.currently_playing && nowPlaying.track?.title) {
      const album = await albumTitle(nowPlaying.track.album_id, signal);
      return json({ state: "playing", track: toTrack(nowPlaying.track, album) });
    }

    const listens = (await fetchKoito(LAST_LISTENED_URL, signal)) as {
      items?: { track: KoitoTrack }[];
    };
    const lastPlayed = listens.items?.[0]?.track;

    if (lastPlayed?.title) {
      return json({ state: "last", track: toTrack(lastPlayed, null) });
    }

    return json({ state: "idle", track: null });
  } catch {
    return json({ state: "error" }, 502);
  }
};
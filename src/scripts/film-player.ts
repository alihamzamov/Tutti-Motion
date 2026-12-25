// Plays the wedding film in the dialog's video element.
//
// The film is stored as a stream: a playlist (film.m3u8) that lists 10-second pieces. Browsers
// that can play a stream themselves, such as Safari and current Chrome, are just given the
// playlist. For the others, such as Firefox, this script loads the pieces and hands them to the
// player a little ahead of where the viewer is.
//
// If the stream fails, the smaller single-file copy plays instead. If that fails too, the
// "Unable to load the film" message replaces the player.

const STREAM_TYPE = 'application/vnd.apple.mpegurl';
const PIECE_TYPE = 'video/mp4; codecs="avc1.64001f, mp4a.40.2"';
const LOAD_AHEAD = 34; // seconds of film kept ready in front of the viewer
const KEEP_BEHIND = 75; // seconds kept after they are watched, so rewinding is instant

interface Piece {
  url: URL;
  start: number;
  duration: number;
}

interface Session {
  closed: boolean;
  usingBackup: boolean;
  requests: AbortController;
  cleanups: (() => void)[];
  objectUrl: string | null;
}

export function createFilmPlayer(player: HTMLVideoElement, errorMessage: HTMLElement) {
  let session: Session | null = null;

  function stop() {
    if (!session) return;
    session.closed = true;
    session.requests.abort();
    session.cleanups.forEach((remove) => remove());
    player.pause();
    player.removeAttribute('src');
    player.load();
    if (session.objectUrl) URL.revokeObjectURL(session.objectUrl);
    session = null;
  }

  function start() {
    stop();
    const current: Session = {
      closed: false,
      usingBackup: false,
      requests: new AbortController(),
      cleanups: [],
      objectUrl: null,
    };
    session = current;
    player.hidden = false;
    errorMessage.hidden = true;

    // True once the dialog has closed or the backup has taken over, so loading must stop.
    const streamEnded = () => current.closed || current.usingBackup;

    const listen = (target: EventTarget, event: string, handler: () => void, options?: AddEventListenerOptions) => {
      target.addEventListener(event, handler, options);
      current.cleanups.push(() => target.removeEventListener(event, handler, options));
    };

    // A browser may refuse to start by itself. The viewer can still press play.
    const play = () => player.play().catch(() => {});

    function useBackup() {
      if (current.closed) return;
      if (current.usingBackup) {
        player.hidden = true;
        errorMessage.hidden = false;
        return;
      }
      current.usingBackup = true;
      current.requests.abort();
      player.src = player.dataset.src!;
      play();
      if (current.objectUrl) {
        URL.revokeObjectURL(current.objectUrl);
        current.objectUrl = null;
      }
    }

    listen(player, 'error', useBackup);

    const playlistUrl = new URL(player.dataset.stream!, document.baseURI);

    if (player.canPlayType(STREAM_TYPE)) {
      player.src = playlistUrl.href;
      play();
      return;
    }

    if (!window.MediaSource || !MediaSource.isTypeSupported(PIECE_TYPE)) {
      useBackup();
      return;
    }

    const mediaSource = new MediaSource();
    current.objectUrl = URL.createObjectURL(mediaSource);
    player.src = current.objectUrl;

    const load = async (url: URL) => {
      const response = await fetch(url, { signal: current.requests.signal });
      if (!response.ok) throw new Error('Film piece unavailable');
      return response;
    };

    async function feedPieces() {
      if (streamEnded()) return;
      try {
        const { header, pieces, length } = parsePlaylist(await (await load(playlistUrl)).text(), playlistUrl);
        if (streamEnded()) return;

        const buffer = mediaSource.addSourceBuffer(PIECE_TYPE);
        const headerBytes = await (await load(header)).arrayBuffer();
        if (streamEnded()) return;
        await whenDone(buffer, () => buffer.appendBuffer(headerBytes));
        mediaSource.duration = length;

        let busy = false;
        let runAgain = false;

        // Loads the pieces around the viewer's position and drops the ones long since watched.
        async function fill() {
          if (streamEnded() || mediaSource.readyState === 'closed') return;
          if (busy) {
            runAgain = true;
            return;
          }
          busy = true;
          try {
            do {
              runAgain = false;
              const position = Math.max(0, Math.min(player.currentTime, length - 0.1));
              const first = Math.max(0, pieces.findIndex((piece) => position < piece.start + piece.duration));

              for (const piece of pieces.slice(first)) {
                if (streamEnded() || piece.start >= position + LOAD_AHEAD) break;
                if (isBuffered(buffer, piece.start + piece.duration / 2)) continue;
                const bytes = await (await load(piece.url)).arrayBuffer();
                if (streamEnded()) break;
                await whenDone(buffer, () => buffer.appendBuffer(bytes));
              }
              if (streamEnded()) break;

              const watched = player.currentTime - KEEP_BEHIND;
              if (
                watched > 0 &&
                buffer.buffered.length &&
                buffer.buffered.start(0) < watched - 15 &&
                mediaSource.readyState === 'open'
              ) {
                await whenDone(buffer, () => buffer.remove(0, watched));
              }
              if (mediaSource.readyState === 'open' && isBuffered(buffer, length - 0.25)) mediaSource.endOfStream();
            } while (runAgain && !streamEnded());
          } catch {
            if (!streamEnded()) useBackup();
          } finally {
            busy = false;
          }
        }

        for (const event of ['timeupdate', 'seeking', 'waiting', 'play']) listen(player, event, fill);
        fill();
      } catch {
        if (!streamEnded()) useBackup();
      }
    }

    listen(mediaSource, 'sourceopen', feedPieces, { once: true });
    play();
  }

  return { start, stop };
}

function parsePlaylist(text: string, playlistUrl: URL) {
  const pieces: Piece[] = [];
  let header: string | undefined;
  let length = 0;
  let duration = 0;

  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (line.startsWith('#EXT-X-MAP:')) {
      header = line.match(/URI="([^"]+)"/)?.[1];
    } else if (line.startsWith('#EXTINF:')) {
      duration = Number(line.slice('#EXTINF:'.length).split(',')[0]);
    } else if (line && !line.startsWith('#') && duration > 0) {
      pieces.push({ url: new URL(line, playlistUrl), start: length, duration });
      length += duration;
      duration = 0;
    }
  }

  if (!header || !pieces.length) throw new Error('The playlist is incomplete');
  return { header: new URL(header, playlistUrl), pieces, length };
}

// Runs one change on the buffer and waits for it. A buffer accepts only one change at a time.
function whenDone(buffer: SourceBuffer, change: () => void) {
  return new Promise<void>((resolve, reject) => {
    const settle = (finish: () => void) => () => {
      buffer.removeEventListener('updateend', done);
      buffer.removeEventListener('error', fail);
      buffer.removeEventListener('abort', fail);
      finish();
    };
    const done = settle(resolve);
    const fail = settle(() => reject(new Error('Video buffer error')));
    buffer.addEventListener('updateend', done);
    buffer.addEventListener('error', fail);
    buffer.addEventListener('abort', fail);
    try {
      change();
    } catch {
      fail();
    }
  });
}

function isBuffered(buffer: SourceBuffer, time: number) {
  for (let i = 0; i < buffer.buffered.length; i++) {
    if (buffer.buffered.start(i) <= time && time <= buffer.buffered.end(i)) return true;
  }
  return false;
}

// Utility functions to fetch book and album cover URLs with simple in-memory caching.
// Open Library (public domain cover endpoints) used for book covers.
// Spotify requires client credentials; if not provided we skip and return null.

// Use process.env to avoid needing ambient ImportMeta typing; Astro exposes env at build.
const spotifyClientId = (typeof process !== 'undefined' && process.env.SPOTIFY_CLIENT_ID) || undefined;
const spotifyClientSecret = (typeof process !== 'undefined' && process.env.SPOTIFY_CLIENT_SECRET) || undefined;

const bookCache = new Map<string, string | null>();
const albumCache = new Map<string, string | null>();
let spotifyToken: { access_token: string; expires_at: number } | null = null;

function key(parts: string[]) {
  return parts.map(p => p.toLowerCase().trim()).join('::');
}

export async function fetchOpenLibraryCover(title: string, author?: string, explicitId?: string | number): Promise<string | null> {
  // If user supplies explicit cover id or URL, prefer that.
  if (explicitId) {
    if (typeof explicitId === 'string' && /^https?:\/\//.test(explicitId)) return explicitId;
    const idNum = typeof explicitId === 'number' ? explicitId : parseInt(String(explicitId), 10);
    if (!Number.isNaN(idNum)) return `https://covers.openlibrary.org/b/id/${idNum}-M.jpg`;
  }
  const k = key(['ol', title, author || '']);
  if (bookCache.has(k)) return bookCache.get(k)!;
  let cover: string | null = null;
  try {
    const qs = new URLSearchParams({ title, author: author || '', limit: '1' });
    const res = await fetch(`https://openlibrary.org/search.json?${qs.toString()}`);
    if (res.ok) {
      const data = await res.json();
      if (data.docs && data.docs.length && data.docs[0].cover_i) {
        cover = `https://covers.openlibrary.org/b/id/${data.docs[0].cover_i}-M.jpg`;
      }
    }
  } catch {}
  bookCache.set(k, cover);
  return cover;
}

async function getSpotifyAccessToken(): Promise<string | null> {
  if (!spotifyClientId || !spotifyClientSecret) return null;
  const now = Date.now();
  if (spotifyToken && spotifyToken.expires_at > now + 10_000) return spotifyToken.access_token;
  try {
    const res = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'Authorization': 'Basic ' + btoa(`${spotifyClientId}:${spotifyClientSecret}`) },
      body: new URLSearchParams({ grant_type: 'client_credentials' })
    });
    if (!res.ok) return null;
    const data = await res.json();
    spotifyToken = { access_token: data.access_token, expires_at: now + data.expires_in * 1000 };
    return spotifyToken.access_token;
  } catch {
    return null;
  }
}

export async function fetchSpotifyAlbumCover(album: string, artist?: string): Promise<string | null> {
  const k = key(['sp', album, artist || '']);
  if (albumCache.has(k)) return albumCache.get(k)!;
  let cover: string | null = null;
  try {
    const token = await getSpotifyAccessToken();
    if (!token) return null;
    const q = [album, artist].filter(Boolean).join(' ');
    const res = await fetch(`https://api.spotify.com/v1/search?type=album&limit=1&q=${encodeURIComponent(q)}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (res.ok) {
      const data = await res.json();
      if (data.albums && data.albums.items && data.albums.items.length) {
        cover = data.albums.items[0].images?.[0]?.url || null;
      }
    }
  } catch {}
  albumCache.set(k, cover);
  return cover;
}

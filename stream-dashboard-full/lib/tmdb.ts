const BASE = 'https://api.themoviedb.org/3';
const API_KEY = process.env.TMDB_API_KEY;

if (!API_KEY) {
  throw new Error('TMDB_API_KEY not set');
}

export async function fetchPopular() {
  const res = await fetch(`${BASE}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`, { cache: 'force-cache' });
  return res.json();
}

export async function fetchNowPlaying() {
  const res = await fetch(`${BASE}/movie/now_playing?api_key=${API_KEY}&language=en-US&page=1`, { cache: 'force-cache' });
  return res.json();
}

export async function fetchMovieById(id: string) {
  const res = await fetch(`${BASE}/movie/${id}?api_key=${API_KEY}&language=en-US`, { cache: 'no-store' });
  return res.json();
}

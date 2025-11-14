



// ...existing code...
const BASE = "https://api.themoviedb.org/3";
const KEY = process.env.TMDB_API_KEY;

if (!KEY) {
  // Fail fast so server render surfaces a clear error
  throw new Error(
    "TMDB_API_KEY is not set. Add TMDB_API_KEY=your_key to .env.local and restart the dev server."
  );
}

type Genre = { id: number; name: string };

export type Movie = {
  id: number;
  title: string;
  overview?: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
  release_date?: string;
  vote_average?: number;
};

export type MoviesResponse = {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
};

export type MovieDetail = Movie & {
  runtime?: number | null;
  genres?: Genre[];
  homepage?: string | null;
  status?: string | null;
};

async function safeFetch<T>(url: string): Promise<T> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000); // 10s
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      throw new Error(`Failed to fetch ${url}: ${res.status} ${res.statusText} ${text}`);
    }
    return (await res.json()) as T;
  } catch (err: any) {
    if (err?.name === "AbortError") {
      throw new Error(`Request timed out when fetching ${url}`);
    }
    throw new Error(`Network error fetching ${url}: ${err?.message ?? String(err)}`);
  } finally {
    clearTimeout(timeout);
  }
}

export async function fetchPopular(): Promise<MoviesResponse> {
  return safeFetch<MoviesResponse>(`${BASE}/movie/popular?api_key=${KEY}&language=en-US&page=1`);
}

export async function fetchTopRated(): Promise<MoviesResponse> {
  return safeFetch<MoviesResponse>(`${BASE}/movie/top_rated?api_key=${KEY}&language=en-US&page=1`);
}

export async function fetchNowPlaying(): Promise<MoviesResponse> {
  return safeFetch<MoviesResponse>(`${BASE}/movie/now_playing?api_key=${KEY}&language=en-US&page=1`);
}

export async function fetchMovieById(id: string): Promise<MovieDetail> {
  return safeFetch<MovieDetail>(`${BASE}/movie/${id}?api_key=${KEY}&language=en-US`);
}
// ...existing code...
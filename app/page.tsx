import { fetchPopular, fetchTopRated, fetchNowPlaying } from "../lib/tmdb";
import HeroBanner from "./components/HeroBanner";
import MovieRow from "./components/MovieRow";

export default async function HomePage() {
  const [popularRes, topRes, nowRes] = await Promise.all([
    fetchPopular(),
    fetchTopRated(),
    fetchNowPlaying(),
  ]);

  const popular = popularRes.results;
  const top = topRes.results;
  const now = nowRes.results;

  return (
    <div className="max-w-7xl mx-auto px-4">
      {popular && popular.length > 0 && <HeroBanner movie={popular[0]} />}

      <section className="mt-8 space-y-6">
        <MovieRow movies={popular} categoryTitle="Popular" />
        <MovieRow movies={top} categoryTitle="Top Rated" />
        <MovieRow movies={now} categoryTitle="Now Playing" />
      </section>
    </div>
  );
}

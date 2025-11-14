import { fetchPopular, fetchNowPlaying } from '../lib/tmdb';
import HeroBanner from '../components/HeroBanner';
import MovieRow from '../components/MovieRow';

export default async function HomePage() {
  const [popularRes, nowPlayingRes] = await Promise.all([
    fetchPopular(),
    fetchNowPlaying(),
  ]);

  const popular = popularRes.results || [];
  const nowPlaying = nowPlayingRes.results || [];
  const hero = popular.length ? popular[0] : null;

  return (
    <div className="pt-20">
      {hero && <HeroBanner movie={hero} />}
      <section className="max-w-7xl mx-auto space-y-8 mt-8 px-4">
        <MovieRow movies={popular.slice(0, 10)} categoryTitle="Popular" />
        <MovieRow movies={nowPlaying.slice(0, 10)} categoryTitle="Now Playing" />
        <MovieRow movies={popular.slice(10, 20)} categoryTitle="Trending" />
      </section>
    </div>
  );
}

import Image from 'next/image';
import Link from 'next/link';
import { TMDBMovie } from '../types/movie';

export default function HeroBanner({ movie }: { movie: TMDBMovie }) {
  const title = movie.title || movie.name;
  const backdrop = movie.backdrop_path || movie.poster_path;
  const imageUrl = backdrop ? `https://image.tmdb.org/t/p/original${backdrop}` : null;

  return (
    <section className="relative h-[60vh] w-full">
      {imageUrl && (
        <Image
          src={imageUrl}
          alt={title}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 80vw"
          style={{ objectFit: 'cover' }}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold">{title}</h1>
          <p className="mt-2 line-clamp-3 max-w-lg">{movie.overview}</p>
          <div className="mt-4 flex gap-4">
            <Link href={`/movie/${movie.id}`} className="bg-white/10 px-4 py-2 rounded">View</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

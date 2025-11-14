'use client';
import Image from 'next/image';
import Link from 'next/link';
import { TMDBMovie } from '../types/movie';

export default function MovieRow({ movies, categoryTitle }: { movies: TMDBMovie[], categoryTitle: string }) {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-3">{categoryTitle}</h2>
      <div className="relative">
        <div className="flex gap-3 overflow-x-auto pb-2">
          {movies.map((m) => {
            const poster = m.poster_path ? `https://image.tmdb.org/t/p/w300${m.poster_path}` : '/placeholder.png';
            return (
              <Link key={m.id} href={`/movie/${m.id}`} className="min-w-[160px]">
                <div className="relative h-40 w-40 rounded-lg overflow-hidden">
                  <Image src={poster} alt={m.title || m.name} fill style={{ objectFit: 'cover' }} />
                </div>
                <p className="mt-2 text-sm line-clamp-2">{m.title || m.name}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

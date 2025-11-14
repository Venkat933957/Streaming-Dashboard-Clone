import { fetchMovieById } from '../../../lib/tmdb';
import Image from 'next/image';

export default async function MovieDetail({ params }: { params: { id: string } }) {
  const { id } = params;
  const movie = await fetchMovieById(id);
  const image = movie.backdrop_path || movie.poster_path;
  const imageUrl = image ? `https://image.tmdb.org/t/p/original${image}` : null;

  return (
    <div className="pt-24 max-w-5xl mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="relative h-96 md:h-auto md:col-span-1 rounded overflow-hidden">
          {imageUrl && <Image src={imageUrl} alt={movie.title} fill sizes="(max-width: 768px) 100vw, 33vw" style={{ objectFit: 'cover' }} />}
        </div>
        <div className="md:col-span-2">
          <h1 className="text-3xl font-bold">{movie.title}</h1>
          <p className="mt-4">{movie.overview}</p>
          <div className="mt-6">
            <p><strong>Release:</strong> {movie.release_date}</p>
            <p><strong>Rating:</strong> {movie.vote_average}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

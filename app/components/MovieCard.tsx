'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { Movie } from '../../types/movie';

type Props = {
  movie: Movie;
  // optional: let parent control card width if needed
  className?: string;
};

export default function MovieCard({ movie, className = '' }: Props) {
  const posterPath = movie.poster_path ?? movie.backdrop_path ?? null;
  const posterUrl = posterPath ? `https://image.tmdb.org/t/p/w500${posterPath}` : null;
  const rating = typeof (movie as any).vote_average === 'number' ? (movie as any).vote_average : null;

  return (
    <Link
      href={`/movie/${movie.id}`}
      className={`relative block rounded-lg overflow-hidden shadow-lg transform hover:-translate-y-1 transition-transform duration-200 ${className}`}
      aria-label={`Open details for ${movie.title}`}
    >
      {/* Poster or fallback */}
      {posterUrl ? (
        <div className="w-full aspect-[2/3] relative bg-gray-800">
          <Image
            src={posterUrl}
            alt={movie.title ?? 'Movie poster'}
            fill
            style={{ objectFit: 'cover' }}
            priority={false}
            sizes="(max-width: 768px) 150px, 200px"
          />
        </div>
      ) : (
        <div className="w-full aspect-[2/3] flex items-center justify-center bg-gradient-to-br from-gray-700 to-gray-900 text-center p-4">
          <div>
            <p className="text-sm font-semibold text-white">{movie.title}</p>
            <p className="mt-2 text-xs text-gray-300">{movie.release_date ?? 'No date'}</p>
          </div>
        </div>
      )}

      {/* Info overlay */}
      <div className="p-3 bg-black/50">
        <h3 className="text-sm font-semibold text-white line-clamp-2">{movie.title}</h3>
        <div className="mt-1 flex items-center justify-between text-xs text-gray-300">
          <span>{movie.release_date ?? '—'}</span>
          {rating !== null ? (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/60">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.947a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.947c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.176 0l-3.37 2.448c-.784.57-1.839-.197-1.54-1.118l1.287-3.947a1 1 0 00-.364-1.118L2.063 9.374c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.947z" />
              </svg>
              <span>{rating.toFixed(1)}</span>
            </span>
          ) : (
            <span className="text-gray-500">—</span>
          )}
        </div>
      </div>
    </Link>
  );
}

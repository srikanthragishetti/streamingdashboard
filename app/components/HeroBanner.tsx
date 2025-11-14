import Image from "next/image";
import { Movie } from "../../types/movie";

export default function HeroBanner({ movie }: { movie: Movie }) {
  if (!movie) return null;
  return (
    <section className="relative h-[420px] w-full rounded overflow-hidden">
      <Image
        src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
        alt={movie.title}
        fill
        priority
        style={{ objectFit: "cover" }}
      />
      <div className="absolute bottom-6 left-6 max-w-lg">
        <h1 className="text-3xl font-bold">{movie.title}</h1>
        <p className="mt-2 text-sm line-clamp-3">{movie.overview}</p>
      </div>
    </section>
  );
}

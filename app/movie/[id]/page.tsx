import { fetchMovieById } from "../../../lib/tmdb";
import Image from "next/image";

export default async function MoviePage({
  params,
}: {
  params: { id: string };
}) {
  const movie = await fetchMovieById(params.id);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <div className="w-full aspect-[2/3] relative rounded overflow-hidden">
            <Image
              src={`https://image.tmdb.org/t/p/original${movie.poster_path}`}
              alt={movie.title}
              fill
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>
        <div className="md:col-span-2">
          <h1 className="text-3xl font-bold">{movie.title}</h1>
          <p className="mt-4 text-sm">{movie.overview}</p>
          <div className="mt-6 text-sm space-y-1">
            <div>
              <strong>Release:</strong> {movie.release_date}
            </div>
            <div>
              <strong>Runtime:</strong>{" "}
              {movie.runtime ? `${movie.runtime} min` : "—"}
            </div>
            <div>
              <strong>Genres:</strong>{" "}
              {movie.genres?.map((g) => g.name).join(", ")}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";
import Link from "next/link";
import Image from "next/image";
import { Movie } from "../../types/movie";

export default function MovieRow({
  movies,
  categoryTitle,
}: {
  movies: Movie[];
  categoryTitle: string;
}) {
  return (
    <section>
      <h3 className=" text-lg font-semibold mb-2">{categoryTitle}</h3>
      <div className="flex gap-3 overflow-x-auto scrollbar-hide py-2 mb-6">
        {movies.map((m) => (
          <Link
            key={m.id}
            href={`/movie/${m.id}`}
            className="min-w-[140px] block"
          >
            <div className=" rounded-lg overflow-hidden  ">
              <Image
                src={`https://image.tmdb.org/t/p/w342${m.poster_path}`}
                alt={m.title}
                width={280}
                height={300}
                style={{ objectFit: "cover" }}
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}


// 'use client';

// import type { Movie } from '../../types/movie';
// import MovieCard from './MovieCard';

// type Props = {
//   movies: Movie[];
//   categoryTitle: string;
// };

// export default function MovieRow({ movies, categoryTitle }: Props) {
//   return (
//     <div className="space-y-3">
//       <h2 className="text-xl font-bold text-white px-4">{categoryTitle}</h2>
//       <div className="overflow-x-auto scrollbar-hide">
//         <div className="flex gap-4 px-4 pb-4 min-w-min">
//           {movies.map((movie) => (
//             <div key={movie.id} className="flex-shrink-0 w-40">
//               <MovieCard movie={movie} />
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }
export interface Movie {
id: number;
title: string;
poster_path?: string | null;
backdrop_path?: string | null;
overview?: string | null;
release_date?: string | null;
}


export interface MovieResponse {
page: number;
results: Movie[];
total_pages: number;
total_results: number;
}
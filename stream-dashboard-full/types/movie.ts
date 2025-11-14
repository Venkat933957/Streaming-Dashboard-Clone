export interface TMDBMovie {
  id: number;
  title?: string;
  name?: string;
  overview: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
  vote_average?: number;
  release_date?: string;
}

export interface TMDBListResponse {
  page: number;
  results: TMDBMovie[];
  total_results: number;
  total_pages: number;
}

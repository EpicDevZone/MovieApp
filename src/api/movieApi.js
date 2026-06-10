import axiosInstances from "./axiosInstances";

export const getPopularMovies = () => axiosInstances.get("/movie/popular");
export const searchMovies = (query) =>
  axiosInstances.get("/search/movie", {
    params: { query },
  });
export const discoverMovies = (filters) =>
  axiosInstances.get("/discover/movie", {
    params: {
      page: filters.page || 1,
      with_genres: filters.genre || undefined,
      primary_release_year: filters.year || undefined,
      "vote_average.gte": filters.rating || undefined,
      sort_by: filters.sortBy || "popularity.desc",
    },
  });

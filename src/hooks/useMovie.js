import { useEffect, useState } from "react";
import { discoverMovies, searchMovies } from "../api/movieApi";

const useMovie = (searchQuery, genre, year, rating, sortBy, page) => {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMovies([]);
  }, [searchQuery, genre, year, rating, sortBy]);
  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = searchQuery.trim()
          ? await searchMovies(searchQuery)
          : await discoverMovies({ genre, year, rating, sortBy, page });

        const newMovies = response.data.results;
        const totalPages = response.data.total_pages;

        //Append new movies to existing list
        setMovies((prev) => [...prev, ...newMovies]);

        //check if more pages exists
        setHasMore(page < totalPages);
      } catch {
        setError("Something went wrong . Please try again.");
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchMovies, 500);
    return () => clearTimeout(timer);
  }, [searchQuery, genre, year, rating, sortBy, page]);

  return { movies, error, loading , hasMore };
};
export default useMovie;

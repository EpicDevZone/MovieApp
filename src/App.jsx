/* eslint-disable no-unused-vars */
import React from "react";
import { useEffect, useState } from "react";
import SearchMovie from "./Component/SearchMovie";
import useMovie from "./hooks/useMovie";

// eslint-disable-next-line react-refresh/only-export-components
export const GENRE_MAP = {
  Action: 28,
  Comedy: 35,
  Drama: 18,
  Horror: 27,
  "Sci-Fi": 878,
  Romance: 10749,
  Thriller: 53,
  Adventure: 12,
};

// eslint-disable-next-line react-refresh/only-export-components
export const SORT_MAP = {
  "Most Popular": "popularity.desc",
  "Top Rated": "vote_average.desc",
  "Newest First": "release_date.desc",
  "Highest Growing": "vote_count.desc",
};

// eslint-disable-next-line react-refresh/only-export-components
export const RATING_MAP = {
  Any: null,
  "9+⭐": 9,
  "8+⭐": 8,
  "7+⭐": 7,
  "6+⭐": 6,
};
const App = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const [genre, setGenre] = useState(null);
  const [year, setYear] = useState(null);
  const [rating, setRating] = useState(null);
  const [sortBy, setSortBy] = useState("popularity.desc");
  const [page, setPage] = useState(1);

  const { movies, error, loading, hasMore } = useMovie(
    searchQuery,
    genre,
    year,
    rating,
    sortBy,
    page,
  );
  const handleLoadMore = () => {
    setPage((prev) => prev + 1);
  };

  const handleFilterChange = (key, value) => {
    setPage(1); // reset page on every filter change
    if (key === "genre") setGenre(value);
    if (key === "year") setYear(value);
    if (key === "rating") setRating(value);
    if (key === "sortBy") setSortBy(value);
  };

  return (
    <>
      <SearchMovie
        movies={movies}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        error={error}
        loading={loading}
        activeGenre={genre}
        onFilterChange={handleFilterChange}
        onLoadMore={handleLoadMore}  
        hasMore={hasMore}
      />
    </>
  );
};

export default App;

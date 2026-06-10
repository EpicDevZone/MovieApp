import "react";
import MovieItem from "./MovieItem";
import Dropdown from "./DropDown";
import Scrollbar from "./Scrollbar";
import { RATING_MAP, SORT_MAP } from "../App";

const SearchMovie = ({
  movies,
  searchQuery,
  setSearchQuery,
  error,
  loading,
  activeGenre,
  onFilterChange,
  onLoadMore,
  hasMore,
}) => {
  return (
    <div>
      <div className=" flex px-3 justify-center gap-5 my-5  ">
        <input
          className=" border w-full  px-6 rounded-2xl text-2xl font-semibold text-gray-500   focus:outline-none focus:border-blue-500 focus:ring-4 focus:duration-400 focus:ring-blue-300"
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder=" 🔍 Search movies, e.g. Inception , Batman.... "
        />
        <Dropdown
          label={"Sorted By"}
          options={[
            "Most Popular",
            "Top Rated",
            "Highest Growing",
            "Newest First",
          ]}
          onSelect={(value) => {
            onFilterChange("sortBy", SORT_MAP[value]);
          }}
          defaultValue={"Most Popular"}
        />
        <Dropdown
          label={"Year"}
          options={[
            "All Years",
            "2026",
            "2025",
            "2024",
            "2023",
            "2022",
            "2021",
          ]}
          onSelect={(value) => {
            onFilterChange("year", value === "All Years" ? null : value);
          }}
          defaultValue={"All Years"}
        />
        <Dropdown
          label={"Min Rating"}
          options={["Any", "9+⭐", "8+⭐", "7+⭐", "6+⭐"]}
          onSelect={(value) => {
            onFilterChange("rating", RATING_MAP[value]);
          }}
          defaultValue={"Any"}
        />
      </div>

      <div>
        <Scrollbar activeGenre={activeGenre} onFilterChange={onFilterChange} />
      </div>

      {loading ? (
        <span className="loading loading-spinner loading-lg absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></span>
      ) : error ? (
        <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl font-semibold">
          {error}
        </p>
      ) : movies.length === 0 ? (
        <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl font-semibold ">
          No Movies Found.
        </p>
      ) : (
        <div className=" grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 bg-black">
          {movies.map((movie) => (
            <MovieItem key={movie.id} movie={movie} />
          ))}
        </div>
      )}

      {/* Watch more Button  */}
      {hasMore && !loading && (
        <div className="flex justify-center my-8">
          <button
            onClick={onLoadMore}
            className="px-10 py-3 bg-gray-700 text-white text-xl font-bold rounded-2xl hover:bg-blue-600 hover:duration-300"
          >
            Watch More...
          </button>
        </div>
      )}
      {/* Loading spinner for load more */}
      {loading && movies.length > 0 && (
        <div className="flex justify-center my-8">
          <span className="loading loading-spinner loading-lg"></span>
        </div>
      )}
    </div>
  );
};

export default SearchMovie;

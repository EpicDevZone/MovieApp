import "react";
import { useState } from "react";
import { FaStar, FaHeart } from "react-icons/fa";

const MovieItem = ({ movie }) => {
  const [like, setlike] = useState(false);
  const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";
  return (
    <>
      <div
        key={movie.id}
        className="group select-none relative bg-gray-300  border  shadow-md rounded-2xl overflow-hidde shadow-black/40 p-3 cursor-pointer  "
      >
        <div className=" flex flex-col justify-center align-center ">
          <img
            className=" group-hover:scale-105  cursor-pointer object-fit px-2 py-2  rounded-3xl h-72 w-full transform  transition duration-300  "
            src={`${IMAGE_BASE_URL}${movie.poster_path}`}
            alt="Image is not loading"
            loading="lazy"
          />
        </div>
        <div className=" px-3 flex flex-col items-center justify-center text-center ">
          <h1 className=" text-lg  text-gray-700 font-semibold my-3">
            {movie.title}
          </h1>
        </div>
        <div className=" flex justify-around gap-2 text-center">
          <h2 className=" flex items-center gap-1 font-semibold text-md text-gray-600   ">
            <span className="text-lg font-semibold   text-yellow-500 ">
              <FaStar />{" "}
            </span>
            {movie.vote_average.toFixed(1)}
          </h2>

          <h3 className=" text-md font-bold  text-gray-700  ">
            {movie.release_date.split("-")[0]}
          </h3>
        </div>
        <div
          onClick={() => {
            setlike(!like);
          }}
          className=" transition-normal duration-200 group-hover:scale-135 cursor-pointer absolute top-4 right-4 flex  justify-center items-center h-12 w-12 text-xl px-3 py-3 bg-gray-500 rounded-full hover:bg-gray-600"
        >
          <FaHeart
            className={`cursor-pointer  duration-400 active:scale-210  ${
              like ? "text-red-500" : "text-gray-200"
            }`}
          />
        </div>
      </div>
    </>
  );
};

export default MovieItem;

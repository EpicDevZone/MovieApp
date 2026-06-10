import { useRef } from "react";
import { GENRE_MAP } from "../App";

const design =
  "border px-7 py-4 rounded-3xl text-white  text-xl font-bold bg-gray-800 hover:bg-black hover:duration-300 active:bg-gray-400 text-center  ";
const ScrollButtons = ({ activeGenre, onFilterChange }) => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    const container = scrollRef.current;
    if (!container) return;

    const scrollAmount = 200;

    container.scrollTo({
      left:
        direction === "left"
          ? container.scrollLeft - scrollAmount
          : container.scrollLeft + scrollAmount,
      behavior: "smooth",
    });
  };

  const handleGenreClick = (genre) => {
    //clicking same genre again -> disselect ot
    const newValue =
      GENRE_MAP[activeGenre] === GENRE_MAP[genre] ? null : GENRE_MAP[genre];
    onFilterChange("genre", newValue);
  };

  return (
    <div className="relative w-full">
      {/* LEFT BUTTON */}
      <button
        onClick={() => scroll("left")}
        className={`${design}   absolute left-0 top-1/2 -translate-y-1/2 z-10  px-2 py-2   `}
      >
        {"<"}
      </button>

      {/* SCROLL AREA */}
      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto scroll-smooth px-10 no-scrollbar lg:justify-around  mb-5 "
      >
        {Object.keys(GENRE_MAP).map((item, i) => (
          <button
            key={i}
            onClick={()=>handleGenreClick(item)}
            className={` ${design} ${GENRE_MAP[item] === activeGenre ? "bg-blue-600 border-blue-400 text-yellow-300" : ""}   `}
          >
            {item}
          </button>
        ))}
      </div>

      {/* RIGHT BUTTON */}
      <button
        onClick={() => scroll("right")}
        className={` ${design} absolute right-0 top-1/2 -translate-y-1/2 z-1 `}
      >
        {">"}
      </button>
    </div>
  );
};

export default ScrollButtons;

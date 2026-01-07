import React from "react";

const Search = () => {
  return (
    <div className="bg-[#1a1a1a] flex items-center justify-center">
      <div className="w-[80%] pt-[150px] pb-[200px] flex flex-col items-center gap-10 text-white">
        
        {/* Input + Button */}
        <div className="w-full flex items-center gap-5">
          <input
            type="text"
            placeholder="Search movies, actors..."
            className="
              w-full
              px-5 py-[18px]
              bg-[#1a1a1a]
              border-2 border-[#333]
              rounded-lg
              text-white text-lg
              outline-none
              focus:border-red-600
            "
          />
          <button
            className="
              px-[30px] py-[18px]
              bg-red-600 text-white
              rounded-lg text-lg
              transition
              hover:bg-white hover:text-red-600
            "
          >
            Search
          </button>
        </div>

        {/* Filter buttons */}
        <div className="flex gap-5 flex-wrap">
          {["Movies", "TV Series", "Actors", "All"].map((item) => (
            <button
              key={item}
              className="
                px-6 py-3
                bg-red-600 text-white
                border-2 border-[#444]
                rounded-lg text-base
                transition
                hover:bg-white hover:text-red-600
              "
            >
              {item}
            </button>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Search;
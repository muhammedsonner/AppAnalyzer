import React from "react";
import { Search } from "lucide-react";

const SearchBar = ({ value, onChange }) => {
  return (
    <>
      <div className="relative w-full border-2 overflow-hidden border-gray-400 rounded-xl">
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          size={20}
        />
        <input
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-label="Uygulama ara"
          className="bg-white w-full outline-none py-4 pl-12 pr-4"
          placeholder="Uygulama ara..."
        ></input>
      </div>
    </>
  );
};

export default SearchBar;

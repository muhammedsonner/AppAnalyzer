import React from "react";
import { Search } from "lucide-react";

const SearchBar = ({ value, onChange }) => {
  return (
    <>
      <div
        className="relative w-full bg-surface border-2 border-border 
                    hover:border-accent focus-within:border-accent 
                    focus-within:ring-2 focus-within:ring-accent/30 
                    overflow-hidden rounded-xl disabled:text-black disabled:bg-surface-secondary"
      >
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
          size={20}
        />
        <input
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-label="Uygulama ara..."
          className="bg-transparent text-foreground w-full outline-none py-4 pl-12 pr-4 placeholder:text-muted border-border "
          placeholder="Uygulama ara..."
        ></input>
      </div>
    </>
  );
};

export default SearchBar;

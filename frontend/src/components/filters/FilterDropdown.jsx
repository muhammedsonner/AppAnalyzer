import { useState, useEffect, useRef } from "react";
import { ChevronDown, Check } from "lucide-react";

const FilterDropdown = ({
  title,
  options,
  value,
  onChange,
  allowDeselect = true,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const dropdownRef = useRef(null);

  // Dropdown dışına tıklanınca kapat.
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleClickOutside);

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
    };
  }, []);

  // Seçili seçeneği bul.
  const selectedOption = options.find((option) => option.value === value);

  // Seçili seçeneğe tekrar basılırsa filtreyi sıfırla.
  const handleOptionClick = (optionValue) => {
    if (allowDeselect && value === optionValue) {
      onChange("");
    } else {
      onChange(optionValue);
    }

    setIsOpen(false);
  };

  return (
    <div
      ref={dropdownRef}
      className={`relative w-full sm:w-40 md:w-44 ${isOpen ? "z-50" : "z-0"}`}
    >
      {/* DROPDOWN BUTTON */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className="flex w-full min-w-0 items-center gap-2
                   rounded-lg border border-border
                   	bg-surface px-3 py-2.5 text-sm
                   text-left transition-colors
                   hover:border-accent cursor-pointer"
      >
        <span className="min-w-0 flex-1 truncate">
          {selectedOption ? selectedOption.label : title}
        </span>

        <ChevronDown
          size={16}
          className={`ml-auto shrink-0 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* DROPDOWN OPTIONS */}
      {isOpen && (
        <div
          role="listbox"
          aria-label={`${title} seçenekleri`}
          className="absolute left-0 top-full z-50 mt-2
                     max-h-64 w-full overflow-y-auto
                     rounded-lg border border-border bg-surface
                     p-1.5 shadow-lg"
        >
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              role="option"
              aria-selected={value === option.value}
              onClick={() => handleOptionClick(option.value)}
              className="flex w-full items-center justify-between
                         gap-2 rounded-md px-3 py-2.5
                         text-sm text-left whitespace-nowrap
                         text-foreground transition-colors
                         hover:bg-accent-subtle hover:text-accent-hover
                         cursor-pointer"
            >
              <span>{option.label}</span>

              {value === option.value && (
                <Check size={15} className="shrink-0" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default FilterDropdown;

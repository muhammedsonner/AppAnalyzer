const NumberRangeFilter = ({
  title,
  minValue,
  maxValue,
  onMinChange,
  onMaxChange,
  min,
  max,
  step = 1,
}) => {
  return (
    <fieldset className="w-full sm:w-56">
      <legend className="mb-1.5 text-sm font-medium text-gray-700">{title}</legend>
      <div className="grid grid-cols-2 gap-2">
        <input
          type="number"
          value={minValue}
          onChange={(event) => onMinChange(event.target.value)}
          min={min}
          max={max}
          step={step}
          inputMode="decimal"
          placeholder="En az"
          aria-label={`${title} en az`}
          className="min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-gray-400 focus:border-gray-500"
        />
        <input
          type="number"
          value={maxValue}
          onChange={(event) => onMaxChange(event.target.value)}
          min={min}
          max={max}
          step={step}
          inputMode="decimal"
          placeholder="En çok"
          aria-label={`${title} en çok`}
          className="min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-gray-400 focus:border-gray-500"
        />
      </div>
    </fieldset>
  );
};

export default NumberRangeFilter;

import React from "react";

function Filter({ filters, setFilters }) {
  const handleGenderChange = (gender) => {
    setFilters((prev) => ({ ...prev, gender }));
  };

  const handleTypeChange = (type) => {
    setFilters((prev) => ({ ...prev, type }));
  };

  const handleLocationChange = (location) => {
    setFilters((prev) => ({ ...prev, location }));
  };

  const handlePriceChange = (e) => {
    const val = Number(e.target.value);
    setFilters((prev) => ({ ...prev, maxPrice: val }));
  };

  const clearFilters = () => {
    setFilters({
      gender: "All",
      type: "All",
      location: "All",
      maxPrice: 500,
    });
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm sticky top-24">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
        <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2">
          <svg className="w-5 h-5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
          </svg>
          Filters
        </h3>
        <button
          onClick={clearFilters}
          className="text-xs font-semibold text-teal-600 hover:text-teal-700 cursor-pointer"
        >
          Reset All
        </button>
      </div>


      <div className="mb-6">
        <h4 className="text-sm font-semibold text-slate-700 mb-3">Resident Type</h4>
        <div className="flex flex-wrap gap-2">
          {["All", "Boys", "Girls", "Unisex"].map((g) => (
            <button
              key={g}
              onClick={() => handleGenderChange(g)}
              className={`px-4 py-2 rounded-xl text-xs font-medium border transition-all duration-300 cursor-pointer ${
                filters.gender === g
                  ? "bg-teal-600 border-teal-600 text-white shadow-sm"
                  : "bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-100"
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>


      <div className="mb-6">
        <h4 className="text-sm font-semibold text-slate-700 mb-3">Room Sharing</h4>
        <div className="flex flex-col space-y-2">
          {["All", "Single Room", "Double Sharing", "4-Bed Dorm", "6-Bed Dorm"].map((t) => (
            <label key={t} className="flex items-center space-x-3 text-sm text-slate-600 cursor-pointer group">
              <input
                type="radio"
                name="roomType"
                checked={filters.type === t}
                onChange={() => handleTypeChange(t)}
                className="w-4 h-4 text-teal-600 bg-gray-100 border-gray-300 focus:ring-teal-500 cursor-pointer"
              />
              <span className="group-hover:text-teal-600 transition-colors">{t}</span>
            </label>
          ))}
        </div>
      </div>


      <div className="mb-6">
        <h4 className="text-sm font-semibold text-slate-700 mb-3">Location</h4>
        <div className="flex flex-col space-y-2">
          {["All", "Near University", "Downtown Hub", "North Campus"].map((l) => (
            <label key={l} className="flex items-center space-x-3 text-sm text-slate-600 cursor-pointer group">
              <input
                type="radio"
                name="location"
                checked={filters.location === l}
                onChange={() => handleLocationChange(l)}
                className="w-4 h-4 text-teal-600 bg-gray-100 border-gray-300 focus:ring-teal-500 cursor-pointer"
              />
              <span className="group-hover:text-teal-600 transition-colors">{l}</span>
            </label>
          ))}
        </div>
      </div>


      <div className="mb-2">
        <div className="flex items-center justify-between text-sm font-semibold text-slate-700 mb-3">
          <span>Max Monthly Rent</span>
          <span className="text-teal-600">${filters.maxPrice}/mo</span>
        </div>
        <input
          type="range"
          min="100"
          max="500"
          step="10"
          value={filters.maxPrice}
          onChange={handlePriceChange}
          className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-teal-600"
        />
        <div className="flex justify-between text-[10px] text-slate-400 mt-2 font-medium">
          <span>$100</span>
          <span>$300</span>
          <span>$500</span>
        </div>
      </div>
    </div>
  );
}

export default Filter;
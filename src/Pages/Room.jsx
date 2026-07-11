import React, { useState } from "react";
import Searchbar from "../componants/Searchbar";
import Filter from "../componants/Filter";
import RoomCard from "../componants/RoomCard";
import { rooms } from "../data.js/room.js";

function Room() {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState({
    gender: "All",
    type: "All",
    location: "All",
    maxPrice: 500,
  });

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Apply filters
  const filteredRooms = rooms.filter((room) => {
    const matchesSearch =
      room.name.toLowerCase().includes(query.toLowerCase()) ||
      room.location.toLowerCase().includes(query.toLowerCase()) ||
      room.description.toLowerCase().includes(query.toLowerCase());

    const matchesGender = filters.gender === "All" || room.gender === filters.gender;
    const matchesType = filters.type === "All" || room.type === filters.type;
    const matchesLocation = filters.location === "All" || room.location === filters.location;
    const matchesPrice = room.price <= filters.maxPrice;

    return matchesSearch && matchesGender && matchesType && matchesLocation && matchesPrice;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Top Header */}
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Find Your Perfect Home
        </h1>
        <p className="text-slate-500 mt-2">
          Discover hostal rooms and co-living dormitories loaded with state-of-the-art features.
        </p>
      </div>

      {/* Searchbar wrapper */}
      <div className="mb-12">
        <Searchbar query={query} setQuery={setQuery} />
      </div>

      {/* Mobile Filter Toggle Button */}
      <div className="md:hidden flex justify-end mb-4">
        <button
          onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
          className="flex items-center space-x-2 px-4 py-2.5 bg-teal-600 text-white rounded-xl text-xs font-semibold shadow-md cursor-pointer"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          <span>{mobileFilterOpen ? "Hide Filters" : "Show Filters"}</span>
        </button>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Left Filters Panel (Desktop) */}
        <div className="hidden md:block col-span-1">
          <Filter filters={filters} setFilters={setFilters} />
        </div>

        {/* Mobile Filter Drawer */}
        {mobileFilterOpen && (
          <div className="md:hidden col-span-1 mb-6">
            <Filter filters={filters} setFilters={setFilters} />
          </div>
        )}

        {/* Right Rooms Grid */}
        <div className="md:col-span-3">
          <div className="flex justify-between items-center mb-6">
            <p className="text-sm font-semibold text-slate-500">
              Showing <span className="text-slate-800 font-bold">{filteredRooms.length}</span> rooms
            </p>
          </div>

          {filteredRooms.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRooms.map((room) => (
                <RoomCard key={room.id} room={room} />
              ))}
            </div>
          ) : (
            <div className="bg-white border border-slate-100 rounded-3xl p-12 text-center shadow-sm">
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-1">No Rooms Match Your Criteria</h3>
              <p className="text-slate-500 text-sm max-w-sm mx-auto mb-6">
                Try modifying your filters, increasing the price range, or searching for other keywords.
              </p>
              <button
                onClick={() => {
                  setQuery("");
                  setFilters({
                    gender: "All",
                    type: "All",
                    location: "All",
                    maxPrice: 500,
                  });
                }}
                className="px-5 py-2.5 bg-teal-50 hover:bg-teal-100 text-teal-600 rounded-xl text-sm font-semibold transition-colors cursor-pointer"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Room;
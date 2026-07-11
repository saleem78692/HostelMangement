import React from "react";
import { Link } from "react-router-dom";

function RoomCard({ room }) {
  const genderColors = {
    Boys: "bg-blue-50 text-blue-700 ring-blue-700/10",
    Girls: "bg-pink-50 text-pink-700 ring-pink-700/10",
    Unisex: "bg-purple-50 text-purple-700 ring-purple-700/10"
  };

  return (
    <div className="group bg-white rounded-3xl border border-slate-100 overflow-hidden hover:shadow-xl hover:shadow-slate-100 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
  
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <img
          src={room.images[0]}
          alt={room.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

 
        <span className={`absolute top-4 left-4 inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ring-1 ${genderColors[room.gender] || "bg-slate-50 text-slate-700"}`}>
          {room.gender} Only
        </span>

      
        {room.availability <= 2 ? (
          <span className="absolute top-4 right-4 inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 ring-1 ring-rose-700/10 animate-pulse">
            Only {room.availability} left!
          </span>
        ) : (
          <span className="absolute top-4 right-4 inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 ring-1 ring-emerald-700/10">
            {room.availability} beds free
          </span>
        )}


        <div className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-xl text-white font-bold text-sm">
          ${room.price}<span className="text-[10px] text-slate-300 font-normal">/mo</span>
        </div>
      </div>


      <div className="p-6 flex flex-col flex-grow">
 
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-teal-650 uppercase tracking-wider">
            {room.type}
          </span>
          <div className="flex items-center space-x-1">
            <svg className="w-4 h-4 text-amber-500 fill-amber-500" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-xs font-bold text-slate-700">{room.rating}</span>
            <span className="text-[10px] text-slate-400">({room.reviews})</span>
          </div>
        </div>

   
        <h3 className="font-bold text-slate-800 text-base mb-2 group-hover:text-teal-600 transition-colors line-clamp-1">
          {room.name}
        </h3>

   
        <p className="text-xs text-slate-500 mb-4 flex items-center gap-1">
          <svg className="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {room.location}
        </p>


        <div className="flex flex-wrap gap-1 mb-6 mt-auto">
          {room.features.slice(0, 3).map((f) => (
            <span key={f} className="text-[10px] px-2.5 py-1 bg-slate-50 text-slate-500 rounded-md font-medium">
              {f}
            </span>
          ))}
          {room.features.length > 3 && (
            <span className="text-[10px] px-2.5 py-1 bg-slate-50 text-slate-400 rounded-md font-medium">
              +{room.features.length - 3} more
            </span>
          )}
        </div>

 
        <div className="grid grid-cols-2 gap-2 mt-auto">
          <Link
            to={`/room/${room.id}`}
            className="w-full text-center py-2.5 rounded-xl border border-slate-200 text-slate-700 font-semibold text-xs hover:bg-slate-50 transition-colors duration-300"
          >
            Details
          </Link>
          <Link
            to={`/booking/${room.id}`}
            className="w-full text-center py-2.5 rounded-xl bg-teal-600 text-white font-semibold text-xs hover:bg-teal-700 shadow-md shadow-teal-100 hover:shadow-none transition-all duration-300"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
}

export default RoomCard;
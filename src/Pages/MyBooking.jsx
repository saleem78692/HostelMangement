import React from "react";
import { Link } from "react-router-dom";

function MyBooking({ bookings, onCancel }) {
  const handleCancelClick = (id) => {
    if (window.confirm("Are you sure you want to cancel this booking?")) {
      onCancel(id);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
        My Bookings & Dashboard
      </h1>
      <p className="text-slate-500 mb-10 text-sm">
        Track your reservation statuses, access billing receipts, or manage active bookings.
      </p>

      {bookings.length > 0 ? (
        <div className="space-y-6">
          {bookings.map((booking) => {
            const isCancelled = booking.status === "Cancelled";

            return (
              <div
                key={booking.id}
                className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm flex flex-col md:flex-row transition-all duration-300 hover:shadow-md"
              >
                {/* Image side */}
                <div className="md:w-1/3 aspect-[16/10] md:aspect-auto bg-slate-100 relative">
                  <img
                    src={booking.room.images[0]}
                    alt={booking.room.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold shadow-sm ${
                        isCancelled
                          ? "bg-rose-50 text-rose-700 border border-rose-100"
                          : "bg-emerald-50 text-emerald-700 border border-emerald-100"
                      }`}
                    >
                      {booking.status}
                    </span>
                  </div>
                </div>

                {/* Details side */}
                <div className="p-6 md:p-8 flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-bold text-slate-400">
                        REF ID: <span className="text-slate-700">{booking.id}</span>
                      </span>
                      <span className="text-xs text-slate-400">
                        Booked on: <span className="font-semibold">{booking.bookingDate}</span>
                      </span>
                    </div>

                    <h2 className="text-xl font-bold text-slate-800 mb-1">
                      {booking.room.name}
                    </h2>
                    <p className="text-xs text-slate-500 mb-6 flex items-center gap-1">
                      <svg className="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {booking.room.location} • {booking.room.type}
                    </p>

                    {/* Booking parameters */}
                    <div className="grid grid-cols-3 gap-4 py-4 border-y border-slate-50 text-xs sm:text-sm mb-6">
                      <div>
                        <span className="text-[10px] text-slate-400 block font-medium uppercase mb-0.5">Check-In</span>
                        <span className="font-bold text-slate-700">{booking.checkInDate}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block font-medium uppercase mb-0.5">Duration</span>
                        <span className="font-bold text-slate-700">{booking.duration} Months</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block font-medium uppercase mb-0.5">Amount Paid</span>
                        <span className="font-bold text-teal-600">${booking.totalPayable}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions footer */}
                  <div className="flex justify-between items-center mt-auto">
                    <Link
                      to={`/room/${booking.room.id}`}
                      className="text-xs font-bold text-teal-600 hover:text-teal-700"
                    >
                      View Room Details
                    </Link>
                    {!isCancelled && (
                      <button
                        onClick={() => handleCancelClick(booking.id)}
                        className="px-4 py-2 border border-slate-200 hover:border-red-200 text-slate-500 hover:text-red-500 rounded-xl text-xs font-semibold transition-colors duration-300 cursor-pointer"
                      >
                        Cancel Booking
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white border border-slate-100 rounded-3xl p-12 text-center shadow-sm">
          <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-slate-800 mb-1">No Active Bookings Found</h3>
          <p className="text-slate-500 text-sm max-w-sm mx-auto mb-6">
            You haven't reserved any rooms yet. Start browsing our hostels to book your bed!
          </p>
          <Link
            to="/rooms"
            className="inline-block px-5 py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-sm font-semibold transition-colors shadow-md"
          >
            Explore Rooms
          </Link>
        </div>
      )}
    </div>
  );
}

export default MyBooking;
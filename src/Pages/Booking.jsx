import React, { useEffect } from "react";
import { useLocation, useParams, Link } from "react-router-dom";
import { rooms } from "../data.js/room.js";

function Booking({ onAddBooking, user }) {
  const location = useLocation();
  const { id } = useParams();

  let booking = location.state?.booking;

  if (!booking) {
    const room = rooms.find((r) => r.id === Number(id)) || rooms[0];
    const depositAmount = Math.round(room.price * 1.5);
    booking = {
      id: "BK-" + Math.floor(1000 + Math.random() * 9000),
      room: room,
      checkInDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      duration: 3,
      totalPayable: (room.price * 3) + depositAmount,
      status: "Confirmed",
      bookingDate: new Date().toISOString().split("T")[0],
      tenantName: user?.name || "Mo Saleem",
      tenantEmail: user?.email || "mo.saleem@example.com",
    };
  }

  useEffect(() => {
    if (location.state?.booking && onAddBooking) {
    } else if (onAddBooking) {
      onAddBooking(booking);
    }
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-4 py-16 text-center">
      <div className="w-20 h-20 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mx-auto mb-8 shadow-sm">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-10 h-10 animate-bounce-slow">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
        </svg>
      </div>

      <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3.5 py-1.5 rounded-full">
        Booking Confirmed
      </span>

      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 mb-3">
        Thank You For Booking!
      </h1>
      <p className="text-slate-500 text-sm max-w-md mx-auto mb-10">
        Your booking has been registered successfully. A confirmation email with details was sent to{" "}
        <span className="font-semibold text-slate-800">{booking.tenantEmail}</span>.
      </p>

      <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 text-left shadow-sm mb-8 space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <span className="text-xs text-slate-400 font-medium">Booking ID</span>
            <p className="text-sm font-bold text-slate-800 tracking-wide">{booking.id}</p>
          </div>
          <div className="text-right">
            <span className="text-xs text-slate-400 font-medium">Date</span>
            <p className="text-sm font-bold text-slate-800">{booking.bookingDate}</p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <img
            src={booking.room.images[0]}
            alt={booking.room.name}
            className="w-16 h-16 rounded-xl object-cover bg-slate-150 shrink-0"
          />
          <div>
            <h3 className="font-bold text-slate-800 text-sm">{booking.room.name}</h3>
            <p className="text-xs text-slate-400">{booking.room.type} • {booking.room.location}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100 text-sm">
          <div>
            <span className="text-xs text-slate-400 font-medium block">Resident Name</span>
            <span className="font-semibold text-slate-700">{booking.tenantName}</span>
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium block">Check-In Date</span>
            <span className="font-semibold text-slate-700">{booking.checkInDate}</span>
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium block">Duration</span>
            <span className="font-semibold text-slate-700">{booking.duration} Months</span>
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium block">Total Payable</span>
            <span className="font-bold text-teal-600">${booking.totalPayable}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link
          to="/my-bookings"
          className="w-full sm:w-auto text-center px-6 py-3.5 bg-teal-600 text-white font-semibold rounded-2xl hover:bg-teal-700 shadow-md shadow-teal-100 hover:shadow-none transition-all duration-300 text-sm"
        >
          View in My Bookings
        </Link>
        <Link
          to="/"
          className="w-full sm:w-auto text-center px-6 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-2xl transition-colors text-sm"
        >
          Back to Homepage
        </Link>
      </div>
    </div>
  );
}

export default Booking;
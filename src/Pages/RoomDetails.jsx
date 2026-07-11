import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { rooms } from "../data.js/room.js";
import BookingForm from "../componants/BookingForm";

function RoomDetails({ onAddBooking, user }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const room = rooms.find((r) => r.id === Number(id));

  if (!room) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-800">Room Not Found</h2>
        <p className="text-slate-500 mt-2">The room you are looking for does not exist or has been removed.</p>
        <Link to="/rooms" className="mt-6 inline-block px-6 py-3 bg-teal-600 text-white rounded-xl font-semibold hover:bg-teal-700 transition-colors">
          Back to Rooms
        </Link>
      </div>
    );
  }

  const [activeImage, setActiveImage] = useState(room.images[0]);

  const handleBookingSubmit = (formData) => {
    // Generate a random booking reference
    const bookingId = "BK-" + Math.floor(1000 + Math.random() * 9000);
    const depositAmount = Math.round(room.price * 1.5);
    const totalAmount = room.price * formData.duration;

    const newBookingObj = {
      id: bookingId,
      room: {
        id: room.id,
        name: room.name,
        type: room.type,
        price: room.price,
        gender: room.gender,
        location: room.location,
        images: room.images,
      },
      checkInDate: formData.checkInDate,
      duration: formData.duration,
      totalPayable: totalAmount + depositAmount,
      status: "Confirmed",
      bookingDate: new Date().toISOString().split("T")[0],
      tenantName: formData.name,
      tenantEmail: formData.email,
    };

    onAddBooking(newBookingObj);
    // Redirect to checkout/confirmation page
    navigate(`/booking/${room.id}`, { state: { booking: newBookingObj } });
  };

  const policies = [
    { title: "Curfew Timing", desc: "For security, main gates close at 11:00 PM. Exceptions allowed with prior warden permission." },
    { title: "Visitor Policy", desc: "Day visitors allowed in the common lounge from 10:00 AM to 7:00 PM. No overnight visitors in rooms." },
    { title: "Security Deposit", desc: "Refundable security deposit is returned within 10 days of move-out after checking room condition." },
    { title: "Quiet Hours", desc: "Quiet hours observed from 10:00 PM to 7:00 AM to support studying and sleeping schedules." }
  ];

  const mockReviews = [
    { name: "Rahul S.", rating: 5, date: "May 2026", comment: "Clean rooms and fast internet. Highly recommend the single room options!" },
    { name: "Jessica M.", rating: 4, date: "April 2026", comment: "The community kitchen is a life saver. Friendly wardens and clean washrooms." }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="flex mb-8 text-sm font-medium text-slate-500 space-x-2">
        <Link to="/" className="hover:text-teal-600 transition-colors">Home</Link>
        <span>/</span>
        <Link to="/rooms" className="hover:text-teal-600 transition-colors">Rooms</Link>
        <span>/</span>
        <span className="text-slate-800 truncate">{room.name}</span>
      </nav>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Column: Details & Images */}
        <div className="lg:col-span-8 space-y-8">
          {/* Title and location */}
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ring-1 ${
                room.gender === "Boys" ? "bg-blue-50 text-blue-700 ring-blue-700/10" :
                room.gender === "Girls" ? "bg-pink-50 text-pink-700 ring-pink-700/10" :
                "bg-purple-50 text-purple-700 ring-purple-700/10"
              }`}>
                {room.gender} Only
              </span>
              <span className="text-xs font-bold text-teal-600 uppercase tracking-wider">{room.type}</span>
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 leading-tight mb-3">{room.name}</h1>
            <p className="text-sm text-slate-500 flex items-center gap-1.5">
              <svg className="w-4 h-4 text-slate-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {room.location}
            </p>
          </div>

          {/* Photo Gallery */}
          <div className="space-y-4">
            <div className="aspect-[16/9] w-full rounded-[2rem] overflow-hidden bg-slate-100 border border-slate-100 shadow-sm">
              <img src={activeImage} alt={room.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex gap-4">
              {room.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(img)}
                  className={`w-24 aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 border-2 transition-all duration-300 ${
                    activeImage === img ? "border-teal-600 scale-95" : "border-transparent hover:border-slate-350"
                  }`}
                >
                  <img src={img} alt={`${room.name} ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl font-bold text-slate-800 mb-4">About this room</h2>
            <p className="text-slate-600 text-sm leading-relaxed">{room.description}</p>
          </div>

          {/* Amenities Checklist */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl font-bold text-slate-800 mb-6">What this room offers</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {room.features.map((feature) => (
                <div key={feature} className="flex items-center space-x-3 text-slate-600 text-sm">
                  <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center text-teal-600 shrink-0">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="font-medium text-slate-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hostal Policies */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl font-bold text-slate-800 mb-6">Hostel Rules & Policies</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {policies.map((p, idx) => (
                <div key={idx} className="space-y-1">
                  <h3 className="font-semibold text-slate-800 text-sm">{p.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl font-bold text-slate-800 mb-6">Reviews & Ratings</h2>
            <div className="space-y-6">
              {mockReviews.map((r, index) => (
                <div key={index} className="pb-6 border-b border-slate-100 last:border-b-0 last:pb-0">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-slate-800">{r.name}</span>
                    <span className="text-xs text-slate-400">{r.date}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-amber-500 mb-3">
                    {[...Array(r.rating)].map((_, i) => (
                      <svg key={i} className="w-3.5 h-3.5 fill-amber-500" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">{r.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Sidebar Booking Form */}
        <div className="lg:col-span-4 sticky top-24 self-start">
          <BookingForm room={room} onSubmitBooking={handleBookingSubmit} />
        </div>
      </div>
    </div>
  );
}

export default RoomDetails;
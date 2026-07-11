import React, { useState } from "react";

function BookingForm({ room, onSubmitBooking }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    checkInDate: "",
    duration: 1,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "duration" ? Number(value) : value,
    }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.checkInDate) {
      alert("Please fill in all the details.");
      return;
    }
    onSubmitBooking(formData);
  };

  const rentPerMonth = room?.price || 0;
  const totalAmount = rentPerMonth * formData.duration;
  const depositAmount = Math.round(rentPerMonth * 1.5); 

  return (
    <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
      <h3 className="font-bold text-slate-800 text-lg mb-4">Book Your Hotel</h3>
      <div className="bg-teal-50/50 rounded-2xl p-4 mb-6">
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs text-slate-500 font-medium">Monthly Rent</span>
          <span className="text-sm font-bold text-teal-600">${rentPerMonth}/mo</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-500 font-medium">Security Deposit (Refundable)</span>
          <span className="text-sm font-bold text-slate-700">${depositAmount}</span>
        </div>
      </div>

      <form onSubmit={handleFormSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">Full Name</label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="John Doe"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition-all text-slate-800"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">Email Address</label>
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="johndoe@example.com"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition-all text-slate-800"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">Check-In Date</label>
          <input
            type="date"
            name="checkInDate"
            required
            min={new Date().toISOString().split("T")[0]}
            value={formData.checkInDate}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition-all text-slate-800"
          />
        </div>

       
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">Duration of Stay</label>
          <select
            name="duration"
            value={formData.duration}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition-all text-slate-800 bg-white"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((m) => (
              <option key={m} value={m}>
                {m} {m === 1 ? "Month" : "Months"}
              </option>
            ))}
          </select>
        </div>

    
        <div className="pt-4 border-t border-slate-100 space-y-2">
          <div className="flex justify-between items-center text-xs text-slate-500">
            <span>Rent ({formData.duration} mo)</span>
            <span>${totalAmount}</span>
          </div>
          <div className="flex justify-between items-center text-xs text-slate-500">
            <span>Refundable Deposit</span>
            <span>${depositAmount}</span>
          </div>
          <div className="flex justify-between items-center text-sm font-bold text-slate-800 pt-2 border-t border-slate-50">
            <span>Total Payable</span>
            <span className="text-lg text-teal-600">${totalAmount + depositAmount}</span>
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3.5 bg-teal-600 text-white font-semibold rounded-2xl hover:bg-teal-700 shadow-lg shadow-teal-100 hover:shadow-none hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 text-sm cursor-pointer"
        >
          Confirm Reservation
        </button>

        <p className="text-[10px] text-center text-slate-400">
          No charge yet. Confirmation is subject to space verification.
        </p>
      </form>
    </div>
  );
}

export default BookingForm;
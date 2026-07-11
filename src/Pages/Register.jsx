import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register({ onLogin, user }) {
  const [formData, setFormData] = useState({ name: "", email: "", agree: false });
  const navigate = useNavigate();

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      alert("Please fill in all the details.");
      return;
    }
    if (!formData.agree) {
      alert("You must agree to the Terms and Conditions.");
      return;
    }
    onLogin({ name: formData.name, email: formData.email });
    navigate("/");
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-stretch">
  
      <div className="hidden lg:flex lg:w-1/2 bg-teal-700 via-teal-950 to-slate-900 p-12 text-white flex-col justify-between relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-teal-650/15 rounded-full blur-3xl"></div>

        <Link to="/" className="flex items-center space-x-2 relative z-10">
          <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center text-white font-bold">
            H
          </div>
          <span className="text-xl font-bold tracking-tight">HotelManagement</span>
        </Link>

        <div className="max-w-md relative z-10">
          <h2 className="text-4xl font-extrabold mb-6 leading-tight">
            Start Staying at the Best Hotels Today.
          </h2>
          <p className="text-white text-sm leading-relaxed">
            Create an account in less than a minute to book premium rooms, view virtual tours, and communicate with community roommates.
          </p>
        </div>

        <p className="text-xs text-white relative z-10">&copy; {new Date().getFullYear()} HotelManagement. All rights reserved.</p>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-slate-50">
        <div className="max-w-md w-full bg-white border border-slate-100 p-8 sm:p-10 rounded-3xl shadow-sm">
          <h1 className="text-2xl font-extrabold text-slate-900 mb-2">Create Account</h1>
          <p className="text-xs text-slate-450 mb-8">Join the HotelManagement community of students and professionals.</p>

          <form onSubmit={handleFormSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Full Name</label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Mo Saleem"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition-all text-slate-800 bg-white"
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
                placeholder="mo.saleem@example.com"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition-all text-slate-800 bg-white"
              />
            </div>

            <div className="flex items-start space-x-2 text-xs text-slate-500">
              <input
                type="checkbox"
                name="agree"
                checked={formData.agree}
                onChange={handleChange}
                className="rounded border-slate-300 text-teal-600 focus:ring-teal-500 w-4 h-4 cursor-pointer mt-0.5 shrink-0"
              />
              <span className="leading-tight">
                I agree to the{" "}
                <a href="#" className="font-bold text-teal-600 hover:text-teal-700">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="#" className="font-bold text-teal-600 hover:text-teal-700">
                  Privacy Policy
                </a>
                .
              </span>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-teal-600 text-white font-semibold rounded-2xl hover:bg-teal-700 shadow-lg shadow-teal-100 hover:shadow-none hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 text-sm cursor-pointer"
            >
              Sign Up
            </button>
          </form>

          <p className="text-center text-xs text-slate-500 mt-8">
            Already have an account?{" "}
            <Link to="/login" className="font-bold text-teal-600 hover:text-teal-700">
              Sign in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
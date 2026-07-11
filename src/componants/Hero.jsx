import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-teal-50/70 via-white to-white py-20 lg:py-28">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none -z-10">
        <div className="absolute top-[-10%] right-[-10%] w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] rounded-full bg-teal-200/30 blur-3xl"></div>
        <div className="absolute bottom-[20%] left-[-10%] w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] rounded-full bg-teal-300/20 blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          <div className="lg:col-span-7 text-center lg:text-left">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-semibold bg-teal-50 text-teal-700 ring-1 ring-teal-700/10 mb-6">
              ✨ Discover Your Perfect Hostel Space
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
              Your Home Away <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-teal-600 to-teal-800 bg-clip-text text-transparent">
                From Home
              </span>
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-8">
              Experience modern Hostel living designed for students and professionals. Clean rooms, high-speed Wi-Fi, 24/7 security, gym access, and a welcoming community await you.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                to="/rooms"
                className="w-full sm:w-auto text-center px-8 py-4 bg-teal-600 text-white font-semibold rounded-2xl hover:bg-teal-700 shadow-lg shadow-teal-200 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
              >
                Find a Room
              </Link>
              <Link
                to="/about"
                className="w-full sm:w-auto text-center px-8 py-4 bg-white border border-slate-200 text-slate-700 font-semibold rounded-2xl hover:bg-slate-50 transition-colors duration-300"
              >
                Learn More
              </Link>
            </div>

         
            <div className="mt-12 pt-8 border-t border-slate-100 grid grid-cols-3 gap-6 max-w-lg mx-auto lg:mx-0">
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-slate-900">1.5K+</p>
                <p className="text-xs sm:text-sm text-slate-500 font-medium">Happy Residents</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-slate-900">4.9★</p>
                <p className="text-xs sm:text-sm text-slate-500 font-medium">Average Rating</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-slate-900">12+</p>
                <p className="text-xs sm:text-sm text-slate-500 font-medium">Campuses</p>
              </div>
            </div>
          </div>

     
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-[450px] lg:max-w-none">
          
              <div className="absolute top-10 -left-6 z-10 hidden sm:flex items-center space-x-3 p-4 bg-white/90 backdrop-blur-md rounded-2xl border border-slate-100 shadow-xl animate-bounce-slow">
                <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-white">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Security & Wi-Fi</p>
                  <p className="text-sm font-semibold text-slate-800">Fully Verified</p>
                </div>
              </div>

     
              <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white bg-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80"
                  alt="Cozy hostel room"
                  className="w-full h-full object-cover"
                />
              </div>

  
              <div className="absolute bottom-10 -right-6 z-10 hidden sm:flex items-center space-x-3 p-4 bg-white/90 backdrop-blur-md rounded-2xl border border-slate-100 shadow-xl">
                <div className="text-teal-600 bg-teal-50 p-2 rounded-xl">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Affordable price</p>
                  <p className="text-sm font-bold text-slate-800">From $120/mo</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
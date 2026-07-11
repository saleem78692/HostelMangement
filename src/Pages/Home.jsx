import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Hero from "../componants/Hero";
import Slider from "../componants/Slider";
import RoomCard from "../componants/RoomCard";
import { rooms } from "../data.js/room.js";

function Home() {
  const navigate = useNavigate();
  const featuredRooms = rooms.slice(0, 3);

  const amenitiesList = [
    {
      title: "High-Speed Wi-Fi",
      desc: "Stay connected with uninterrupted fiber internet up to 200 Mbps in every room.",
      icon: (
        <svg className="w-6 h-6 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01M6.343 14.636a8.5 8.5 0 0111.314 0M3.515 11.808a12.5 12.5 0 0116.97 0" />
        </svg>
      ),
    },
    {
      title: "Fitness Center",
      desc: "Fully equipped gym with modern cardio machines and weight training setups.",
      icon: (
        <svg className="w-6 h-6 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      title: "24/7 Security & CCTV",
      desc: "Gated entry, security guards, CCTV cameras, and biometric access controls.",
      icon: (
        <svg className="w-6 h-6 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
    {
      title: "Laundry Room",
      desc: "Commercial washer and dryer systems available to all residents for free.",
      icon: (
        <svg className="w-6 h-6 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
    },
    {
      title: "Study Lounges",
      desc: "Quiet zones equipped with study desks, whiteboards, and charging hubs.",
      icon: (
        <svg className="w-6 h-6 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
    },
    {
      title: "Community Events",
      desc: "Weekly movie nights, festival celebrations, and skill development workshops.",
      icon: (
        <svg className="w-6 h-6 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
    },
  ];

  return (
    <div>
      <Slider />
      <Hero />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-bold text-teal-600 tracking-wider uppercase">Featured Rooms</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
              Popular Spaces Selected For You
            </h2>
            <p className="text-slate-500 mt-4 max-w-xl mx-auto">
              Explore our highly-rated rooms with modern amenities, premium furniture, and excellent proximity.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredRooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/rooms"
              className="inline-flex items-center space-x-2 text-teal-600 font-bold hover:text-teal-700 transition-colors"
            >
              <span>View All Rooms</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-bold text-teal-600 tracking-wider uppercase">Premium Amenities</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
              Everything You Need For Comfort
            </h2>
            <p className="text-slate-500 mt-4 max-w-xl mx-auto">
              We offer premium-tier services to ensure you can focus on studies and career without any hassle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {amenitiesList.map((amenity, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-3xl border border-slate-100 hover:shadow-lg hover:shadow-slate-100/50 transition-shadow duration-300 flex flex-col items-start"
              >
                <div className="w-12 h-12 bg-teal-50 rounded-2xl flex items-center justify-center mb-6">
                  {amenity.icon}
                </div>
                <h3 className="font-bold text-slate-800 text-lg mb-2">{amenity.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{amenity.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-bold text-teal-600 tracking-wider uppercase">Resident Reviews</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
              What Our Residents Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
              <div className="flex items-center space-x-1 text-amber-500 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 fill-amber-500" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-6 italic">
                "Staying at UrbanNest single room made my final college semester so easy. The quiet study lounges and high-speed internet let me prepare for exams without any stress."
              </p>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-slate-300 font-bold flex items-center justify-center text-slate-700 bg-gradient-to-tr from-teal-100 to-teal-200 text-xs">
                  AH
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-800">Amit H.</h4>
                  <p className="text-xs text-slate-400">Engineering Student</p>
                </div>
              </div>
            </div>

       
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
              <div className="flex items-center space-x-1 text-amber-500 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 fill-amber-500" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-6 italic">
                "The 4-bed dorm is great! Met people from five different countries. Management organizes awesome community dinners and weekend activities, making us feel at home."
              </p>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-slate-300 font-bold flex items-center justify-center text-slate-700 bg-gradient-to-tr from-pink-100 to-pink-200 text-xs">
                  SL
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-800">Sarah L.</h4>
                  <p className="text-xs text-slate-400">Marketing Intern</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
              <div className="flex items-center space-x-1 text-amber-500 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 fill-amber-500" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-6 italic">
                "Cleanliness is top notch. The cleaning team handles bedrooms and bathrooms every single day. 24/7 security guard is always there. Super safe co-living!"
              </p>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-slate-300 font-bold flex items-center justify-center text-slate-700 bg-gradient-to-tr from-blue-100 to-blue-200 text-xs">
                  KP
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-800">Kartik P.</h4>
                  <p className="text-xs text-slate-400">Software Engineer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-teal-900 to-teal-850 rounded-[2.5rem] p-8 sm:p-12 lg:p-16 text-center relative overflow-hidden shadow-2xl">
    
            <div className="absolute top-[-20%] left-[-10%] w-[300px] h-[300px] bg-teal-500/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-[-20%] right-[-10%] w-[300px] h-[300px] bg-teal-700/20 rounded-full blur-3xl"></div>

            <span className="text-teal-400 text-xs sm:text-sm font-bold uppercase tracking-wider">Limited Offer</span>
            <h2 className="text-white text-3xl sm:text-4xl lg:text-5xl font-extrabold mt-3 mb-6 leading-tight">
              Ready to Live Smarter? <br />
              Get 10% Off Your First Month
            </h2>
            <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto mb-8">
              Book any room for 6 months or more and get a 10% discount on the first month's rent. Promo code: <span className="text-white font-bold bg-slate-800/80 px-2 py-1 rounded">WELCOME10</span>
            </p>
            <button
              onClick={() => navigate("/rooms")}
              className="px-8 py-4 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-2xl shadow-lg transition-colors cursor-pointer"
            >
              Explore Rooms Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
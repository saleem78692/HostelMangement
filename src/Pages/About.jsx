import React from "react";

function About() {
  const values = [
    {
      title: "Community First",
      desc: "We build environments that foster friendships, peer learning, and collaborative growth.",
      icon: (
        <svg className="w-5 h-5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )
    },
    {
      title: "Cleanliness Pledge",
      desc: "Daily professional housekeeping because a clean environment is vital for health and study.",
      icon: (
        <svg className="w-5 h-5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: "Unmatched Safety",
      desc: "Biometric access gates, CCTV, and 24/7 security wardens on patrol to ensure absolute safety.",
      icon: (
        <svg className="w-5 h-5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      )
    }
  ];

  const team = [
    { name: "Jessica Carter", role: "Founder & CEO", initials: "JC", bg: "from-teal-400 to-teal-650" },
    { name: "Vikram Mehta", role: "Head of Operations", initials: "VM", bg: "from-teal-350 to-teal-500" },
    { name: "Sarah Jenkins", role: "Resident Experience Lead", initials: "SJ", bg: "from-emerald-400 to-emerald-600" }
  ];

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <span className="text-sm font-bold text-teal-600 tracking-wider uppercase">Our Journey</span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 mt-2 mb-6">
          Redefining Student Housing
        </h1>
        <p className="text-slate-500 text-base max-w-2xl mx-auto leading-relaxed">
          Founded in 2021, UrbanNest aims to bridge the gap between traditional dull hostel spaces and modern youth co-living. We provide fully loaded living solutions that feel premium and support growth.
        </p>
      </div>


      <section className="bg-white py-16 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 aspect-video lg:aspect-[4/3] rounded-[2.5rem] overflow-hidden bg-slate-150 shadow-md">
            <img
              src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80"
              alt="Our vision"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Why We Started UrbanNest
            </h2>
            <p className="text-slate-650 text-sm leading-relaxed">
              We realized that finding a clean, safe, and study-friendly space during college is a massive struggle. Most student accommodation is overcrowded, poorly managed, and lacks basic amenities like fast internet or decent food.
            </p>
            <p className="text-slate-650 text-sm leading-relaxed">
              UrbanNest was created to offer an organized, modern, and tech-driven hostel system where residents get single/shared spaces with high-end services, professional wardens, and zero housekeeping stress.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl sm:text-3xl font-extrabold text-slate-900 mb-12">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <div key={i} className="bg-white border border-slate-100 rounded-3xl p-8 text-center shadow-sm">
                <div className="w-12 h-12 bg-teal-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  {v.icon}
                </div>
                <h3 className="font-bold text-slate-800 text-lg mb-2">{v.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-12">
            Meet the Founders
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((t, idx) => (
              <div key={idx} className="bg-slate-50 border border-slate-100 rounded-3xl p-8 flex flex-col items-center">
                <div className={`w-20 h-20 rounded-full bg-gradient-to-tr ${t.bg} flex items-center justify-center text-white text-2xl font-bold mb-6 shadow-sm`}>
                  {t.initials}
                </div>
                <h3 className="font-bold text-slate-800 text-base mb-1">{t.name}</h3>
                <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-4">{t.role}</p>
                <div className="flex space-x-3 text-slate-400 hover:text-teal-600 cursor-pointer text-xs font-semibold">
                  <span>LinkedIn</span> • <span>Twitter</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
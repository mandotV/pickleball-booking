import React from 'react';

export default function HeroSection() {

  return (
    <section className="relative bg-gradient-to-b from-indigo-50/50 via-white to-white pt-12 pb-24 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        <div className="lg:col-span-6 text-left space-y-8">
          <div className="inline-flex items-center space-x-2 bg-indigo-50 border border-indigo-100/80 px-3 py-1.5 rounded-full">
            <span className="flex h-2 w-2 rounded-full bg-indigo-600 animate-pulse"></span>
            <span className="text-xs font-semibold text-indigo-800 tracking-wide uppercase">Discounts offered for regular customers</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.1]">
            Book your court now! <br />
            <span className="text-indigo-600 bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">quality time with friends and family</span>
          </h1>

          <p className="text-lg text-slate-600 max-w-xl leading-relaxed">
            Seamless booking and fast response.
          </p>

          <div className="bg-white p-4 rounded-2xl shadow-xl shadow-slate-100 border border-slate-100 max-w-xl space-y-4 sm:space-y-0 sm:flex sm:items-center sm:space-x-3">
            <div className="flex-1 min-w-0">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Court</label>
              <select className="w-full font-medium focus:outline-none text-sm bg-transparent cursor-pointer">
                <option defaultValue="" className="text-slate-400" disabled hidden>Select a court...</option>
                <option value="court1" className="text-slate-800">Court 1</option>
                <option value="court2" className="text-slate-800">Court 2</option>
                <option value="court3" className="text-slate-800">Court 3</option>
                </select>
            </div>
            
            <div className="h-px sm:h-10 w-full sm:w-px bg-slate-200"></div>

            <div className="flex-1">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Dates</label>
              <input 
                type="text" 
                placeholder="Add booking dates" 
                className="w-full text-slate-800 placeholder-slate-400 font-medium focus:outline-none text-sm bg-transparent"
                onFocus={(e) => (e.target.type = "date")}
                onBlur={(e) => (e.target.type = "text")}
              />
            </div>

            <button className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md shadow-indigo-200 flex items-center justify-center space-x-2 cursor-pointer" >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span>Search</span>
            </button>
          </div>

        </div>

        <div className="lg:col-span-6 relative">
          <div className="absolute -top-12 -left-12 w-72 h-72 bg-violet-200 rounded-full mix-blend-multiply filter blur-2xl opacity-40 animate-blob"></div>
          <div className="absolute -bottom-12 -right-12 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-2xl opacity-40 animate-blob [animation-delay:2s]"></div>
          
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white transform hover:scale-[1.01] transition-transform duration-300">
            <img 
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS90rQc06WOmV1KWOYjatCbi3wPw-rd7OtMa-K8ltxesd4hcZmcOcYqeXF_&s=10" 
              alt="Luxury resort with crystal clear swimming pool" 
              className="w-full h-[450px] object-cover"
            />
            <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl flex items-center justify-between border border-white/40">
              <div className="text-left">
                <h3 className="font-bold text-slate-900 text-lg">Paddles Pals Club</h3>
                <p className="text-xs text-slate-500 font-medium">Balamban, Cebu</p>
              </div>
              <div className="text-right">
                <div className="text-xl font-black text-indigo-600"><span className="text-xs text-slate-500 font-normal">₱100/hr</span></div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

import { Sparkles, ArrowRight } from "lucide-react";
import { content } from "../data/content";
import heroImg from "../assets/images/hero1.jpeg";

export default function Hero() {
  const { heroTech } = content;

  return (
    <section className="relative min-h-screen flex items-center bg-linear-to-br from-blue-950 via-purple-900 to-blue-900 overflow-hidden">
      
      {/* Glow */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* LEFT */}
          <div className="text-white">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
              <Sparkles className="w-4 h-4 text-yellow-300" />
              <span className="text-sm">
                Full-Stack & Mobile Developer
              </span>
            </div>

            {/* Heading */}
            <h1 className="mt-8 font-bold leading-tight text-5xl md:text-6xl lg:text-7xl">
              <span className="block">Build Modern</span>
              <span className="block mt-2">Web & Mobile</span>

              <span className="block mt-2">
                <span className="text-[#629FFF]">Applications </span>
                <span className="bg-linear-to-r from-blue-400 via-purple-400 to-purple-600 bg-clip-text text-transparent">
                  That Scale
                </span>
              </span>
            </h1>

            {/* Description */}
            <p className="mt-6 text-blue-100 max-w-xl text-xl leading-relaxed">
              I design and develop scalable applications using React, Vue, Flutter, and Laravel — combining clean UI with powerful backend systems.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              
              <button className="flex items-center text-white px-8 py-4 bg-linear-to-r from-blue-600 to-purple-600 hover:scale-105 rounded-lg font-semibold transition-all shadow-lg shadow-purple-500/50">
                <span>View My Work</span>
                <ArrowRight className="ml-2 w-5 h-5" />
              </button>

              <button className="text-white px-8 py-4 bg-white/10 border border-white/30 rounded-lg font-semibold hover:bg-white/20 transition-all">
                Contact Me
              </button>
            </div>

            {/* SCROLLING TECH */}
            <div className="mt-6 overflow-hidden w-full max-w-md">
              <div className="flex gap-6 animate-scroll whitespace-nowrap">
                {heroTech.concat(heroTech).map((tech, i) => {
                  const Icon = tech.icon;
                  return (
                    <div
                      key={i}
                      className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/20 backdrop-blur-md"
                    >
                      <Icon className={`w-5 h-5 ${tech.color}`} />
                      <span className="text-sm text-blue-200">
                        {tech.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* RIGHT */}
          <div className="flex justify-center lg:justify-end">
            
            <img
              src={heroImg}
              alt="Zakaria"
              className="w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 object-cover rounded-full shadow-2xl border-4 border-white/20"
            />

          </div>

        </div>
      </div>
    </section>
  );
}
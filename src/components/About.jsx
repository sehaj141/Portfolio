import React from 'react';
import stackImage from '../assets/about/yusuf-avatar.png';
import { aboutContent } from '../data/portfolioData';

// Tech stack SVG icons rendered inline for crisp rendering
const CppIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-14 h-14 md:w-16 md:h-16" viewBox="0 0 128 128">
      <path fill="#00599C" d="M117.5 33.5l-51.2-29.5c-1.4-.8-3.2-.8-4.6 0L10.5 33.5c-1.4.8-2.3 2.3-2.3 3.9v59.1c0 1.6.9 3.1 2.3 3.9l51.2 29.5c1.4.8 3.2.8 4.6 0l51.2-29.5c1.4-.8 2.3-2.3 2.3-3.9V37.4c0-1.6-.9-3.1-2.3-3.9z"/>
      <path fill="#FFFFFF" d="M64 25.5c-21.3 0-38.5 17.2-38.5 38.5S42.7 102.5 64 102.5c15.7 0 29.3-9.4 35.3-22.9h-15.6c-4.4 6.7-11.9 11.2-20.4 11.2-13.7 0-24.8-11.1-24.8-24.8S49.6 41.2 63.3 41.2c8.5 0 16 4.5 20.4 11.2h15.6C93.3 34.9 79.7 25.5 64 25.5z"/>
      <path fill="#FFFFFF" d="M78 57h6v4h-6v6h-4v-6h-6v-4h6v-6h4v6zm22 0h6v4h-6v6h-4v-6h-6v-4h6v-6h4v6z"/>
    </svg>
    <span className="text-xs font-bold text-white/90 uppercase tracking-wider">C++</span>
  </div>
);

const PythonIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-14 h-14 md:w-16 md:h-16" viewBox="0 0 128 128">
      <path fill="#3776AB" d="M62.6 3c-23.7 0-22.3 10.3-22.3 10.3l.1 10.7h22.7v3.2H31.8S14.2 25.2 14.2 49.3c0 24.1 15.3 23.2 15.3 23.2h9.1V59.7s-.5-15.3 15.1-15.3h25.7s14.4.2 14.4-14.1c0-14.3-11.9-14.3-11.9-14.3H78.8s.5-13 16.2-13z"/>
      <path fill="#FFD43B" d="M65.4 125c23.7 0 22.3-10.3 22.3-10.3l-.1-10.7H64.9v-3.2h31.3s17.6 2 17.6-22.1c0-24.1-15.3-23.2-15.3-23.2h-9.1v12.8s.5 15.3-15.1 15.3H49s-14.4-.2-14.4 14.1c0 14.3 11.9 14.3 11.9 14.3h13.1s-.5 13-16.2 13z"/>
      <circle cx="48.5" cy="17.5" r="4.2" fill="#FFF"/>
      <circle cx="79.5" cy="110.5" r="4.2" fill="#FFF"/>
    </svg>
    <span className="text-xs font-bold text-white/90 uppercase tracking-wider">Python</span>
  </div>
);

const ReactIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-14 h-14 md:w-16 md:h-16" viewBox="0 0 128 128">
      <g stroke="#00d8ff" strokeWidth="4.5" fill="none" transform="translate(10, 10)">
        <ellipse cx="54" cy="54" rx="16" ry="46" transform="rotate(30 54 54)" />
        <ellipse cx="54" cy="54" rx="16" ry="46" transform="rotate(90 54 54)" />
        <ellipse cx="54" cy="54" rx="16" ry="46" transform="rotate(150 54 54)" />
        <circle cx="54" cy="54" r="7" fill="#00d8ff" />
      </g>
    </svg>
    <span className="text-xs font-bold text-white/90 uppercase tracking-wider">React</span>
  </div>
);

const NodeIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-14 h-14 md:w-16 md:h-16" viewBox="0 0 128 128">
      <path fill="#5FA04E" d="M64 8.5L14 37.4v57.8l50 28.9 50-28.9V37.4L64 8.5zm29.8 77.2L64 102.7 34.2 85.7V51.7L64 34.7l29.8 17v34z"/>
      <path fill="#5FA04E" d="M64 45.7L43.8 57.3v23.3L64 92.3l20.2-11.7V57.3L64 45.7z"/>
    </svg>
    <span className="text-xs font-bold text-white/90 uppercase tracking-wider">Node.js</span>
  </div>
);

const AiIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-14 h-14 md:w-16 md:h-16" viewBox="0 0 128 128">
      <circle cx="64" cy="64" r="54" fill="#111827" stroke="#A855F7" strokeWidth="4"/>
      <path fill="none" stroke="#EC4899" strokeWidth="4" strokeLinecap="round" d="M40 64h48M64 40v48M48 48l32 32M80 48L48 80"/>
      <circle cx="64" cy="64" r="14" fill="#A855F7"/>
      <circle cx="64" cy="64" r="6" fill="#FFFFFF"/>
    </svg>
    <span className="text-xs font-bold text-white/90 uppercase tracking-wider">AI / ML</span>
  </div>
);

const SpringBootIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-14 h-14 md:w-16 md:h-16" viewBox="0 0 128 128">
      <path fill="#6DB33F" d="M116.452 6.643a59.104 59.104 0 01-6.837 12.136A64.249 64.249 0 0064.205-.026C28.984-.026 0 28.958 0 64.179c0 35.22 28.984 64.205 64.205 64.205 35.221 0 64.179-28.985 64.179-64.205 0-10.632-2.624-20.672-7.26-29.508a59.03 59.03 0 01-4.672-8.028zm-53.478 99.75c-23.407 0-42.392-18.985-42.392-42.393 0-23.407 18.985-42.392 42.392-42.392 4.016 0 7.907.563 11.591 1.607l-4.756 8.229a34.498 34.498 0 00-6.835-.683c-19.152 0-34.673 15.521-34.673 34.673 0 19.153 15.521 34.674 34.673 34.674 12.322 0 23.146-6.443 29.29-16.146l7.621 4.397c-7.966 12.614-22.043 20.984-37.911 20.034z"/>
      <path fill="#6DB33F" d="M96.118 56.392l-32.22 18.604-8.816-15.273 32.221-18.604z"/>
    </svg>
    <span className="text-xs font-bold text-white/90 uppercase tracking-wider">Spring Boot</span>
  </div>
);

const About = () => {
  return (
    <section id="about" className="bg-[#ff2a2a] pt-20 pb-40 px-6 md:px-12 w-full relative overflow-hidden font-sans">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 items-start">
        
        {/* Left Side: ID Badge and Skills */}
        <div className="flex flex-col items-center w-full md:w-[350px] shrink-0 mt-12 md:mt-0">
          
          <div data-aos="drop-bounce" className="relative flex justify-center w-full">
            {/* Lanyard string */}
            <div className="absolute -top-32 left-1/2 w-3 h-40 bg-black transform -translate-x-1/2 shadow-inner z-0"></div>
            {/* Lanyard clip */}
            <div className="absolute -top-6 left-1/2 w-6 h-12 bg-gray-300 rounded border border-gray-400 transform -translate-x-1/2 z-10 shadow-[0_2px_10px_rgba(0,0,0,0.3)]"></div>
            
            {/* Badge Card */}
            <div className="bg-gray-900 w-full max-w-[280px] rounded-2xl p-3 shadow-[0_20px_40px_rgba(0,0,0,0.4)] relative z-20 transform -rotate-3 hover:rotate-0 transition-transform duration-500">
              {/* Cutout Hole */}
              <div className="absolute -top-3 left-1/2 w-16 h-6 bg-gray-900 rounded-t-xl transform -translate-x-1/2 flex justify-center items-center">
                <div className="w-8 h-2 bg-black/30 rounded-full shadow-inner"></div>
              </div>
              {/* Image Container */}
              <div className="w-full aspect-[3/4] overflow-hidden rounded-xl bg-gray-800 border-2 border-transparent">
                <img 
                  src={stackImage} 
                  alt="Sehajpreet Kaur — Software Developer & ML Enthusiast" 
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Right Side: Info Content */}
        <div data-aos="fade-left" data-aos-delay="200" className="flex-1 text-white mt-8 md:mt-0 relative z-20">
          
          <h2 className="text-4xl md:text-5xl font-black text-black mb-4">{aboutContent.heading}</h2>
          <p 
            className="text-lg font-bold mb-10 leading-relaxed max-w-3xl text-red-50"
            dangerouslySetInnerHTML={{ __html: aboutContent.bio }}
          />

          {/* Horizontal Skills Icons Row */}
          <div className="flex flex-wrap items-center gap-6 md:gap-8 mt-6">
            <div data-aos="zoom-in" data-aos-delay="200" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <CppIcon />
            </div>
            <div data-aos="zoom-in" data-aos-delay="300" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <PythonIcon />
            </div>
            <div data-aos="zoom-in" data-aos-delay="400" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <ReactIcon />
            </div>
            <div data-aos="zoom-in" data-aos-delay="500" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <NodeIcon />
            </div>
            <div data-aos="zoom-in" data-aos-delay="600" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <AiIcon />
            </div>
            <div data-aos="zoom-in" data-aos-delay="700" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <SpringBootIcon />
            </div>
          </div>

        </div>
      </div>

      {/* Torn paper divider at bottom */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none z-30 transform translate-y-1">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-white">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      {/* Decorative stars */}
      <div className="absolute top-10 right-10 md:right-20 text-black opacity-30 animate-pulse">
        <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
      <div className="absolute bottom-32 left-4 md:left-20 text-black opacity-30 animate-pulse" style={{ animationDelay: '1s' }}>
        <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
    </section>
  );
};

export default About;

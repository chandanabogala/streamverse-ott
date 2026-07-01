import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, Plus, Heart, Info } from 'lucide-react';

function MovieRow({ title, movies, onSelectMovie, showRankings = false }) {
  const rowRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);

  const handleScroll = (direction) => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === 'left' 
        ? scrollLeft - clientWidth * 0.75 
        : scrollLeft + clientWidth * 0.75;
      
      rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  const onScroll = () => {
    if (rowRef.current) {
      setShowLeftArrow(rowRef.current.scrollLeft > 10);
    }
  };

  return (
    <div className="relative group/row px-4 md:px-12 select-none">
      {/* Title */}
      <h2 className="text-lg md:text-2xl font-bold mb-4 text-white font-sans tracking-wide hover:text-netflix transition cursor-pointer flex items-center gap-1 inline-block">
        {title} <span className="text-xs text-gray-500 opacity-0 group-hover/row:opacity-100 transition-opacity ml-2">Explore All &rsaquo;</span>
      </h2>

      {/* Row Wrapper */}
      <div className="relative overflow-visible">
        {/* Left Arrow Button */}
        {showLeftArrow && (
          <button
            onClick={() => handleScroll('left')}
            className="absolute left-0 top-0 bottom-0 z-30 w-10 md:w-12 bg-black/70 border-r border-white/5 text-white flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition duration-300 hover:scale-105"
          >
            <ChevronLeft size={30} />
          </button>
        )}

        {/* Right Arrow Button */}
        <button
          onClick={() => handleScroll('right')}
          className="absolute right-0 top-0 bottom-0 z-30 w-10 md:w-12 bg-black/70 border-l border-white/5 text-white flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition duration-300 hover:scale-105"
        >
          <ChevronRight size={30} />
        </button>

        {/* Card Reel */}
        <div
          ref={rowRef}
          onScroll={onScroll}
          className="flex items-center gap-3 overflow-x-auto no-scrollbar scroll-smooth overflow-y-visible py-4"
        >
          {movies.map((movie, index) => {
            return (
              <div 
                key={movie.id} 
                className={`relative flex-none transition duration-300 hover:z-20 cursor-pointer ${
                  showRankings 
                    ? 'w-48 sm:w-56 md:w-64 flex items-end pl-10 md:pl-16 h-36 md:h-44' 
                    : 'w-32 sm:w-40 md:w-48 lg:w-52 h-48 sm:h-56 md:h-72'
                }`}
              >
                {/* Ranking Number (Netflix Style) */}
                {showRankings && (
                  <div className="absolute left-[-15px] bottom-[-20px] text-[100px] md:text-[140px] font-black leading-none text-black drop-shadow-[0_4px_10px_rgba(255,255,255,0.15)] font-sans select-none z-10 translate-y-2 select-none" style={{ WebkitTextStroke: '2px rgba(255,255,255,0.4)', textShadow: '0px 0px 30px rgba(0,0,0,0.9)' }}>
                    {index + 1}
                  </div>
                )}

                {/* Main Card Element */}
                <div 
                  onClick={() => onSelectMovie(movie)}
                  className="w-full h-full relative group overflow-hidden rounded-md bg-dark-surface border border-gray-900 transition-all duration-300 hover:scale-105 hover:border-netflix hover:glow-red"
                >
                  <img
                    src={showRankings ? movie.backdrop : movie.poster}
                    alt={movie.title}
                    className="w-full h-full object-cover transition duration-300 group-hover:scale-105"
                    loading="lazy"
                  />

                  {/* Hover Overlay Card details (Glassmorphism look) */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3 md:p-4">
                    <p className="text-xs md:text-sm font-bold text-white leading-tight truncate">{movie.title}</p>
                    
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      <span className="text-[10px] md:text-xs text-green-400 font-extrabold">{movie.match} match</span>
                      <span className="text-[9px] md:text-[10px] px-1 border border-gray-500 rounded text-gray-300">{movie.ageRating}</span>
                    </div>

                    <div className="flex items-center gap-1.5 mt-2">
                      <span className="text-[10px] text-gray-300 truncate">
                        {movie.genres.slice(0, 2).join(' • ')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default MovieRow;

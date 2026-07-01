import React, { useState } from 'react';
import { Play, Info, Volume2, VolumeX } from 'lucide-react';

function HeroBanner({ movie, onSelectMovie, onStartWatching }) {
  const [isMuted, setIsMuted] = useState(true);

  if (!movie) return null;

  return (
    <div className="relative w-full h-[55vh] md:h-[85vh] overflow-hidden select-none bg-black">
      
      {/* Background Backdrop with Gradient Overlays */}
      <div className="absolute inset-0">
        <img 
          src={movie.backdrop} 
          alt={movie.title} 
          className="w-full h-full object-cover opacity-80 md:opacity-90 object-center transition-all duration-700 transform scale-100 hover:scale-105"
        />
        {/* Soft blur vignette for cinema mood */}
        <div className="absolute inset-0 bg-radial-gradient(circle at center, transparent 30%, rgba(0,0,0,0.8) 100%)"></div>
        {/* Dark mask overlay at the bottom and sides */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/10 to-transparent"></div>
      </div>

      {/* Main Details Panel */}
      <div className="absolute bottom-12 md:bottom-24 left-4 md:left-12 max-w-lg md:max-w-2xl z-10 animate-slide-up">
        {/* Release tag */}
        <span className="inline-block px-3 py-1 bg-netflix/80 border border-netflix/40 rounded-full text-[10px] md:text-xs font-bold text-white uppercase tracking-widest mb-3 backdrop-blur-sm animate-pulse">
          ⚡ FEATURED BLOCKBUSTER
        </span>
        
        {/* Movie Title */}
        <h1 className="text-3xl md:text-6xl font-black text-white leading-tight tracking-tight drop-shadow-2xl">
          {movie.title}
        </h1>

        {/* Short Meta Details */}
        <div className="flex items-center gap-3 text-xs md:text-sm font-semibold text-gray-300 mt-3 flex-wrap">
          <span className="text-green-500 font-bold">{movie.match} Match</span>
          <span>{movie.year}</span>
          <span className="px-1.5 py-0.5 border border-gray-600 rounded text-[10px]">{movie.ageRating}</span>
          <span>{movie.runtime || movie.seasons}</span>
          <span className="px-1.5 py-0.5 bg-prime/20 text-prime border border-prime/30 rounded text-[10px]">ULTRA 4K</span>
        </div>

        {/* Movie Description */}
        <p className="text-xs md:text-base text-gray-300 mt-4 leading-relaxed font-normal line-clamp-3 md:line-clamp-4 drop-shadow">
          {movie.description}
        </p>

        {/* Call to Actions */}
        <div className="flex items-center gap-4 mt-6">
          <button 
            onClick={() => onStartWatching(movie)}
            className="flex items-center gap-2 px-6 py-2.5 md:px-8 md:py-3.5 bg-white text-black font-extrabold text-sm md:text-base rounded-full shadow-lg hover:bg-gray-200 transition-all hover:scale-105 active:scale-95 duration-200"
          >
            <Play size={20} fill="currentColor" />
            Watch Now
          </button>
          
          <button 
            onClick={() => onSelectMovie(movie)}
            className="flex items-center gap-2 px-6 py-2.5 md:px-8 md:py-3.5 bg-white/10 hover:bg-white/20 text-white font-extrabold text-sm md:text-base rounded-full border border-white/20 backdrop-blur transition-all hover:scale-105 duration-200"
          >
            <Info size={20} />
            More Info
          </button>
        </div>
      </div>

      {/* Floating Audio Volume Indicator */}
      <div className="absolute bottom-12 md:bottom-24 right-4 md:right-12 z-10 hidden sm:flex items-center gap-4">
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className="p-3 bg-black/40 hover:bg-black/60 border border-white/15 text-white rounded-full backdrop-blur-md transition-all duration-300 hover:scale-110"
        >
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
        <span className="text-[10px] md:text-xs font-bold text-gray-400 bg-black/50 border border-white/10 px-3 py-1.5 rounded-full uppercase tracking-wider backdrop-blur-md">
          {isMuted ? 'Muted Preview' : 'Audio On'}
        </span>
      </div>
    </div>
  );
}

export default HeroBanner;

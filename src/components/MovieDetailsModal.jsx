import React, { useState } from 'react';
import { Play, Plus, Check, Heart, Download, Share2, Users, Star, X, Film, Info } from 'lucide-react';
import { mockMovies } from '../data/mockData';

function MovieDetailsModal({ 
  movie, 
  onClose, 
  onStartWatching, 
  watchlist, 
  onToggleWatchlist,
  themeMode 
}) {
  const [activeTab, setActiveTab] = useState('episodes'); // episodes (if series), cast, reviews, similar
  const [downloadProgress, setDownloadProgress] = useState(0); // 0 (idle), 1-99 (loading), 100 (done)
  const [isDownloading, setIsDownloading] = useState(false);
  const [showSharePopup, setShowSharePopup] = useState(false);
  const [selectedSeason, setSelectedSeason] = useState(1);

  if (!movie) return null;

  const isSeries = movie.type === 'series';
  const isInWatchlist = watchlist.some(item => item.id === movie.id);

  // Filter similar movies
  const similarMovies = mockMovies.filter(m => 
    m.id !== movie.id && m.genres.some(g => movie.genres.includes(g))
  );

  const startDownloadSimulation = () => {
    if (downloadProgress === 100) {
      alert('Movie is already downloaded offline!');
      return;
    }
    setIsDownloading(true);
    let current = 0;
    const interval = setInterval(() => {
      current += 10;
      setDownloadProgress(current);
      if (current >= 100) {
        clearInterval(interval);
        setIsDownloading(false);
      }
    }, 200);
  };

  const copyShareLink = () => {
    navigator.clipboard.writeText(`https://aetherstream.com/watch/${movie.id}`);
    setShowSharePopup(true);
    setTimeout(() => setShowSharePopup(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto animate-fade-in">
      
      {/* Modal Card */}
      <div className={`relative w-full max-w-4xl glass-panel-heavy rounded-2xl overflow-hidden shadow-2xl animate-scale-in max-h-[90vh] overflow-y-auto ${
        themeMode === 'light' ? 'bg-white text-gray-900 border-gray-200' : 'bg-dark-surface text-gray-100 border-gray-800'
      }`}>
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-30 p-2 bg-black/60 hover:bg-black text-white rounded-full transition-all duration-200"
        >
          <X size={20} />
        </button>

        {/* Backdrop Banner Image */}
        <div className="relative aspect-video md:h-80 w-full overflow-hidden">
          <img src={movie.backdrop} alt={movie.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
          
          {/* Quick Play Trigger on backdrop */}
          <div className="absolute bottom-6 left-6 md:left-10 z-10 flex flex-col md:flex-row md:items-end justify-between w-[90%]">
            <div>
              <h2 className="text-2xl md:text-4xl font-extrabold text-white leading-tight drop-shadow-md">{movie.title}</h2>
              <div className="flex items-center gap-2 text-xs md:text-sm font-semibold text-gray-300 mt-2 flex-wrap">
                <span className="text-green-400 font-bold">{movie.match} Match</span>
                <span>{movie.year}</span>
                <span className="px-1.5 py-0.5 border border-gray-600 rounded text-[10px]">{movie.ageRating}</span>
                <span>{movie.runtime || movie.seasons}</span>
              </div>
            </div>
            
            <div className="flex items-center gap-3 mt-4 md:mt-0 flex-wrap">
              <button 
                onClick={() => onStartWatching(movie)}
                className="flex items-center gap-2 px-6 py-2.5 bg-netflix hover:bg-red-700 text-white font-extrabold rounded-full transition-all hover:scale-105 active:scale-95 duration-200"
              >
                <Play size={18} fill="currentColor" />
                Play
              </button>
              
              <button 
                onClick={() => onToggleWatchlist(movie)}
                className={`p-2.5 rounded-full border backdrop-blur transition-all duration-200 ${
                  isInWatchlist 
                    ? 'bg-green-600 border-green-600 text-white hover:bg-green-700' 
                    : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                }`}
                title={isInWatchlist ? 'Remove from My List' : 'Add to My List'}
              >
                {isInWatchlist ? <Check size={18} /> : <Plus size={18} />}
              </button>

              <button 
                onClick={startDownloadSimulation}
                className={`p-2.5 rounded-full border backdrop-blur transition-all duration-200 text-white ${
                  downloadProgress === 100 
                    ? 'bg-blue-600 border-blue-600' 
                    : 'bg-white/10 border-white/20 hover:bg-white/20'
                }`}
                title="Download Offline"
              >
                {isDownloading ? (
                  <div className="w-[18px] h-[18px] border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <Download size={18} />
                )}
              </button>

              <div className="relative">
                <button 
                  onClick={copyShareLink}
                  className="p-2.5 rounded-full border bg-white/10 border-white/20 hover:bg-white/20 text-white backdrop-blur transition-all duration-200"
                  title="Share"
                >
                  <Share2 size={18} />
                </button>
                {showSharePopup && (
                  <span className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 text-[10px] font-bold bg-green-500 text-white px-2 py-1 rounded shadow-lg whitespace-nowrap z-50">
                    Link Copied!
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Content Details Grid */}
        <div className="p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            
            {/* Left Side: Summary & Details */}
            <div className="md:col-span-2 flex flex-col gap-6">
              <div>
                <h4 className="text-xs uppercase font-extrabold text-netflix tracking-wider mb-2">SYNOPSIS</h4>
                <p className={`text-sm md:text-base leading-relaxed ${themeMode === 'light' ? 'text-gray-700' : 'text-gray-300'}`}>
                  {movie.description}
                </p>
              </div>

              {/* Episode list for TV shows / Series */}
              {isSeries && (
                <div>
                  <div className="flex items-center justify-between border-b border-gray-800 pb-3 mb-4">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-white">Episodes</h4>
                    <select 
                      value={selectedSeason} 
                      onChange={(e) => setSelectedSeason(Number(e.target.value))}
                      className="bg-black/40 border border-gray-800 rounded px-2.5 py-1 text-xs text-white"
                    >
                      {movie.episodes.map(epSet => (
                        <option key={epSet.season} value={epSet.season}>Season {epSet.season}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="flex flex-col gap-3">
                    {movie.episodes.find(e => e.season === selectedSeason)?.list.map((episode) => (
                      <div 
                        key={episode.episodeNumber}
                        onClick={() => onStartWatching({ ...movie, videoUrl: episode.videoUrl, title: `${movie.title}: Ep ${episode.episodeNumber} - ${episode.title}` })}
                        className="flex gap-4 p-3 rounded-lg border border-gray-800 hover:border-gray-700 bg-white/5 cursor-pointer hover:bg-white/10 transition group"
                      >
                        <div className="w-24 md:w-32 aspect-video bg-gray-900 rounded overflow-hidden relative flex-shrink-0">
                          <img src={movie.backdrop} alt={episode.title} className="w-full h-full object-cover group-hover:scale-105 transition" />
                          <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition">
                            <Play size={16} fill="currentColor" className="text-white" />
                          </div>
                        </div>
                        <div className="flex flex-col justify-center overflow-hidden">
                          <h5 className="text-xs md:text-sm font-bold text-white truncate">
                            {episode.episodeNumber}. {episode.title}
                          </h5>
                          <span className="text-[10px] text-gray-500 font-semibold mt-0.5">{episode.runtime}</span>
                          <p className="text-[11px] text-gray-400 mt-1 line-clamp-2 leading-relaxed">{episode.summary}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Side: Cast, Crew, Languages */}
            <div className="flex flex-col gap-6">
              {/* Cast List */}
              <div>
                <h4 className="text-xs uppercase font-extrabold text-gray-400 tracking-wider mb-3">Starring</h4>
                <div className="flex flex-col gap-3">
                  {movie.cast.map(actor => (
                    <div key={actor.name} className="flex items-center gap-3">
                      <img src={actor.image} alt={actor.name} className="w-8 h-8 rounded-full border border-gray-800 bg-gray-900 object-cover" />
                      <div>
                        <p className="text-xs font-bold text-white">{actor.name}</p>
                        <p className="text-[10px] text-gray-500">{actor.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Crew details */}
              <div>
                <h4 className="text-xs uppercase font-extrabold text-gray-400 tracking-wider mb-2">Creators</h4>
                {movie.crew.map(member => (
                  <p key={member.name} className="text-xs text-white">
                    <span className="text-gray-500 font-medium">{member.role}:</span> {member.name}
                  </p>
                ))}
              </div>

              {/* Meta properties */}
              <div className="flex flex-col gap-2 pt-4 border-t border-gray-800/50">
                <p className="text-xs text-gray-400">
                  <span className="font-bold text-gray-500">Genres:</span> {movie.genres.join(', ')}
                </p>
                <p className="text-xs text-gray-400">
                  <span className="font-bold text-gray-500">Audio Languages:</span> {movie.languages.join(', ')}
                </p>
                <p className="text-xs text-gray-400">
                  <span className="font-bold text-gray-500">Subtitles:</span> {movie.subtitles.join(', ')}
                </p>
              </div>
            </div>

          </div>

          {/* Similar Content Row */}
          {similarMovies.length > 0 && (
            <div className="mt-12 border-t border-gray-800 pt-8">
              <h4 className="text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-2 text-white">
                <Film size={16} />
                More Like This
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {similarMovies.slice(0, 4).map(sim => (
                  <div 
                    key={sim.id}
                    onClick={() => {
                      onSelectMovie(sim);
                    }}
                    className="cursor-pointer group relative overflow-hidden rounded-lg bg-dark-deep border border-gray-800 hover:border-netflix transition duration-300"
                  >
                    <div className="aspect-video relative overflow-hidden">
                      <img src={sim.backdrop} alt={sim.title} className="w-full h-full object-cover group-hover:scale-105 transition" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>
                    </div>
                    <div className="p-3">
                      <h5 className="text-xs font-bold text-white truncate leading-tight">{sim.title}</h5>
                      <div className="flex items-center justify-between text-[10px] text-gray-500 mt-1">
                        <span>{sim.year}</span>
                        <span className="text-green-500 font-bold">{sim.match} match</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Reviews tab section */}
          {movie.reviews && movie.reviews.length > 0 && (
            <div className="mt-12 border-t border-gray-800 pt-8">
              <h4 className="text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-2 text-white">
                <Star size={16} fill="currentColor" className="text-yellow-500" />
                Audience Reviews
              </h4>
              <div className="flex flex-col gap-4">
                {movie.reviews.map(review => (
                  <div key={review.author} className="p-4 rounded-xl border border-gray-800 bg-white/5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-white">{review.author}</span>
                      <div className="flex text-yellow-500">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} size={12} fill={i < review.rating ? 'currentColor' : 'none'} />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-gray-300 leading-relaxed italic">"{review.text}"</p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default MovieDetailsModal;

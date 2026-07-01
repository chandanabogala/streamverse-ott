import React, { useState, useEffect } from 'react';
import { Search, Mic, X, Award, Eye, Trash2, ArrowRight } from 'lucide-react';

function SearchPage({ movies, onSelectMovie, themeMode }) {
  const [query, setQuery] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [voiceText, setVoiceText] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [selectedType, setSelectedType] = useState('');

  const [recentSearches, setRecentSearches] = useState([
    'Denis Villeneuve',
    'Historical Epic',
    'Sci-Fi Thriller 2026'
  ]);

  const trendingSearches = [
    { title: 'Shadow Chronicles: Aether Rising', tag: 'Trending #1' },
    { title: 'Arjun: The Warrior King', tag: 'Trending #2' },
    { title: 'Neon Odyssey Season 2', tag: 'Hot' },
    { title: 'Formula 1 Live', tag: 'Sports Live' }
  ];

  // Simulated Voice Search Soundwave
  useEffect(() => {
    if (isListening) {
      setVoiceText('Listening...');
      const timers = [
        setTimeout(() => setVoiceText('"Action movies in Telugu..."'), 1500),
        setTimeout(() => {
          setQuery('Warrior King');
          setIsListening(false);
        }, 3200)
      ];
      return () => timers.forEach(t => clearTimeout(t));
    }
  }, [isListening]);

  const handleClearFilters = () => {
    setSelectedGenre('');
    setSelectedLanguage('');
    setSelectedType('');
    setQuery('');
  };

  const handleDeleteRecent = (search) => {
    setRecentSearches(recentSearches.filter(s => s !== search));
  };

  const handleSearchSubmit = (searchVal) => {
    setQuery(searchVal);
    if (!recentSearches.includes(searchVal)) {
      setRecentSearches([searchVal, ...recentSearches.slice(0, 4)]);
    }
  };

  // Filter content
  const filteredMovies = movies.filter(movie => {
    // Text search matching titles, genres, actors, directors, descriptions
    const matchesQuery = query ? (
      movie.title.toLowerCase().includes(query.toLowerCase()) ||
      movie.genres.some(g => g.toLowerCase().includes(query.toLowerCase())) ||
      movie.cast.some(c => c.name.toLowerCase().includes(query.toLowerCase())) ||
      movie.crew.some(cr => cr.name.toLowerCase().includes(query.toLowerCase())) ||
      movie.description.toLowerCase().includes(query.toLowerCase())
    ) : true;

    const matchesGenre = selectedGenre ? movie.genres.includes(selectedGenre) : true;
    const matchesLanguage = selectedLanguage ? movie.languages.includes(selectedLanguage) : true;
    const matchesType = selectedType ? movie.type === selectedType : true;

    return matchesQuery && matchesGenre && matchesLanguage && matchesType;
  });

  return (
    <div className="pt-24 px-4 md:px-12 min-h-screen pb-24">
      {/* Search Input Box */}
      <div className="max-w-3xl mx-auto relative mb-8">
        <div className="relative flex items-center bg-white/5 border border-gray-800 rounded-full py-4 px-6 focus-within:border-netflix focus-within:glow-red transition duration-300">
          <Search size={22} className="text-gray-400 mr-4" />
          <input
            type="text"
            placeholder="AI Search: Ask me anything (e.g. 'Epic Action in Telugu' or 'Keanu Reeves')"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearchSubmit(query)}
            className="flex-1 bg-transparent text-white placeholder-gray-500 font-medium text-sm md:text-base focus:outline-none"
          />
          {query && (
            <button onClick={() => setQuery('')} className="p-1 hover:bg-white/10 rounded-full text-gray-400 mr-2 transition">
              <X size={18} />
            </button>
          )}
          <button 
            onClick={() => setIsListening(true)}
            className="p-2 bg-netflix hover:bg-red-700 text-white rounded-full transition-all duration-200 transform hover:scale-105 active:scale-95"
            title="Voice Search"
          >
            <Mic size={18} />
          </button>
        </div>
      </div>

      {/* Interactive Voice Listening soundwave Overlay */}
      {isListening && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center animate-fade-in p-6">
          <div className="flex gap-1.5 h-16 items-center mb-6">
            {[1.2, 2.5, 1.8, 2.8, 1.5, 2.2, 0.9, 1.9].map((multiplier, i) => (
              <div 
                key={i} 
                className="w-1.5 bg-netflix rounded-full animate-pulse" 
                style={{ 
                  height: '100%', 
                  animationDuration: `${multiplier}s`,
                  transform: 'scaleY(0.7)'
                }}
              ></div>
            ))}
          </div>
          <p className="text-xl font-bold text-white tracking-wide mb-2">Speak Now...</p>
          <p className="text-sm text-gray-400 font-mono italic">{voiceText}</p>
          <button 
            onClick={() => setIsListening(false)}
            className="mt-8 px-6 py-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold rounded-full transition"
          >
            Cancel Voice Search
          </button>
        </div>
      )}

      {/* Filter Options */}
      <div className="max-w-6xl mx-auto flex flex-wrap gap-3 items-center justify-between pb-6 border-b border-gray-900 mb-8">
        <div className="flex flex-wrap gap-2.5">
          {/* Genre Filters */}
          <select 
            value={selectedGenre} 
            onChange={(e) => setSelectedGenre(e.target.value)}
            className="bg-white/5 border border-gray-800 rounded-full px-4 py-2 text-xs font-semibold text-gray-300 hover:border-gray-700 focus:outline-none transition cursor-pointer"
          >
            <option value="" className="bg-black text-gray-400">All Genres</option>
            {['Sci-Fi', 'Action', 'Thriller', 'Drama', 'Epic Action', 'Animation', 'Documentary', 'Nature'].map(g => (
              <option key={g} value={g} className="bg-black text-white">{g}</option>
            ))}
          </select>

          {/* Language Filters */}
          <select 
            value={selectedLanguage} 
            onChange={(e) => setSelectedLanguage(e.target.value)}
            className="bg-white/5 border border-gray-800 rounded-full px-4 py-2 text-xs font-semibold text-gray-300 hover:border-gray-700 focus:outline-none transition cursor-pointer"
          >
            <option value="" className="bg-black text-gray-400">All Languages</option>
            {['English', 'Spanish', 'Telugu', 'Tamil', 'Hindi', 'Italian'].map(l => (
              <option key={l} value={l} className="bg-black text-white">{l}</option>
            ))}
          </select>

          {/* Type Filters */}
          <select 
            value={selectedType} 
            onChange={(e) => setSelectedType(e.target.value)}
            className="bg-white/5 border border-gray-800 rounded-full px-4 py-2 text-xs font-semibold text-gray-300 hover:border-gray-700 focus:outline-none transition cursor-pointer"
          >
            <option value="" className="bg-black text-gray-400">All Format Types</option>
            <option value="movie" className="bg-black text-white">Movies</option>
            <option value="series" className="bg-black text-white">Web Series & Shows</option>
          </select>
        </div>

        {/* Clear Filters */}
        {(query || selectedGenre || selectedLanguage || selectedType) && (
          <button 
            onClick={handleClearFilters}
            className="text-xs text-netflix font-bold hover:underline transition"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Main Grid View */}
      <div className="max-w-6xl mx-auto">
        {query === '' && !selectedGenre && !selectedLanguage && !selectedType ? (
          /* Landing Screen layout before searching */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* Left: Recent Searches */}
            <div>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Trash2 size={14} /> Recent Searches
              </h3>
              {recentSearches.length === 0 ? (
                <p className="text-xs text-gray-500 italic">No recent searches.</p>
              ) : (
                <div className="flex flex-col gap-2">
                  {recentSearches.map(search => (
                    <div 
                      key={search} 
                      className="flex items-center justify-between p-3 rounded-lg border border-gray-800 hover:border-gray-700 bg-white/5 text-xs text-white"
                    >
                      <button 
                        onClick={() => handleSearchSubmit(search)}
                        className="hover:underline flex-1 text-left font-semibold"
                      >
                        {search}
                      </button>
                      <button 
                        onClick={() => handleDeleteRecent(search)}
                        className="text-gray-500 hover:text-white p-1 transition"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Trending Searches */}
            <div>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Award size={14} /> Trending Searches
              </h3>
              <div className="flex flex-col gap-2">
                {trendingSearches.map(trend => (
                  <div 
                    key={trend.title}
                    onClick={() => handleSearchSubmit(trend.title)}
                    className="flex items-center justify-between p-3 rounded-lg border border-gray-800 hover:border-gray-700 bg-white/5 cursor-pointer hover:bg-white/10 transition text-xs font-semibold text-white group"
                  >
                    <span>{trend.title}</span>
                    <span className="flex items-center gap-1.5 text-[10px] text-netflix group-hover:underline">
                      {trend.tag} <ArrowRight size={10} />
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        ) : (
          /* Grid Results output */
          <div>
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">
              Search Results ({filteredMovies.length})
            </h3>
            
            {filteredMovies.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-[40vh] text-gray-500">
                <span className="text-5xl mb-4 font-sans">🔍</span>
                <p className="text-base font-semibold">No titles match your selection.</p>
                <button 
                  onClick={handleClearFilters}
                  className="mt-3 px-5 py-2 bg-netflix rounded-full text-white text-xs font-bold hover:bg-red-700 transition"
                >
                  Clear Search Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                {filteredMovies.map(movie => (
                  <div 
                    key={movie.id} 
                    onClick={() => onSelectMovie(movie)}
                    className="relative cursor-pointer group overflow-hidden rounded-md aspect-[2/3] bg-dark-surface border border-gray-900 transition-all hover:scale-105 hover:border-netflix duration-300"
                  >
                    <img 
                      src={movie.poster} 
                      alt={movie.title} 
                      className="w-full h-full object-cover group-hover:opacity-80 transition duration-300"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3">
                      <p className="text-xs font-bold text-white truncate">{movie.title}</p>
                      <div className="flex items-center justify-between text-[10px] text-gray-400 mt-1">
                        <span>{movie.year}</span>
                        <span className="text-green-500">{movie.match}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default SearchPage;

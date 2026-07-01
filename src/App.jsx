import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import MovieRow from './components/MovieRow';
import MovieDetailsModal from './components/MovieDetailsModal';
import VideoPlayer from './components/VideoPlayer';
import SearchPage from './components/SearchPage';
import UserProfile from './components/UserProfile';
import SubscriptionPlans from './components/SubscriptionPlans';
import AdminDashboard from './components/AdminDashboard';
import { mockMovies, mockProfiles, mockLiveTV, mockSports } from './data/mockData';

function App() {
  // App States
  const [currentProfile, setCurrentProfile] = useState(null);
  const [showProfileSelector, setShowProfileSelector] = useState(true);
  const [activeTab, setActiveTab] = useState('Home'); // Home, Movies, TV Shows, Web Series, Live TV, Sports, Kids, Admin, Subscription, Watchlist
  const [selectedMovie, setSelectedMovie] = useState(null); // Movie details modal target
  const [activeStreamingMovie, setActiveStreamingMovie] = useState(null); // Active video player target
  const [watchlist, setWatchlist] = useState([]);
  const [continueWatching, setContinueWatching] = useState([
    { movieId: 'm1', progress: 45, episodeNumber: null },
    { movieId: 's1', progress: 75, episodeNumber: 1, season: 1 }
  ]);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [themeMode, setThemeMode] = useState('dark'); // dark, light
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'New Release!', message: 'Shadow Chronicles: Aether Rising is now streaming.', read: false, time: '2h ago' },
    { id: 2, title: 'Watch Party Invite', message: 'Alex invited you to a watch party.', read: false, time: '5h ago' }
  ]);
  const [showWatchPartyOverlay, setShowWatchPartyOverlay] = useState(false);
  const [moviesList, setMoviesList] = useState(mockMovies);

  // Initialize profile on load
  useEffect(() => {
    // Check local storage or default to profile selector
    const savedProfile = localStorage.getItem('active_profile');
    if (savedProfile) {
      const parsed = JSON.parse(savedProfile);
      setCurrentProfile(parsed);
      setShowProfileSelector(false);
    }
  }, []);

  const handleSelectProfile = (profile) => {
    setCurrentProfile(profile);
    setShowProfileSelector(false);
    localStorage.setItem('active_profile', JSON.stringify(profile));
    // Reset tab to Home
    setActiveTab('Home');
  };

  const handleLogoutProfile = () => {
    setCurrentProfile(null);
    setShowProfileSelector(true);
    localStorage.removeItem('active_profile');
  };

  const handleToggleWatchlist = (movie) => {
    if (watchlist.some(item => item.id === movie.id)) {
      setWatchlist(watchlist.filter(item => item.id !== movie.id));
    } else {
      setWatchlist([...watchlist, movie]);
    }
  };

  const handleStartWatching = (movie) => {
    // If movie is premium and user is not subscribed, prompt subscription page
    if (movie.id !== 'm4' && movie.id !== 'm6' && !isSubscribed) {
      setSelectedMovie(null); // Close modal
      setActiveTab('Subscription');
      alert(`"${movie.title}" is a Premium title. Please choose a subscription plan to unlock streaming!`);
      return;
    }
    setActiveStreamingMovie(movie);
  };

  // Filter content based on Profile Kids Mode
  const getFilteredMovies = () => {
    if (currentProfile?.isKids) {
      return moviesList.filter(m => m.ageRating.includes('G') || m.genres.includes('Kids') || m.genres.includes('Animation'));
    }
    return moviesList;
  };

  const filteredMovies = getFilteredMovies();

  // Filter lists for landing rows
  const trendingNow = filteredMovies.filter(m => m.tags.includes('Trending Now'));
  const topPicks = filteredMovies.filter(m => m.tags.includes('Top Picks For You'));
  const newReleases = filteredMovies.filter(m => m.tags.includes('New Releases'));
  const popularMovies = filteredMovies.filter(m => m.type === 'movie');
  const tvShows = filteredMovies.filter(m => m.type === 'series');
  const webSeries = filteredMovies.filter(m => m.tags.includes('Web Series'));
  const regionalContent = filteredMovies.filter(m => m.tags.includes('Regional Content'));
  const kidsContent = moviesList.filter(m => m.genres.includes('Kids') || m.genres.includes('Animation') || m.ageRating.includes('G'));
  const documentaries = filteredMovies.filter(m => m.genres.includes('Documentary'));

  // Notification methods
  const markNotificationsAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  // Add custom movie (triggered by Admin Panel)
  const handleAddMovie = (newMovie) => {
    setMoviesList([newMovie, ...moviesList]);
  };

  // Delete movie
  const handleDeleteMovie = (movieId) => {
    setMoviesList(moviesList.filter(m => m.id !== movieId));
  };

  // Switch Theme
  const toggleTheme = () => {
    const nextTheme = themeMode === 'dark' ? 'light' : 'dark';
    setThemeMode(nextTheme);
  };

  // Theme Class
  const getAppThemeClass = () => {
    let classes = "";
    if (themeMode === 'light') {
      classes += " bg-gray-50 text-gray-900";
    } else {
      classes += " bg-black text-gray-100";
    }
    if (currentProfile?.isKids) {
      classes += " kids-theme";
    }
    return classes;
  };

  // Render Sub-view
  const renderMainContent = () => {
    switch (activeTab) {
      case 'Search':
        return (
          <SearchPage 
            movies={filteredMovies} 
            onSelectMovie={setSelectedMovie} 
            themeMode={themeMode}
          />
        );
      case 'Subscription':
        return (
          <SubscriptionPlans 
            isSubscribed={isSubscribed} 
            setIsSubscribed={setIsSubscribed} 
            themeMode={themeMode}
          />
        );
      case 'Admin':
        return (
          <AdminDashboard 
            movies={moviesList} 
            onAddMovie={handleAddMovie} 
            onDeleteMovie={handleDeleteMovie} 
            themeMode={themeMode}
          />
        );
      case 'Watchlist':
      case 'My List':
      case 'Downloads':
        const displayList = activeTab === 'Watchlist' || activeTab === 'My List' ? watchlist : filteredMovies.slice(2, 5);
        return (
          <div className="pt-24 px-4 md:px-12 min-h-screen">
            <h1 className="text-3xl font-bold mb-8 capitalize">{activeTab}</h1>
            {displayList.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-[50vh] text-gray-500">
                <span className="text-6xl mb-4">📭</span>
                <p className="text-lg">Your {activeTab.toLowerCase()} is empty.</p>
                <button 
                  onClick={() => setActiveTab('Home')}
                  className="mt-4 px-6 py-2 bg-netflix rounded-full text-white text-sm font-semibold hover:bg-red-700 transition"
                >
                  Browse Content
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                {displayList.map(movie => (
                  <div 
                    key={movie.id} 
                    onClick={() => setSelectedMovie(movie)}
                    className="relative cursor-pointer group overflow-hidden rounded-md aspect-[2/3] bg-dark-surface border border-gray-800 transition-all hover:scale-105 hover:border-gray-700 duration-300"
                  >
                    <img 
                      src={movie.poster} 
                      alt={movie.title} 
                      className="w-full h-full object-cover group-hover:opacity-80 transition duration-300"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3">
                      <p className="text-sm font-semibold text-white truncate">{movie.title}</p>
                      <div className="flex items-center justify-between text-xs text-gray-300 mt-1">
                        <span>{movie.year}</span>
                        <span className="text-green-500">{movie.match} match</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      case 'Live TV':
        return (
          <div className="pt-24 px-4 md:px-12 min-h-screen">
            <h1 className="text-3xl font-bold mb-4">Live TV</h1>
            <p className="text-gray-400 mb-8">Stream real-time broadcast and television networks with seamless guide sync.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {mockLiveTV.map(channel => (
                <div 
                  key={channel.id} 
                  onClick={() => handleStartWatching(channel)}
                  className="relative glass-panel rounded-xl overflow-hidden p-6 cursor-pointer hover:border-netflix transition duration-300"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-4xl">{channel.logo}</span>
                    <span className="px-3 py-1 bg-red-600/20 text-red-500 border border-red-500/30 rounded-full text-xs font-bold animate-pulse">
                      LIVE
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-1">{channel.name}</h3>
                  <p className="text-sm text-gray-400 truncate mb-4">{channel.nowPlaying}</p>
                  <div className="flex items-center justify-between text-xs text-gray-500 border-t border-gray-800 pt-3">
                    <span>{channel.category}</span>
                    <span>🔴 {channel.viewers} watching</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'Sports':
        return (
          <div className="pt-24 px-4 md:px-12 min-h-screen">
            <h1 className="text-3xl font-bold mb-4 font-sans tracking-wide">Live Sports Streaming</h1>
            <p className="text-gray-400 mb-8">Never miss a match. Catch cricket, Formula 1, and football action live.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {mockSports.map(sport => (
                <div 
                  key={sport.id} 
                  onClick={() => handleStartWatching(sport)}
                  className="relative group rounded-xl overflow-hidden cursor-pointer border border-gray-800 hover:border-prime transition duration-300"
                >
                  <div className="aspect-video relative">
                    <img src={sport.backdrop} alt={sport.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
                    <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold ${
                      sport.status === 'LIVE' 
                        ? 'bg-red-600 text-white animate-pulse' 
                        : 'bg-yellow-600 text-black'
                    }`}>
                      {sport.status}
                    </span>
                  </div>
                  <div className="p-4 bg-dark-deep">
                    <span className="text-xs text-prime uppercase font-bold">{sport.sport}</span>
                    <h3 className="text-lg font-bold text-white mt-1 leading-snug">{sport.title}</h3>
                    <p className="text-sm text-gray-400 mt-2">{sport.subTitle}</p>
                    <div className="mt-4 p-3 bg-black/40 rounded-lg border border-gray-800 flex justify-between items-center">
                      <span className="text-xs text-gray-500">Live Score:</span>
                      <span className="text-sm font-semibold text-green-400">{sport.score}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      default:
        // Home tab rendering
        return (
          <div className="pb-24">
            <HeroBanner 
              movie={filteredMovies[0]} 
              onSelectMovie={setSelectedMovie} 
              onStartWatching={handleStartWatching} 
            />
            
            {/* Continue Watching (Only if available) */}
            {continueWatching.length > 0 && (
              <div className="px-4 md:px-12 mt-8">
                <h2 className="text-xl md:text-2xl font-bold mb-4 flex items-center gap-2">
                  <span>🍿</span> Continue Watching
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {continueWatching.map(cw => {
                    const movie = moviesList.find(m => m.id === cw.movieId);
                    if (!movie) return null;
                    return (
                      <div 
                        key={cw.movieId} 
                        onClick={() => handleStartWatching(movie)}
                        className="group relative cursor-pointer overflow-hidden rounded-lg bg-dark-surface border border-gray-800 hover:border-gray-700 transition"
                      >
                        <div className="aspect-video relative overflow-hidden">
                          <img src={movie.backdrop} alt={movie.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                          <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="text-4xl text-white">▶️</span>
                          </div>
                        </div>
                        <div className="p-3 bg-dark-deep">
                          <h4 className="text-sm font-semibold text-white truncate">{movie.title}</h4>
                          <span className="text-xs text-gray-400">
                            {cw.episodeNumber ? `S${cw.season}: Ep ${cw.episodeNumber}` : 'Movie'}
                          </span>
                          <div className="mt-3 w-full bg-gray-800 h-1 rounded-full overflow-hidden">
                            <div className="bg-netflix h-full" style={{ width: `${cw.progress}%` }}></div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Content Rows */}
            <div className="mt-8 flex flex-col gap-8 md:gap-12">
              {trendingNow.length > 0 && (
                <MovieRow 
                  title="Trending Now" 
                  movies={trendingNow} 
                  onSelectMovie={setSelectedMovie} 
                  showRankings={true} 
                />
              )}
              {topPicks.length > 0 && (
                <MovieRow title="Top Picks For You" movies={topPicks} onSelectMovie={setSelectedMovie} />
              )}
              {newReleases.length > 0 && (
                <MovieRow title="New Releases" movies={newReleases} onSelectMovie={setSelectedMovie} />
              )}
              {regionalContent.length > 0 && (
                <MovieRow title="Regional Favorites" movies={regionalContent} onSelectMovie={setSelectedMovie} />
              )}
              {popularMovies.length > 0 && (
                <MovieRow title="Blockbuster Movies" movies={popularMovies} onSelectMovie={setSelectedMovie} />
              )}
              {tvShows.length > 0 && (
                <MovieRow title="Popular TV Series" movies={tvShows} onSelectMovie={setSelectedMovie} />
              )}
              {webSeries.length > 0 && (
                <MovieRow title="Aether Web Series" movies={webSeries} onSelectMovie={setSelectedMovie} />
              )}
              {currentProfile?.isKids && kidsContent.length > 0 && (
                <MovieRow title="Kids Zone" movies={kidsContent} onSelectMovie={setSelectedMovie} />
              )}
              {documentaries.length > 0 && (
                <MovieRow title="Intriguing Documentaries" movies={documentaries} onSelectMovie={setSelectedMovie} />
              )}
            </div>
          </div>
        );
    }
  };

  // If profile selection is active, render profile selector page
  if (showProfileSelector) {
    return (
      <UserProfile 
        profiles={mockProfiles} 
        onSelectProfile={handleSelectProfile} 
        themeMode={themeMode}
      />
    );
  }

  return (
    <div className={`min-h-screen relative transition-colors duration-300 ${getAppThemeClass()}`}>
      
      {/* Top and Sidebar Navigation */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        profile={currentProfile} 
        onLogout={handleLogoutProfile} 
        isSubscribed={isSubscribed}
        notifications={notifications}
        markNotificationsAsRead={markNotificationsAsRead}
        toggleTheme={toggleTheme}
        themeMode={themeMode}
      />

      {/* Main Body Content */}
      <main className="w-full">
        {renderMainContent()}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-900 bg-black/60 backdrop-blur py-12 px-4 md:px-12 text-gray-500 text-xs mt-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8 max-w-6xl mx-auto">
          <div className="flex flex-col gap-3">
            <span className="text-gray-300 font-bold mb-2">Aether Stream</span>
            <a href="#" className="hover:text-gray-300">About Us</a>
            <a href="#" className="hover:text-gray-300">Careers</a>
            <a href="#" className="hover:text-gray-300">Press Center</a>
          </div>
          <div className="flex flex-col gap-3">
            <span className="text-gray-300 font-bold mb-2">Support</span>
            <a href="#" className="hover:text-gray-300">Help Center</a>
            <a href="#" className="hover:text-gray-300">Account & Billing</a>
            <a href="#" className="hover:text-gray-300">Ways to Watch</a>
          </div>
          <div className="flex flex-col gap-3">
            <span className="text-gray-300 font-bold mb-2">Legal</span>
            <a href="#" className="hover:text-gray-300">Terms of Use</a>
            <a href="#" className="hover:text-gray-300">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300">Cookie Preferences</a>
          </div>
          <div className="flex flex-col gap-3">
            <span className="text-gray-300 font-bold mb-2">Explore</span>
            <a href="#" className="hover:text-gray-300">Live Sports</a>
            <a href="#" className="hover:text-gray-300">Kids Profile</a>
            <a href="#" className="hover:text-gray-300">Watch Parties</a>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between border-t border-gray-900 pt-6 max-w-6xl mx-auto">
          <span>© 2026 Aether Stream OTT Inc. All rights reserved.</span>
          <div className="flex gap-4 mt-4 md:mt-0 text-sm">
            <span className="cursor-pointer hover:text-white">🌐 English</span>
            <span className="cursor-pointer hover:text-white">📺 Smart TV App</span>
          </div>
        </div>
      </footer>

      {/* Global Details Modal Overlay */}
      {selectedMovie && (
        <MovieDetailsModal 
          movie={selectedMovie} 
          onClose={() => setSelectedMovie(null)} 
          onStartWatching={handleStartWatching}
          watchlist={watchlist}
          onToggleWatchlist={handleToggleWatchlist}
          themeMode={themeMode}
        />
      )}

      {/* Global Immersive Video Player Overlay */}
      {activeStreamingMovie && (
        <VideoPlayer 
          movie={activeStreamingMovie} 
          onClose={() => setActiveStreamingMovie(null)} 
          themeMode={themeMode}
        />
      )}
    </div>
  );
}

export default App;

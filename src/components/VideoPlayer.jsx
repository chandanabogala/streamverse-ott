import React, { useRef, useState, useEffect } from 'react';
import { 
  Play, Pause, RotateCcw, RotateCw, Volume2, VolumeX, Maximize, Minimize, 
  Settings, CheckSquare, SkipForward, Tv, Sparkles, MessageSquare, Send, X, Heart, Smile
} from 'lucide-react';

function VideoPlayer({ movie, onClose, themeMode }) {
  const videoRef = useRef(null);
  const playerContainerRef = useRef(null);

  // Video State
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  
  // Settings Options
  const [quality, setQuality] = useState('1080p');
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [audioLang, setAudioLang] = useState('English');
  const [subtitle, setSubtitle] = useState('English');

  // Watch Party Features
  const [showWatchParty, setShowWatchParty] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { user: 'Sarah', text: 'Oh my god, this scene is intense!', time: '14:22' },
    { user: 'Alex', text: 'Hans Zimmer did it again, the score is crazy.', time: '14:23' }
  ]);
  const [floatingEmojis, setFloatingEmojis] = useState([]);

  // Subtitle data mock
  const [currentSubtitleText, setCurrentSubtitleText] = useState('');

  // Auto skip intro / next episode visibility
  const [showSkipIntro, setShowSkipIntro] = useState(false);
  const [showNextEpisodePrompt, setShowNextEpisodePrompt] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Auto Play on open
    video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));

    const handleTimeUpdate = () => {
      setCurrentTime(video.currentTime);
      
      // Skip Intro visibility (Between 5s and 25s)
      setShowSkipIntro(video.currentTime >= 5 && video.currentTime <= 25);

      // Next Episode prompt visibility (last 30 seconds of video)
      if (video.duration) {
        setShowNextEpisodePrompt(video.duration - video.currentTime <= 30);
      }

      // Simulated Subtitles
      if (subtitle !== 'Off') {
        const time = video.currentTime;
        if (time >= 3 && time < 8) {
          setCurrentSubtitleText(audioLang === 'Telugu' ? 'ఈ నగరం యొక్క భవిష్యత్తు ప్రమాదంలో ఉంది.' : 'The future of this city is in grave danger.');
        } else if (time >= 10 && time < 15) {
          setCurrentSubtitleText(audioLang === 'Telugu' ? 'మనం ఇప్పుడే బయలుదేరాలి, సమయం లేదు!' : 'We must leave now, there is no time!');
        } else if (time >= 20 && time < 25) {
          setCurrentSubtitleText(audioLang === 'Telugu' ? 'సింథటిక్ శక్తి గ్రిడ్ విఫలమవుతోంది...' : 'The synthetic power grid is failing...');
        } else if (time >= 32 && time < 38) {
          setCurrentSubtitleText(audioLang === 'Telugu' ? 'తిరుగుబాటు ప్రారంభమైంది.' : 'The rebellion has officially begun.');
        } else {
          setCurrentSubtitleText('');
        }
      } else {
        setCurrentSubtitleText('');
      }
    };

    const handleDurationChange = () => {
      setDuration(video.duration);
    };

    const handleVideoEnded = () => {
      setIsPlaying(false);
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('durationchange', handleDurationChange);
    video.addEventListener('ended', handleVideoEnded);

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('durationchange', handleDurationChange);
      video.removeEventListener('ended', handleVideoEnded);
    };
  }, [audioLang, subtitle]);

  // Play/Pause Action
  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  // Skip forwards/backwards
  const handleSkip = (amount) => {
    if (videoRef.current) {
      videoRef.current.currentTime += amount;
    }
  };

  // Timeline seeking
  const handleSeek = (e) => {
    const time = Number(e.target.value);
    setCurrentTime(time);
    if (videoRef.current) {
      videoRef.current.currentTime = time;
    }
  };

  // Format Time (mm:ss)
  const formatTime = (secs) => {
    if (isNaN(secs)) return '0:00';
    const minutes = Math.floor(secs / 60);
    const seconds = Math.floor(secs % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  // Volume adjuster
  const handleVolumeChange = (e) => {
    const val = Number(e.target.value);
    setVolume(val);
    setIsMuted(val === 0);
    if (videoRef.current) {
      videoRef.current.volume = val;
      videoRef.current.muted = val === 0;
    }
  };

  // Volume Toggle
  const toggleMute = () => {
    if (videoRef.current) {
      const nextMute = !isMuted;
      setIsMuted(nextMute);
      videoRef.current.muted = nextMute;
      if (!nextMute && volume === 0) {
        setVolume(0.5);
        videoRef.current.volume = 0.5;
      }
    }
  };

  // Fullscreen trigger
  const toggleFullscreen = () => {
    if (!playerContainerRef.current) return;
    if (!document.fullscreenElement) {
      playerContainerRef.current.requestFullscreen().then(() => {
        setIsFullscreen(true);
      });
    } else {
      document.exitFullscreen().then(() => {
        setIsFullscreen(false);
      });
    }
  };

  // Skip Intro function
  const handleSkipIntroAction = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 30; // Jump to 30 seconds
      setShowSkipIntro(false);
    }
  };

  // Next Episode Action
  const handleNextEpisodeAction = () => {
    alert('Loading Next Episode... (Syncing media files)');
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
      setIsPlaying(true);
    }
    setShowNextEpisodePrompt(false);
  };

  // Change speed
  const changeSpeed = (speed) => {
    setPlaybackSpeed(speed);
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
    setShowSettings(false);
  };

  // Send watch party chat
  const handleSendChat = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const now = new Date();
    const timeStr = `${now.getHours()}:${now.getMinutes() < 10 ? '0' : ''}${now.getMinutes()}`;
    setChatMessages([...chatMessages, { user: 'You', text: chatInput, time: timeStr }]);
    setChatInput('');

    // Simulate participant reply after 1.5 seconds
    setTimeout(() => {
      setChatMessages(prev => [
        ...prev,
        { user: 'Sarah', text: 'Haha totally agree! 🍿', time: timeStr }
      ]);
    }, 1500);
  };

  // Floating Emoji Reaction triggers
  const triggerEmoji = (emoji) => {
    const id = Date.now();
    setFloatingEmojis(prev => [...prev, { id, emoji, style: { left: `${Math.random() * 60 + 20}%` } }]);
    setTimeout(() => {
      setFloatingEmojis(prev => prev.filter(e => e.id !== id));
    }, 2000);
  };

  return (
    <div 
      ref={playerContainerRef}
      className="fixed inset-0 z-50 bg-black flex items-center justify-center select-none"
    >
      {/* Video stream rendering */}
      <video
        ref={videoRef}
        src={movie.videoUrl}
        className="w-full h-full object-contain"
        onClick={togglePlay}
        playsInline
      />

      {/* Floating Subtitle Overlay */}
      {currentSubtitleText && (
        <div className="absolute bottom-28 left-1/2 transform -translate-x-1/2 bg-black/75 px-5 py-2 rounded text-sm md:text-xl font-medium border border-white/10 text-yellow-400 text-center tracking-wide pointer-events-none transition max-w-[80vw]">
          {currentSubtitleText}
        </div>
      )}

      {/* Floating Emoji Reactions Overlay */}
      <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden">
        {floatingEmojis.map(item => (
          <span 
            key={item.id} 
            className="absolute bottom-28 text-5xl animate-bounce pointer-events-none opacity-90 transition-all duration-1000 transform -translate-y-80 scale-150"
            style={item.style}
          >
            {item.emoji}
          </span>
        ))}
      </div>

      {/* TOP CONTROLS: Close, Movie Title, and Watch Party button */}
      <div className="absolute top-0 left-0 w-full p-6 bg-gradient-to-b from-black/80 to-transparent flex items-center justify-between z-30">
        <div className="flex items-center gap-4">
          <button 
            onClick={onClose}
            className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition"
            title="Exit Streaming"
          >
            <X size={20} />
          </button>
          <div>
            <h1 className="text-sm md:text-lg font-bold text-white leading-tight">{movie.title}</h1>
            <p className="text-[10px] md:text-xs text-gray-400 mt-0.5">Streaming in Ultra HD 4K • Dolby 5.1</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Watch Party Toggle */}
          <button
            onClick={() => setShowWatchParty(!showWatchParty)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition border ${
              showWatchParty 
                ? 'bg-purple-600 border-purple-600 text-white' 
                : 'bg-white/10 border-white/20 text-gray-300 hover:bg-white/20'
            }`}
          >
            <MessageSquare size={14} />
            <span>Watch Party</span>
          </button>
          
          <span className="px-2 py-0.5 bg-netflix text-[10px] text-white font-bold rounded">
            LIVE DECODER
          </span>
        </div>
      </div>

      {/* SKIP INTRO BUTTON OVERLAY */}
      {showSkipIntro && (
        <button
          onClick={handleSkipIntroAction}
          className="absolute bottom-32 right-8 z-30 flex items-center gap-2 px-5 py-2.5 bg-black/85 hover:bg-black text-white text-sm font-bold border border-white/20 rounded shadow-xl tracking-wider hover:border-netflix hover:glow-red transition-all transform hover:scale-105 duration-200"
        >
          <Sparkles size={16} className="text-yellow-400" />
          Skip Intro
        </button>
      )}

      {/* NEXT EPISODE PROMPT */}
      {showNextEpisodePrompt && (
        <div className="absolute bottom-32 right-8 z-30 glass-panel-heavy p-4 rounded-xl border border-gray-800 shadow-2xl max-w-xs animate-slide-up flex gap-3">
          <div className="w-16 h-16 bg-gray-900 rounded overflow-hidden relative flex-shrink-0">
            <img src={movie.backdrop} alt="Next Episode thumbnail" className="w-full h-full object-cover" />
            <div className="absolute inset-0 flex items-center justify-center bg-black/40">
              <SkipForward size={16} className="text-white" />
            </div>
          </div>
          <div className="flex flex-col justify-center">
            <span className="text-[10px] font-extrabold text-netflix tracking-wider uppercase">Up Next</span>
            <h5 className="text-xs font-bold text-white mt-0.5 truncate max-w-[140px]">Episode 2: Event Horizon</h5>
            <button 
              onClick={handleNextEpisodeAction}
              className="mt-2 text-left text-[11px] text-prime font-bold hover:underline flex items-center gap-1"
            >
              Play Now <SkipForward size={10} />
            </button>
          </div>
        </div>
      )}

      {/* WATCH PARTY SIDE DRAWER CHAT PANEL */}
      {showWatchParty && (
        <div className="absolute right-0 top-0 bottom-0 z-30 w-80 bg-black/95 border-l border-white/10 backdrop-blur-xl flex flex-col p-4 animate-scale-in">
          <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
            <div>
              <h3 className="font-bold text-white text-sm">Watch Party Chat</h3>
              <p className="text-[10px] text-gray-500">Party ID: 890-432-11 • 3 Active</p>
            </div>
            <button 
              onClick={() => setShowWatchParty(false)}
              className="p-1.5 hover:bg-white/10 text-gray-400 hover:text-white rounded-full transition"
            >
              <X size={16} />
            </button>
          </div>

          {/* Emoji Reaction Board */}
          <div className="flex justify-between items-center gap-2 mb-3 bg-white/5 p-2 rounded-lg border border-white/5">
            {['❤️', '🔥', '😂', '😮', '👏', '🍿'].map(emoji => (
              <button 
                key={emoji} 
                onClick={() => triggerEmoji(emoji)}
                className="text-xl hover:scale-125 transition transform"
              >
                {emoji}
              </button>
            ))}
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto flex flex-col gap-3 pr-1 text-xs no-scrollbar">
            {chatMessages.map((msg, i) => (
              <div key={i} className={`p-2.5 rounded-lg leading-relaxed ${msg.user === 'You' ? 'bg-purple-600/20 border-l-2 border-purple-500 text-white' : 'bg-white/5 text-gray-300'}`}>
                <div className="flex justify-between font-bold mb-0.5">
                  <span className={msg.user === 'You' ? 'text-purple-400' : 'text-prime'}>{msg.user}</span>
                  <span className="text-[9px] text-gray-500 font-normal">{msg.time}</span>
                </div>
                <p>{msg.text}</p>
              </div>
            ))}
          </div>

          {/* Form input */}
          <form onSubmit={handleSendChat} className="mt-4 flex gap-2">
            <input
              type="text"
              placeholder="Send message to party..."
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-500"
            />
            <button 
              type="submit"
              className="p-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition"
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      )}

      {/* BOTTOM CONTROLLER PANEL BAR */}
      <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black via-black/85 to-transparent flex flex-col gap-4 z-20">
        
        {/* Timeline Slider */}
        <div className="flex items-center gap-3 w-full">
          <span className="text-xs text-gray-400 font-bold font-mono">{formatTime(currentTime)}</span>
          <input
            type="range"
            min={0}
            max={duration || 100}
            value={currentTime}
            onChange={handleSeek}
            className="flex-1 h-1 bg-gray-800 rounded-lg cursor-pointer accent-netflix transition-all duration-300 hover:h-1.5"
          />
          <span className="text-xs text-gray-400 font-bold font-mono">{formatTime(duration)}</span>
        </div>

        {/* Buttons Row Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-5">
            {/* Play/Pause Button */}
            <button onClick={togglePlay} className="text-white hover:text-netflix transition transform active:scale-90">
              {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
            </button>

            {/* Skip 10s back */}
            <button onClick={() => handleSkip(-10)} className="text-gray-300 hover:text-white transition">
              <RotateCcw size={20} />
            </button>

            {/* Skip 10s forward */}
            <button onClick={() => handleSkip(10)} className="text-gray-300 hover:text-white transition">
              <RotateCw size={20} />
            </button>

            {/* Volume controls */}
            <div className="flex items-center gap-2 group/volume">
              <button onClick={toggleMute} className="text-gray-300 hover:text-white transition">
                {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="w-16 md:w-24 h-1 bg-gray-800 rounded-lg cursor-pointer accent-white transition-opacity group-hover/volume:opacity-100"
              />
            </div>
          </div>

          <div className="flex items-center gap-5">
            {/* PiP Mock/Trigger */}
            <button 
              onClick={async () => {
                if (videoRef.current) {
                  try {
                    await videoRef.current.requestPictureInPicture();
                  } catch (e) {
                    alert('Picture in Picture is not supported or active for this stream.');
                  }
                }
              }}
              className="text-gray-300 hover:text-white transition hidden md:block" 
              title="Picture in Picture"
            >
              <Tv size={20} />
            </button>

            {/* Quality and Subtitles Settings panel trigger */}
            <div className="relative">
              <button 
                onClick={() => setShowSettings(!showSettings)}
                className={`text-gray-300 hover:text-white transition ${showSettings ? 'text-netflix' : ''}`}
                title="Playback Settings"
              >
                <Settings size={20} />
              </button>

              {showSettings && (
                <div className="absolute bottom-10 right-0 w-64 glass-panel-heavy rounded-xl p-4 shadow-2xl border border-gray-800 animate-slide-up text-xs z-50 text-left text-gray-300">
                  <div className="flex items-center justify-between pb-2 border-b border-gray-800 mb-3">
                    <span className="font-bold text-white text-sm">Settings</span>
                    <button onClick={() => setShowSettings(false)} className="text-gray-500 hover:text-white">✕</button>
                  </div>
                  
                  {/* Quality Settings */}
                  <div className="mb-3">
                    <span className="text-[10px] text-gray-500 font-bold block mb-1">QUALITY</span>
                    <div className="flex flex-wrap gap-1.5">
                      {['480p', '720p', '1080p', '4K (UHD)'].map(q => (
                        <button 
                          key={q} 
                          onClick={() => setQuality(q)}
                          className={`px-2 py-1 rounded border text-[10px] ${
                            quality === q 
                              ? 'bg-netflix border-netflix text-white font-bold' 
                              : 'bg-white/5 border-gray-800 hover:bg-white/10'
                          }`}
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Playback speed */}
                  <div className="mb-3">
                    <span className="text-[10px] text-gray-500 font-bold block mb-1">PLAYBACK SPEED</span>
                    <div className="flex gap-1.5">
                      {[0.5, 1, 1.5, 2].map(speed => (
                        <button 
                          key={speed} 
                          onClick={() => changeSpeed(speed)}
                          className={`flex-1 py-1 rounded border text-[10px] ${
                            playbackSpeed === speed 
                              ? 'bg-netflix border-netflix text-white font-bold' 
                              : 'bg-white/5 border-gray-800 hover:bg-white/10'
                          }`}
                        >
                          {speed}x
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Audio Languages */}
                  <div className="mb-3">
                    <span className="text-[10px] text-gray-500 font-bold block mb-1">AUDIO TRACK</span>
                    <div className="flex gap-1.5">
                      {['English', 'Telugu'].map(lang => (
                        <button 
                          key={lang} 
                          onClick={() => setAudioLang(lang)}
                          className={`flex-1 py-1 rounded border text-[10px] ${
                            audioLang === lang 
                              ? 'bg-netflix border-netflix text-white font-bold' 
                              : 'bg-white/5 border-gray-800 hover:bg-white/10'
                          }`}
                        >
                          {lang}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Subtitle Selector */}
                  <div>
                    <span className="text-[10px] text-gray-500 font-bold block mb-1">SUBTITLES</span>
                    <div className="flex gap-1.5">
                      {['Off', 'English'].map(sub => (
                        <button 
                          key={sub} 
                          onClick={() => setSubtitle(sub)}
                          className={`flex-1 py-1 rounded border text-[10px] ${
                            subtitle === sub 
                              ? 'bg-netflix border-netflix text-white font-bold' 
                              : 'bg-white/5 border-gray-800 hover:bg-white/10'
                          }`}
                        >
                          {sub}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Maximize controls */}
            <button onClick={toggleFullscreen} className="text-gray-300 hover:text-white transition">
              {isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default VideoPlayer;

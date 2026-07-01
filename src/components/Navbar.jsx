import React, { useState } from 'react';
import { 
  Home, Film, Tv, PlaySquare, Radio, Trophy, Baby, List, Heart, Download, 
  Search, Bell, User, LogOut, Sun, Moon, Shield, Settings, Menu, X 
} from 'lucide-react';

function Navbar({ 
  activeTab, 
  setActiveTab, 
  profile, 
  onLogout, 
  isSubscribed, 
  notifications, 
  markNotificationsAsRead,
  toggleTheme,
  themeMode 
}) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const navItems = [
    { name: 'Home', icon: Home },
    { name: 'Movies', icon: Film },
    { name: 'TV Shows', icon: Tv },
    { name: 'Web Series', icon: PlaySquare },
    { name: 'Live TV', icon: Radio },
    { name: 'Sports', icon: Trophy },
    { name: 'Kids', icon: Baby },
    { name: 'Watchlist', icon: Heart },
    { name: 'Downloads', icon: Download },
  ];

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <>
      {/* Top Header Navbar */}
      <header className="fixed top-0 left-0 w-full z-40 glass-panel h-16 flex items-center justify-between px-4 md:px-12 transition-all duration-300">
        <div className="flex items-center gap-8">
          {/* Logo */}
          <div 
            onClick={() => setActiveTab('Home')}
            className="flex items-center gap-2 cursor-pointer font-sans select-none"
          >
            <span className="text-2xl font-black bg-gradient-to-r from-netflix via-purple-600 to-prime bg-clip-text text-transparent tracking-tighter">
              AETHER
            </span>
            <span className="px-1.5 py-0.5 bg-netflix text-[10px] text-white font-bold rounded">STREAM</span>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.name;
              return (
                <button
                  key={item.name}
                  onClick={() => setActiveTab(item.name)}
                  className={`flex items-center gap-1.5 text-sm font-semibold transition py-1 relative ${
                    isActive 
                      ? 'text-netflix' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <Icon size={16} />
                  <span>{item.name}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-netflix rounded-full animate-pulse"></span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-4">
          {/* Search trigger */}
          <button 
            onClick={() => setActiveTab('Search')}
            className={`p-2 rounded-full hover:bg-white/10 transition ${activeTab === 'Search' ? 'text-netflix bg-white/5' : 'text-gray-300'}`}
          >
            <Search size={20} />
          </button>

          {/* Theme Mode Toggle */}
          <button 
            onClick={toggleTheme}
            className="p-2 text-gray-300 rounded-full hover:bg-white/10 transition"
            title={themeMode === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {themeMode === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Notifications Panel */}
          <div className="relative">
            <button 
              onClick={() => {
                setShowNotifications(!showNotifications);
                markNotificationsAsRead();
              }}
              className="p-2 text-gray-300 rounded-full hover:bg-white/10 transition relative"
            >
              <Bell size={20} />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-netflix rounded-full border border-black animate-pulse"></span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-3 w-80 glass-panel-heavy rounded-xl p-4 shadow-2xl border border-gray-800 animate-slide-up text-left">
                <div className="flex items-center justify-between pb-3 border-b border-gray-800">
                  <span className="font-bold text-white text-sm">Notifications</span>
                  {unreadCount > 0 && (
                    <span className="text-xs text-netflix font-semibold">{unreadCount} New</span>
                  )}
                </div>
                <div className="flex flex-col gap-3 mt-3 max-h-60 overflow-y-auto">
                  {notifications.map(n => (
                    <div key={n.id} className={`p-2.5 rounded-lg text-xs leading-relaxed transition ${n.read ? 'bg-white/5 text-gray-400' : 'bg-netflix/10 border-l-2 border-netflix text-gray-200'}`}>
                      <div className="flex justify-between font-semibold mb-1">
                        <span className="text-white">{n.title}</span>
                        <span className="text-[10px] text-gray-500 font-normal">{n.time}</span>
                      </div>
                      <p>{n.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Membership Badge (Adult profiles) */}
          {!profile?.isKids && (
            <button 
              onClick={() => setActiveTab('Subscription')}
              className={`hidden md:block px-3 py-1 rounded-full text-xs font-bold transition border ${
                isSubscribed 
                  ? 'border-green-500/40 text-green-400 bg-green-500/10' 
                  : 'border-netflix/40 text-netflix bg-netflix/10 hover:bg-netflix hover:text-white'
              }`}
            >
              {isSubscribed ? '👑 PREMIUM' : '⭐ UPGRADE'}
            </button>
          )}

          {/* Admin Tab link */}
          {!profile?.isKids && (
            <button 
              onClick={() => setActiveTab('Admin')}
              className={`p-2 rounded-full hover:bg-white/10 transition ${activeTab === 'Admin' ? 'text-netflix bg-white/5' : 'text-gray-300'}`}
              title="Admin Panel"
            >
              <Shield size={20} />
            </button>
          )}

          {/* User Profile Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2 p-1.5 rounded-full hover:bg-white/10 transition"
            >
              <img 
                src={profile?.avatar || 'https://api.dicebear.com/7.x/pixel-art/svg?seed=guest'} 
                alt="Avatar" 
                className="w-7 h-7 rounded-full border border-gray-700 object-cover"
              />
              <span className="hidden sm:inline text-xs font-bold">{profile?.name}</span>
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-3 w-48 glass-panel-heavy rounded-xl p-2 shadow-2xl border border-gray-800 animate-slide-up text-left text-sm">
                <div className="p-3 border-b border-gray-800">
                  <p className="font-bold truncate text-white">{profile?.name}</p>
                  <p className="text-[10px] text-gray-500 mt-0.5">{profile?.isKids ? 'Kids Account' : 'Standard Member'}</p>
                </div>
                <div className="py-1">
                  <button 
                    onClick={() => { setShowProfileMenu(false); onLogout(); }}
                    className="w-full text-left px-3 py-2 text-gray-300 hover:bg-white/10 hover:text-white rounded-lg transition flex items-center gap-2"
                  >
                    <User size={16} />
                    Switch Profile
                  </button>
                  <button 
                    onClick={() => { setShowProfileMenu(false); setActiveTab('Subscription'); }}
                    className="w-full text-left px-3 py-2 text-gray-300 hover:bg-white/10 hover:text-white rounded-lg transition flex items-center gap-2"
                  >
                    <Settings size={16} />
                    Account Settings
                  </button>
                  <button 
                    onClick={onLogout}
                    className="w-full text-left px-3 py-2 text-red-500 hover:bg-red-500/10 rounded-lg transition flex items-center gap-2"
                  >
                    <LogOut size={16} />
                    Log Out
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle button */}
          <button 
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="p-2 lg:hidden text-gray-300 rounded-full hover:bg-white/10 transition"
          >
            {showMobileMenu ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {showMobileMenu && (
        <div className="fixed inset-0 z-30 bg-black/95 backdrop-blur-xl lg:hidden animate-fade-in pt-20 px-6 flex flex-col gap-4">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.name;
            return (
              <button
                key={item.name}
                onClick={() => {
                  setActiveTab(item.name);
                  setShowMobileMenu(false);
                }}
                className={`flex items-center gap-3 text-lg font-bold p-3 rounded-xl transition ${
                  isActive 
                    ? 'bg-netflix text-white' 
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </button>
            );
          })}
          
          <div className="border-t border-gray-800 mt-4 pt-4 flex flex-col gap-4">
            {!profile?.isKids && (
              <button
                onClick={() => {
                  setActiveTab('Subscription');
                  setShowMobileMenu(false);
                }}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-netflix to-purple-600 text-white font-bold text-center"
              >
                {isSubscribed ? '👑 Subscribed (Premium)' : '⭐ Upgrade Membership'}
              </button>
            )}
            <button
              onClick={onLogout}
              className="w-full py-3 rounded-xl bg-white/5 border border-red-500/30 text-red-500 font-bold text-center"
            >
              Sign Out Profile
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;

import React, { useState } from 'react';
import { Shield, Lock, Trash2, Edit2, Plus, ArrowRight } from 'lucide-react';

function UserProfile({ profiles, onSelectProfile, themeMode }) {
  const [profileList, setProfileList] = useState(profiles);
  const [isEditing, setIsEditing] = useState(false);
  const [activePinLock, setActivePinLock] = useState(null); // profile object to lock
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);

  // Profile Customizer State
  const [showAddModal, setShowAddModal] = useState(false);
  const [newProfileName, setNewProfileName] = useState('');
  const [newProfileIsKids, setNewProfileIsKids] = useState(false);
  const [newProfilePin, setNewProfilePin] = useState('');

  const handleProfileClick = (profile) => {
    if (isEditing) {
      // Delete profile if in edit state
      if (profileList.length > 1) {
        setProfileList(profileList.filter(p => p.id !== profile.id));
      } else {
        alert('You must have at least one profile.');
      }
      return;
    }

    if (profile.pin) {
      setActivePinLock(profile);
      setPinInput('');
      setPinError(false);
    } else {
      onSelectProfile(profile);
    }
  };

  const handlePinKeyPress = (digit) => {
    if (pinInput.length >= 4) return;
    const nextPin = pinInput + digit;
    setPinInput(nextPin);
    setPinError(false);

    if (nextPin.length === 4) {
      if (nextPin === activePinLock.pin) {
        onSelectProfile(activePinLock);
        setActivePinLock(null);
      } else {
        setTimeout(() => {
          setPinInput('');
          setPinError(true);
        }, 300);
      }
    }
  };

  const handleAddProfile = (e) => {
    e.preventDefault();
    if (!newProfileName.trim()) return;
    const seed = Math.random().toString(36).substring(7);
    const newProfile = {
      id: `p${Date.now()}`,
      name: newProfileName,
      avatar: `https://api.dicebear.com/7.x/pixel-art/svg?seed=${seed}`,
      isKids: newProfileIsKids,
      pin: newProfilePin.trim()
    };
    setProfileList([...profileList, newProfile]);
    setShowAddModal(false);
    setNewProfileName('');
    setNewProfileIsKids(false);
    setNewProfilePin('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black flex items-center justify-center p-6 animate-fade-in font-sans">
      
      {/* PIN LOCK CODE SCREEN */}
      {activePinLock ? (
        <div className="max-w-xs w-full text-center glass-panel-heavy p-6 rounded-2xl border border-gray-800 shadow-2xl animate-scale-in">
          <Lock size={32} className="text-netflix mx-auto mb-3 animate-bounce" />
          <h2 className="text-xl font-bold text-white mb-1">Profile Protected</h2>
          <p className="text-xs text-gray-500 mb-6">Enter PIN for {activePinLock.name}</p>
          
          {/* PIN Indicators */}
          <div className="flex justify-center gap-4 mb-8">
            {[0, 1, 2, 3].map((_, i) => (
              <div 
                key={i} 
                className={`w-3.5 h-3.5 rounded-full border border-gray-600 transition-all ${
                  pinInput.length > i 
                    ? 'bg-netflix border-netflix scale-110' 
                    : pinError ? 'bg-red-500 border-red-500 animate-shake' : 'bg-transparent'
                }`}
              ></div>
            ))}
          </div>

          {pinError && <p className="text-xs text-red-500 font-bold mb-4">Invalid PIN. Try again.</p>}

          {/* Passcode numeric pad keyboard */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
              <button 
                key={num} 
                onClick={() => handlePinKeyPress(num.toString())}
                className="py-3 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold rounded-lg text-lg transition duration-150 active:scale-95"
              >
                {num}
              </button>
            ))}
            <button 
              onClick={() => { setPinInput(''); setPinError(false); }}
              className="py-3 bg-white/5 border border-white/10 hover:bg-red-600/10 text-red-500 font-bold rounded-lg text-xs transition flex items-center justify-center"
            >
              Clear
            </button>
            <button 
              onClick={() => handlePinKeyPress('0')}
              className="py-3 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold rounded-lg text-lg transition"
            >
              0
            </button>
            <button 
              onClick={() => setActivePinLock(null)}
              className="py-3 bg-white/5 border border-white/10 hover:bg-white/10 text-gray-400 font-bold rounded-lg text-xs transition"
            >
              Back
            </button>
          </div>
        </div>
      ) : (
        /* MAIN PROFILE SELECTOR GRID */
        <div className="text-center max-w-2xl w-full">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-3">
            Who is watching today?
          </h1>
          <p className="text-sm text-gray-500 mb-12">Select your streaming profile to access customized recommendation pipelines.</p>

          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
            {profileList.map(profile => (
              <div 
                key={profile.id}
                onClick={() => handleProfileClick(profile)}
                className="group flex flex-col items-center cursor-pointer select-none text-center"
              >
                <div className="relative aspect-square w-24 sm:w-28 md:w-32 rounded-xl overflow-hidden border-2 border-transparent group-hover:border-white transition-all duration-300 transform group-hover:scale-105 shadow-xl">
                  <img src={profile.avatar} alt={profile.name} className="w-full h-full object-cover" />
                  
                  {/* Lock badge overlay */}
                  {profile.pin && (
                    <div className="absolute top-2 right-2 bg-black/60 p-1.5 rounded-full text-white">
                      <Lock size={12} />
                    </div>
                  )}

                  {/* Kids badge overlay */}
                  {profile.isKids && (
                    <div className="absolute bottom-2 left-2 bg-netflix px-1.5 py-0.5 rounded text-[8px] font-bold text-white tracking-wider">
                      KIDS
                    </div>
                  )}

                  {/* Edit/Trash Icon during edit mode */}
                  {isEditing && (
                    <div className="absolute inset-0 bg-black/75 flex items-center justify-center text-red-500">
                      <Trash2 size={24} />
                    </div>
                  )}
                </div>
                <span className="text-sm md:text-base font-bold text-gray-400 mt-4 group-hover:text-white transition">
                  {profile.name}
                </span>
              </div>
            ))}

            {/* Add profile card button */}
            <div 
              onClick={() => setShowAddModal(true)}
              className="flex flex-col items-center cursor-pointer select-none text-center"
            >
              <div className="aspect-square w-24 sm:w-28 md:w-32 rounded-xl border border-dashed border-gray-700 hover:border-gray-500 hover:bg-white/5 transition duration-300 flex items-center justify-center text-gray-500 hover:text-white">
                <Plus size={32} />
              </div>
              <span className="text-sm md:text-base font-bold text-gray-500 mt-4 hover:text-white transition">
                Add Profile
              </span>
            </div>
          </div>

          {/* Manage Profiles controller toggle button */}
          <div className="mt-16">
            <button 
              onClick={() => setIsEditing(!isEditing)}
              className={`px-6 py-2 border font-bold text-xs md:text-sm tracking-widest uppercase transition-all duration-200 ${
                isEditing 
                  ? 'bg-netflix border-netflix text-white' 
                  : 'bg-transparent border-gray-700 text-gray-400 hover:border-gray-500 hover:text-white'
              }`}
            >
              {isEditing ? 'Done Editing' : 'Manage Profiles'}
            </button>
          </div>
        </div>
      )}

      {/* ADD PROFILE MODAL OVERLAY */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4">
          <form 
            onSubmit={handleAddProfile}
            className="w-full max-w-sm glass-panel-heavy p-6 rounded-2xl border border-gray-800 shadow-2xl animate-scale-in"
          >
            <h2 className="text-xl font-bold text-white mb-4">Create Profile</h2>
            
            <div className="flex flex-col gap-4 mb-6">
              <div>
                <label className="text-[10px] text-gray-500 font-extrabold uppercase block mb-1">PROFILE NAME</label>
                <input
                  type="text"
                  placeholder="e.g. Bobby"
                  required
                  value={newProfileName}
                  onChange={(e) => setNewProfileName(e.target.value)}
                  className="w-full bg-white/5 border border-gray-800 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-netflix"
                />
              </div>

              <div>
                <label className="text-[10px] text-gray-500 font-extrabold uppercase block mb-1">PROTECTION PIN (4-Digits Optional)</label>
                <input
                  type="password"
                  maxLength={4}
                  placeholder="e.g. 9988"
                  value={newProfilePin}
                  onChange={(e) => setNewProfilePin(e.target.value)}
                  className="w-full bg-white/5 border border-gray-800 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-netflix font-mono"
                />
              </div>

              <div className="flex items-center justify-between p-2 border border-gray-800/40 rounded-lg mt-1">
                <div>
                  <h4 className="text-xs font-bold text-white">Kids Mode theme</h4>
                  <p className="text-[9px] text-gray-500">Locks browsing into kids content filters.</p>
                </div>
                <input
                  type="checkbox"
                  checked={newProfileIsKids}
                  onChange={(e) => setNewProfileIsKids(e.target.checked)}
                  className="w-4 h-4 accent-netflix cursor-pointer"
                />
              </div>
            </div>

            <div className="flex gap-3 justify-end text-xs font-bold">
              <button 
                type="button" 
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 border border-gray-700 text-gray-400 hover:text-white rounded-lg transition"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="px-5 py-2 bg-netflix hover:bg-red-700 text-white rounded-lg transition flex items-center gap-1.5"
              >
                Save Profile <ArrowRight size={14} />
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}

export default UserProfile;

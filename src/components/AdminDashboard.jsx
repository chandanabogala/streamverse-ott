import React, { useState } from 'react';
import { 
  BarChart3, Film, Users, ShieldAlert, Plus, Trash2, ArrowUpRight, DollarSign, Upload, Check 
} from 'lucide-react';
import { mockAdminStats } from '../data/mockData';

function AdminDashboard({ movies, onAddMovie, onDeleteMovie, themeMode }) {
  const [activeTab, setActiveTab] = useState('analytics'); // analytics, content, users
  const [showAddForm, setShowAddForm] = useState(false);

  // Form Fields for new movie
  const [title, setTitle] = useState('');
  const [type, setType] = useState('movie');
  const [tagInput, setTagInput] = useState('New Releases');
  const [backdrop, setBackdrop] = useState('https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600');
  const [poster, setPoster] = useState('https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500');
  const [rating, setRating] = useState('8.5');
  const [year, setYear] = useState('2026');
  const [genres, setGenres] = useState('Action, Thriller');
  const [description, setDescription] = useState('A newly added cinematic masterpiece.');
  const [ageRating, setAgeRating] = useState('U/A 16+');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newMovie = {
      id: `m_custom_${Date.now()}`,
      title,
      type,
      tags: [tagInput],
      backdrop,
      poster,
      rating,
      match: '95%',
      runtime: '2h 05m',
      year,
      genres: genres.split(',').map(g => g.trim()),
      languages: ['English', 'Hindi'],
      subtitles: ['English'],
      ageRating,
      description,
      cast: [
        { name: 'John Doe', role: 'Lead Actor', image: 'https://api.dicebear.com/7.x/bottts/svg?seed=John' }
      ],
      crew: [
        { name: 'Jane Director', role: 'Director' }
      ]
    };

    onAddMovie(newMovie);
    setShowAddForm(false);
    
    // Clear inputs
    setTitle('');
    setDescription('');
    setGenres('Action, Thriller');
    alert(`"${title}" was added successfully to the catalog!`);
  };

  return (
    <div className="pt-24 px-4 md:px-12 min-h-screen pb-24 max-w-6xl mx-auto">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-900 pb-6 mb-8">
        <div>
          <h1 className="text-3xl font-black text-white tracking-wide">Admin Portal</h1>
          <p className="text-xs text-gray-500 mt-1">Manage global streaming catalogs, monitor revenue logs, and trace subscription models.</p>
        </div>

        <div className="flex bg-white/5 border border-gray-800 rounded-lg p-1 text-xs font-bold text-gray-400">
          <button 
            onClick={() => setActiveTab('analytics')}
            className={`px-4 py-2 rounded-md transition ${activeTab === 'analytics' ? 'bg-netflix text-white' : 'hover:text-white'}`}
          >
            Analytics Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('content')}
            className={`px-4 py-2 rounded-md transition ${activeTab === 'content' ? 'bg-netflix text-white' : 'hover:text-white'}`}
          >
            Content Catalog ({movies.length})
          </button>
        </div>
      </div>

      {/* VIEW 1: ANALYTICS DASHBOARD */}
      {activeTab === 'analytics' && (
        <div className="flex flex-col gap-8 animate-fade-in">
          
          {/* Analytics Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="glass-panel rounded-xl p-6 border border-gray-800">
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Active Streamers</span>
                <Users size={20} className="text-prime" />
              </div>
              <h3 className="text-3xl font-black text-white">{mockAdminStats.activeUsers}</h3>
              <p className="text-[10px] text-green-400 font-bold mt-2 flex items-center gap-0.5">
                <ArrowUpRight size={12} /> +8.4% weekly growth
              </p>
            </div>

            <div className="glass-panel rounded-xl p-6 border border-gray-800">
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Gross Revenues (MRR)</span>
                <DollarSign size={20} className="text-green-500" />
              </div>
              <h3 className="text-3xl font-black text-white">{mockAdminStats.monthlyRevenue}</h3>
              <p className="text-[10px] text-green-400 font-bold mt-2 flex items-center gap-0.5">
                <ArrowUpRight size={12} /> {mockAdminStats.revenueTrend}
              </p>
            </div>

            <div className="glass-panel rounded-xl p-6 border border-gray-800">
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Subscribed Members</span>
                <Film size={20} className="text-netflix" />
              </div>
              <h3 className="text-3xl font-black text-white">{mockAdminStats.totalSubscriptions}</h3>
              <p className="text-[10px] text-green-400 font-bold mt-2 flex items-center gap-0.5">
                <ArrowUpRight size={12} /> +15.2% YoY growth
              </p>
            </div>

          </div>

          {/* Detailed analysis lists */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
            
            {/* Top performing content list */}
            <div className="glass-panel rounded-xl p-6 border border-gray-800">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                <BarChart3 size={16} /> Top Streams
              </h3>
              <div className="flex flex-col gap-3">
                {mockAdminStats.topContent.map(content => (
                  <div key={content.title} className="flex justify-between items-center p-3 rounded-lg bg-white/5 border border-gray-800/40 text-xs">
                    <div>
                      <p className="font-bold text-white">{content.title}</p>
                      <span className="text-[10px] text-gray-500 uppercase font-semibold">{content.type}</span>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-netflix">{content.views} views</p>
                      <p className="text-[10px] text-gray-500">{content.watchTime} watched</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Distribution metrics */}
            <div className="glass-panel rounded-xl p-6 border border-gray-800 flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Plan Distribution Matrix</h3>
                <div className="flex flex-col gap-4 mt-6">
                  {mockAdminStats.subscriptionDistribution.map(dist => (
                    <div key={dist.name}>
                      <div className="flex justify-between text-xs text-gray-400 mb-1.5 font-semibold">
                        <span>{dist.name} Plan</span>
                        <span>{dist.value}%</span>
                      </div>
                      <div className="w-full bg-gray-900 h-2.5 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${
                            dist.name === 'Premium' 
                              ? 'bg-netflix' 
                              : dist.name === 'Family' ? 'bg-purple-600' : 'bg-prime'
                          }`}
                          style={{ width: `${dist.value}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-[10px] text-gray-500 border-t border-gray-900/60 pt-4 mt-6">
                Live stream analysis updates every 15 minutes.
              </div>
            </div>

          </div>

        </div>
      )}

      {/* VIEW 2: CONTENT CATALOG */}
      {activeTab === 'content' && (
        <div className="flex flex-col gap-6 animate-fade-in">
          
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Active Library Catalog</h3>
            <button 
              onClick={() => setShowAddForm(true)}
              className="flex items-center gap-1.5 px-4 py-2 bg-netflix hover:bg-red-700 text-white text-xs font-bold rounded-lg transition"
            >
              <Plus size={14} /> Add Content Title
            </button>
          </div>

          {/* Form Modal overlay for adding movie content */}
          {showAddForm && (
            <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4">
              <form 
                onSubmit={handleSubmit}
                className="w-full max-w-xl glass-panel-heavy p-6 rounded-2xl border border-gray-800 shadow-2xl animate-scale-in max-h-[90vh] overflow-y-auto"
              >
                <div className="flex items-center justify-between border-b border-gray-800 pb-3 mb-6">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <Upload size={18} /> Upload Title Metadata
                  </h3>
                  <button type="button" onClick={() => setShowAddForm(false)} className="text-gray-500 hover:text-white">✕</button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 text-xs">
                  <div>
                    <label className="text-[10px] text-gray-500 font-bold uppercase block mb-1">Title Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Inception Reloaded"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full bg-white/5 border border-gray-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-netflix"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] text-gray-500 font-bold uppercase block mb-1">Content Type</label>
                    <select
                      value={type}
                      onChange={(e) => setType(e.target.value)}
                      className="w-full bg-white/5 border border-gray-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-netflix cursor-pointer"
                    >
                      <option value="movie" className="bg-black">Movie</option>
                      <option value="series" className="bg-black">TV Series</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] text-gray-500 font-bold uppercase block mb-1">Main Tag</label>
                    <select
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      className="w-full bg-white/5 border border-gray-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-netflix cursor-pointer"
                    >
                      <option value="Trending Now" className="bg-black">Trending Now</option>
                      <option value="New Releases" className="bg-black">New Releases</option>
                      <option value="Top Picks For You" className="bg-black">Top Picks</option>
                      <option value="Regional Content" className="bg-black">Regional</option>
                      <option value="Web Series" className="bg-black">Web Series</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] text-gray-500 font-bold uppercase block mb-1">Age Rating</label>
                    <input
                      type="text"
                      placeholder="e.g. U/A 16+, A 18+"
                      value={ageRating}
                      onChange={(e) => setAgeRating(e.target.value)}
                      className="w-full bg-white/5 border border-gray-800 rounded-lg px-3 py-2 text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] text-gray-500 font-bold uppercase block mb-1">Rating Score</label>
                    <input
                      type="text"
                      placeholder="e.g. 9.1"
                      value={rating}
                      onChange={(e) => setRating(e.target.value)}
                      className="w-full bg-white/5 border border-gray-800 rounded-lg px-3 py-2 text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] text-gray-500 font-bold uppercase block mb-1">Release Year</label>
                    <input
                      type="text"
                      placeholder="e.g. 2026"
                      value={year}
                      onChange={(e) => setYear(e.target.value)}
                      className="w-full bg-white/5 border border-gray-800 rounded-lg px-3 py-2 text-white focus:outline-none"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="text-[10px] text-gray-500 font-bold uppercase block mb-1">Genres (Comma separated)</label>
                    <input
                      type="text"
                      placeholder="Action, Sci-Fi, Thriller"
                      value={genres}
                      onChange={(e) => setGenres(e.target.value)}
                      className="w-full bg-white/5 border border-gray-800 rounded-lg px-3 py-2 text-white focus:outline-none"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="text-[10px] text-gray-500 font-bold uppercase block mb-1">Cover Backdrop URL</label>
                    <input
                      type="text"
                      value={backdrop}
                      onChange={(e) => setBackdrop(e.target.value)}
                      className="w-full bg-white/5 border border-gray-800 rounded-lg px-3 py-2 text-white focus:outline-none"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="text-[10px] text-gray-500 font-bold uppercase block mb-1">Description</label>
                    <textarea
                      rows={3}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="w-full bg-white/5 border border-gray-800 rounded-lg p-3 text-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 font-bold text-xs">
                  <button 
                    type="button" 
                    onClick={() => setShowAddForm(false)}
                    className="px-4 py-2 border border-gray-700 text-gray-400 hover:text-white rounded-lg transition"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="px-5 py-2 bg-netflix hover:bg-red-700 text-white rounded-lg transition flex items-center gap-1.5"
                  >
                    Upload Catalog Item <Check size={14} />
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* List catalog table */}
          <div className="glass-panel rounded-xl overflow-hidden border border-gray-800">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-white/5 text-gray-400 uppercase tracking-widest text-[9px] font-bold border-b border-gray-900">
                  <tr>
                    <th className="p-4">Title Info</th>
                    <th className="p-4">Tags / Category</th>
                    <th className="p-4">Meta</th>
                    <th className="p-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-900/60">
                  {movies.map(movie => (
                    <tr key={movie.id} className="hover:bg-white/5 transition">
                      <td className="p-4 flex items-center gap-3">
                        <img src={movie.poster} alt={movie.title} className="w-9 h-12 object-cover rounded bg-gray-900" />
                        <div>
                          <p className="font-bold text-white text-sm">{movie.title}</p>
                          <span className="text-[10px] text-gray-500 font-semibold uppercase">{movie.type}</span>
                        </div>
                      </td>
                      <td className="p-4 font-semibold text-gray-300">
                        {movie.tags.join(', ')}
                      </td>
                      <td className="p-4 text-gray-400">
                        <p>{movie.year} • {movie.ageRating}</p>
                        <p className="text-[10px] text-netflix mt-0.5 font-bold">★ {movie.rating}</p>
                      </td>
                      <td className="p-4 text-center">
                        <button 
                          onClick={() => onDeleteMovie(movie.id)}
                          className="p-2 bg-red-600/10 border border-red-500/20 text-red-500 hover:bg-red-600 hover:text-white rounded-lg transition"
                          title="Delete Content"
                        >
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}

export default AdminDashboard;

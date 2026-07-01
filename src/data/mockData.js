// Mock Database for Aether Stream (OTT Streaming Platform)

export const mockProfiles = [
  { id: 'p1', name: 'Alex', avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=Alex', isKids: false, pin: '1234' },
  { id: 'p2', name: 'Sarah', avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=Sarah', isKids: false, pin: '' },
  { id: 'p3', name: 'Junior', avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=Junior', isKids: true, pin: '0000' }
];

export const mockMovies = [
  {
    id: 'm1',
    title: 'Shadow Chronicles: Aether Rising',
    type: 'movie',
    tags: ['Trending Now', 'Top Picks For You', 'Popular Movies'],
    backdrop: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=1600&auto=format&fit=crop&q=80',
    poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    rating: '9.3',
    match: '98%',
    runtime: '2h 14m',
    year: '2026',
    genres: ['Sci-Fi', 'Action', 'Thriller'],
    languages: ['English', 'Spanish', 'Telugu'],
    subtitles: ['English', 'Spanish', 'French', 'Hindi'],
    ageRating: 'U/A 16+',
    description: 'In a dystopian neon metropolis, a cybernetic operative discovers a dark secret about the synthetic energy grid powering the city, triggering an all-out rebellion against the ruling tech-oligarchy.',
    cast: [
      { name: 'Keanu Reeves', role: 'Kaelen Vance', image: 'https://api.dicebear.com/7.x/bottts/svg?seed=Keanu' },
      { name: 'Florence Pugh', role: 'Dr. Lyra Cross', image: 'https://api.dicebear.com/7.x/bottts/svg?seed=Florence' },
      { name: 'Idris Elba', role: 'Commander Jaxon', image: 'https://api.dicebear.com/7.x/bottts/svg?seed=Idris' }
    ],
    crew: [
      { name: 'Denis Villeneuve', role: 'Director' },
      { name: 'Hans Zimmer', role: 'Music Composer' }
    ],
    reviews: [
      { author: 'CineCritic', rating: 5, text: 'A visual masterpiece with a pulsating soundtrack. Aether Rising redefines modern sci-fi.' },
      { author: 'MovieMogul', rating: 4, text: 'Amazing action sequences, though the plot drags slightly in the middle. Keanu is stellar.' }
    ]
  },
  {
    id: 'm2',
    title: 'Echoes of the Arena',
    type: 'movie',
    tags: ['Trending Now', 'New Releases'],
    backdrop: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=1600&auto=format&fit=crop&q=80',
    poster: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=500&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    rating: '8.7',
    match: '95%',
    runtime: '1h 58m',
    year: '2025',
    genres: ['Drama', 'History', 'Action'],
    languages: ['English', 'Italian', 'Tamil'],
    subtitles: ['English', 'Italian', 'German'],
    ageRating: 'A 18+',
    description: 'An ancient gladiator fights not just for survival in the colosseum, but to uncover the political betrayal that destroyed his family and legacy.',
    cast: [
      { name: 'Pedro Pascal', role: 'Decimus', image: 'https://api.dicebear.com/7.x/bottts/svg?seed=Pedro' },
      { name: 'Paul Mescal', role: 'Lucius', image: 'https://api.dicebear.com/7.x/bottts/svg?seed=Paul' }
    ],
    crew: [
      { name: 'Ridley Scott', role: 'Director' }
    ],
    reviews: [
      { author: 'RomanChronicle', rating: 4.5, text: 'Brutal, bloody, and beautiful. Ridley Scott returns to form.' }
    ]
  },
  {
    id: 'm3',
    title: 'Arjun: The Warrior King',
    type: 'movie',
    tags: ['Regional Content', 'Top Picks For You', 'Popular Movies'],
    backdrop: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1600&auto=format&fit=crop&q=80',
    poster: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    rating: '9.5',
    match: '99%',
    runtime: '2h 45m',
    year: '2026',
    genres: ['Epic Action', 'Drama'],
    languages: ['Telugu', 'Tamil', 'Hindi', 'English'],
    subtitles: ['English', 'Hindi'],
    ageRating: 'U/A 13+',
    description: 'A spectacular historical epic chronicling the rise of a visionary prince who unites warring factions to defend the kingdom from an invading empire. Deeply inspired by classic Tollywood blockbusters.',
    cast: [
      { name: 'Ram Charan', role: 'Arjun Dev', image: 'https://api.dicebear.com/7.x/bottts/svg?seed=Ram' },
      { name: 'Jr NTR', role: 'Bheema', image: 'https://api.dicebear.com/7.x/bottts/svg?seed=NTR' },
      { name: 'Alia Bhatt', role: 'Sita', image: 'https://api.dicebear.com/7.x/bottts/svg?seed=Alia' }
    ],
    crew: [
      { name: 'S.S. Rajamouli', role: 'Director' },
      { name: 'M. M. Keeravani', role: 'Music Composer' }
    ],
    reviews: [
      { author: 'TollywoodTalkies', rating: 5, text: 'An absolute riot! The action scenes are legendary. Rajamouli creates magic once again.' }
    ]
  },
  {
    id: 's1',
    title: 'Neon Odyssey',
    type: 'series',
    tags: ['Trending Now', 'Web Series', 'Top Picks For You'],
    backdrop: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1600&auto=format&fit=crop&q=80',
    poster: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=500&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    rating: '9.1',
    match: '96%',
    seasons: '2 Seasons',
    year: '2025',
    genres: ['Sci-Fi', 'Mystery', 'Adventure'],
    languages: ['English', 'Telugu'],
    subtitles: ['English', 'Spanish'],
    ageRating: 'U/A 16+',
    description: 'A group of space scavengers stumbles upon a derelict alien structure containing a portal that leads across time and space, sparking a chase across the galaxy.',
    cast: [
      { name: 'Zendaya', role: 'Vesper', image: 'https://api.dicebear.com/7.x/bottts/svg?seed=Zendaya' },
      { name: 'Timothée Chalamet', role: 'Cyrus', image: 'https://api.dicebear.com/7.x/bottts/svg?seed=Timothee' }
    ],
    crew: [
      { name: 'Jonathan Nolan', role: 'Showrunner' }
    ],
    episodes: [
      {
        season: 1,
        list: [
          { episodeNumber: 1, title: 'The Derelict Signal', runtime: '52m', summary: 'Vesper and the crew receive a mysterious beacon originating from an unmapped coordinates sector.', videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4' },
          { episodeNumber: 2, title: 'Event Horizon', runtime: '48m', summary: 'The crew enters the portal and finds themselves in a bizarre mirror galaxy.', videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4' },
          { episodeNumber: 3, title: 'Paradox Loop', runtime: '55m', summary: 'A malfunctioning temporal core traps the scavengers in an infinite time loop.', videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4' }
        ]
      },
      {
        season: 2,
        list: [
          { episodeNumber: 1, title: 'Aether Rebirth', runtime: '60m', summary: 'With their ship damaged, the survivors seek refuge on a mechanical planet.', videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4' }
        ]
      }
    ]
  },
  {
    id: 'm4',
    title: 'Super Paws: Cosmic Rescue',
    type: 'movie',
    tags: ['Kids', 'New Releases'],
    backdrop: 'https://images.unsplash.com/photo-1560942485-b2a11cc13456?w=1600&auto=format&fit=crop&q=80',
    poster: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=500&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    rating: '7.9',
    match: '92%',
    runtime: '1h 22m',
    year: '2026',
    genres: ['Animation', 'Kids', 'Comedy'],
    languages: ['English', 'Spanish', 'Hindi', 'Telugu'],
    subtitles: ['English', 'Spanish'],
    ageRating: 'G (General)',
    description: 'When a glowing meteor crashes into their city, a pack of heroic pups gain spectacular cosmic superpowers and must band together to save their town from a rogue robot.',
    cast: [
      { name: 'Tara Strong', role: 'Sparky (Voice)', image: 'https://api.dicebear.com/7.x/bottts/svg?seed=Sparky' },
      { name: 'Grey DeLisle', role: 'Luna (Voice)', image: 'https://api.dicebear.com/7.x/bottts/svg?seed=Luna' }
    ],
    crew: [
      { name: 'Chris Renaud', role: 'Director' }
    ],
    reviews: [
      { author: 'ParentGuide', rating: 5, text: 'Perfect for children. Colorful, engaging, with a nice message about teamwork.' }
    ]
  },
  {
    id: 'm5',
    title: 'Rise of the Dynasty',
    type: 'series',
    tags: ['Web Series', 'Regional Content'],
    backdrop: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=1600&auto=format&fit=crop&q=80',
    poster: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    rating: '8.9',
    match: '94%',
    seasons: '1 Season',
    year: '2026',
    genres: ['Political Drama', 'Thriller'],
    languages: ['Telugu', 'Hindi'],
    subtitles: ['English'],
    ageRating: 'U/A 16+',
    description: 'A gritty, intense political thriller detailing the struggle for power in a wealthy Southern state, where the sudden demise of a party leader leaves a power vacuum.',
    cast: [
      { name: 'Nandamuri Balakrishna', role: 'Raja Sekhar', image: 'https://api.dicebear.com/7.x/bottts/svg?seed=NBK' },
      { name: 'Rana Daggubati', role: 'Devansh', image: 'https://api.dicebear.com/7.x/bottts/svg?seed=Rana' }
    ],
    crew: [
      { name: 'Trivikram Srinivas', role: 'Director' }
    ],
    episodes: [
      {
        season: 1,
        list: [
          { episodeNumber: 1, title: 'The Succession Game', runtime: '48m', summary: 'The party gathers to choose a successor, triggering plotting behind closed doors.', videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4' },
          { episodeNumber: 2, title: 'Alliance of Blood', runtime: '51m', summary: 'Raja Sekhar makes an unexpected pact with an arch-rival.', videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4' }
        ]
      }
    ]
  },
  {
    id: 'm6',
    title: 'Wild Secrets of Patagonia',
    type: 'movie',
    tags: ['Documentaries', 'Top Picks For You'],
    backdrop: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600&auto=format&fit=crop&q=80',
    poster: 'https://images.unsplash.com/photo-1500485035595-cbe6f645feb1?w=500&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    rating: '9.0',
    match: '91%',
    runtime: '1h 35m',
    year: '2024',
    genres: ['Documentary', 'Nature'],
    languages: ['English', 'French'],
    subtitles: ['English', 'German', 'Telugu'],
    ageRating: 'U',
    description: 'An awe-inspiring journey through the breathtaking glaciers, hidden forests, and unique wildlife of Patagonia, filmed with state-of-the-art cinematic lenses.',
    cast: [
      { name: 'David Attenborough', role: 'Narrator', image: 'https://api.dicebear.com/7.x/bottts/svg?seed=David' }
    ],
    crew: [
      { name: 'Alastair Fothergill', role: 'Director' }
    ]
  }
];

export const mockLiveTV = [
  {
    id: 'ch1',
    name: 'Aether News HD',
    logo: '📺',
    nowPlaying: 'Global Update: Climate Agreement Signed',
    viewers: '240k',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    category: 'News'
  },
  {
    id: 'ch2',
    name: 'CineGlow Action',
    logo: '🎬',
    nowPlaying: 'Mad Max: Fury Road (Continuous)',
    viewers: '1.2M',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    category: 'Movies'
  },
  {
    id: 'ch3',
    name: 'Vortex Sports Live',
    logo: '⚽',
    nowPlaying: 'Copa America: Argentina vs Brazil Match Build-Up',
    viewers: '4.5M',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    category: 'Sports'
  }
];

export const mockSports = [
  {
    id: 'sp1',
    title: 'Formula 1: Monaco Grand Prix - Main Race',
    status: 'LIVE',
    sport: 'Motorsport',
    subTitle: 'Laps 48/78 - Leclerc leading',
    backdrop: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1600&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    score: '1. Leclerc | 2. Hamilton (+1.4s) | 3. Verstappen (+3.2s)'
  },
  {
    id: 'sp2',
    title: 'T20 Cricket World Cup: India vs Pakistan',
    status: 'LIVE',
    sport: 'Cricket',
    subTitle: 'Super Eight Group Match',
    backdrop: 'https://images.unsplash.com/photo-1531415080290-b9b682e5b218?w=1600&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    score: 'PAK 152/8 (20) | IND 138/4 (16.2 Ov) - Need 15 runs in 22 balls'
  },
  {
    id: 'sp3',
    title: 'UEFA Champions League Final: Real Madrid vs Man City',
    status: 'UPCOMING',
    sport: 'Football',
    subTitle: 'Starts Tonight 12:30 AM',
    backdrop: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=1600&auto=format&fit=crop&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    score: 'Countdown: 04h 32m'
  }
];

export const mockSubscriptionPlans = [
  {
    id: 'sub1',
    name: 'Free',
    priceMonthly: '0',
    priceAnnual: '0',
    features: [
      { name: 'Ad-Supported Streaming', available: true },
      { name: 'Access to selected movies/shows', available: true },
      { name: 'HD Streaming (720p)', available: false },
      { name: 'Ultra HD (4K + HDR)', available: false },
      { name: 'Watch on 1 Screen at a time', available: true },
      { name: 'Offline Downloads', available: false },
      { name: 'Watch Parties', available: false },
    ]
  },
  {
    id: 'sub2',
    name: 'Student',
    priceMonthly: '2.99',
    priceAnnual: '24.99',
    features: [
      { name: 'Ad-Free Streaming', available: true },
      { name: 'Full Access to All Content', available: true },
      { name: 'HD Streaming (1080p)', available: true },
      { name: 'Ultra HD (4K + HDR)', available: false },
      { name: 'Watch on 1 Screen at a time', available: true },
      { name: 'Offline Downloads', available: true },
      { name: 'Watch Parties', available: true },
    ]
  },
  {
    id: 'sub3',
    name: 'Premium (Recommended)',
    priceMonthly: '6.99',
    priceAnnual: '59.99',
    popular: true,
    features: [
      { name: 'Ad-Free Streaming', available: true },
      { name: 'Full Access to All Content', available: true },
      { name: 'Ultra HD (4K + HDR)', available: true },
      { name: 'Dolby Atmos Audio', available: true },
      { name: 'Watch on 2 Screens simultaneously', available: true },
      { name: 'Offline Downloads', available: true },
      { name: 'Watch Parties', available: true },
    ]
  },
  {
    id: 'sub4',
    name: 'Family',
    priceMonthly: '9.99',
    priceAnnual: '89.99',
    features: [
      { name: 'Ad-Free Streaming', available: true },
      { name: 'Full Access to All Content', available: true },
      { name: 'Ultra HD (4K + HDR)', available: true },
      { name: 'Dolby Atmos Audio', available: true },
      { name: 'Watch on 5 Screens simultaneously', available: true },
      { name: 'Offline Downloads', available: true },
      { name: 'Watch Parties + Shared Accounts', available: true },
    ]
  }
];

export const mockAdminStats = {
  activeUsers: '1,248,390',
  monthlyRevenue: '$8,495,200',
  revenueTrend: '+12.4% vs last month',
  totalSubscriptions: '489,200',
  subscriptionDistribution: [
    { name: 'Free', value: 45 },
    { name: 'Student', value: 15 },
    { name: 'Premium', value: 30 },
    { name: 'Family', value: 10 }
  ],
  topContent: [
    { title: 'Shadow Chronicles: Aether Rising', type: 'Movie', views: '2.4M', watchTime: '4.8M hours' },
    { title: 'Arjun: The Warrior King', type: 'Movie', views: '1.8M', watchTime: '4.9M hours' },
    { title: 'Neon Odyssey', type: 'Series', views: '1.5M', watchTime: '3.0M hours' }
  ]
};

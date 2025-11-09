export interface Game {
  id: string
  title: string
  developer: string
  publisher: string
  price: number
  originalPrice?: number
  discount?: number
  rating: number
  reviewCount: number
  description: string
  longDescription: string
  genre: string[]
  tags: string[]
  releaseDate: string
  images: {
    cover: string
    screenshots: string[]
  }
  systemRequirements: {
    minimum: {
      os: string
      processor: string
      memory: string
      graphics: string
      storage: string
    }
    recommended: {
      os: string
      processor: string
      memory: string
      graphics: string
      storage: string
    }
  }
  featured?: boolean
  trending?: boolean
}

export const games: Game[] = [
  {
    id: '1',
    title: 'Cyber Legends',
    developer: 'Neon Studios',
    publisher: 'VGHUB Games',
    price: 29.99,
    originalPrice: 49.99,
    discount: 40,
    rating: 4.8,
    reviewCount: 1245,
    description: 'An action-packed cyberpunk adventure in a neon-lit future.',
    longDescription: 'Cyber Legends is an immersive action RPG set in a dystopian cyberpunk world. Navigate through neon-lit streets, hack into corporate systems, and fight against oppressive regimes. With stunning visuals and an engaging storyline, this game will keep you on the edge of your seat.',
    genre: ['Action', 'RPG', 'Adventure'],
    tags: ['Cyberpunk', 'Single Player', 'Story Rich'],
    releaseDate: '2024-01-15',
    images: {
      cover: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=600&fit=crop',
      screenshots: [
        'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1920&h=1080&fit=crop',
        'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1920&h=1080&fit=crop',
        'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1920&h=1080&fit=crop',
      ],
    },
    systemRequirements: {
      minimum: {
        os: 'Windows 10',
        processor: 'Intel Core i5-8400',
        memory: '8 GB RAM',
        graphics: 'NVIDIA GTX 1060',
        storage: '50 GB',
      },
      recommended: {
        os: 'Windows 11',
        processor: 'Intel Core i7-10700K',
        memory: '16 GB RAM',
        graphics: 'NVIDIA RTX 3070',
        storage: '50 GB SSD',
      },
    },
    featured: true,
    trending: true,
  },
  {
    id: '2',
    title: 'Mystic Realms',
    developer: 'Fantasy Forge',
    publisher: 'VGHUB Games',
    price: 39.99,
    rating: 4.6,
    reviewCount: 892,
    description: 'Embark on an epic fantasy journey through magical realms.',
    longDescription: 'Mystic Realms is a fantasy RPG that takes you on an unforgettable journey through enchanted lands. Master powerful spells, forge alliances, and battle legendary creatures in this open-world adventure.',
    genre: ['RPG', 'Fantasy', 'Adventure'],
    tags: ['Open World', 'Magic', 'Multiplayer'],
    releaseDate: '2024-02-20',
    images: {
      cover: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=600&fit=crop',
      screenshots: [
        'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=1920&h=1080&fit=crop',
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1920&h=1080&fit=crop',
      ],
    },
    systemRequirements: {
      minimum: {
        os: 'Windows 10',
        processor: 'Intel Core i5-9400',
        memory: '8 GB RAM',
        graphics: 'NVIDIA GTX 1660',
        storage: '60 GB',
      },
      recommended: {
        os: 'Windows 11',
        processor: 'Intel Core i7-11700K',
        memory: '16 GB RAM',
        graphics: 'NVIDIA RTX 3060',
        storage: '60 GB SSD',
      },
    },
    featured: true,
    trending: true,
  },
  {
    id: '3',
    title: 'Racing Thunder',
    developer: 'Speed Dynamics',
    publisher: 'VGHUB Games',
    price: 24.99,
    originalPrice: 34.99,
    discount: 29,
    rating: 4.5,
    reviewCount: 567,
    description: 'High-speed racing action with stunning graphics.',
    longDescription: 'Racing Thunder delivers heart-pounding racing action with realistic physics and stunning visuals. Compete in tournaments, customize your vehicles, and race across diverse tracks around the world.',
    genre: ['Racing', 'Sports', 'Simulation'],
    tags: ['Multiplayer', 'Racing', 'Competitive'],
    releaseDate: '2024-03-10',
    images: {
      cover: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=600&fit=crop',
      screenshots: [
        'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1920&h=1080&fit=crop',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&h=1080&fit=crop',
      ],
    },
    systemRequirements: {
      minimum: {
        os: 'Windows 10',
        processor: 'Intel Core i5-8400',
        memory: '8 GB RAM',
        graphics: 'NVIDIA GTX 1050 Ti',
        storage: '40 GB',
      },
      recommended: {
        os: 'Windows 11',
        processor: 'Intel Core i7-10700K',
        memory: '16 GB RAM',
        graphics: 'NVIDIA RTX 3060',
        storage: '40 GB SSD',
      },
    },
    trending: true,
  },
  {
    id: '4',
    title: 'Space Odyssey',
    developer: 'Cosmic Games',
    publisher: 'VGHUB Games',
    price: 34.99,
    rating: 4.7,
    reviewCount: 1103,
    description: 'Explore the vast universe in this space exploration epic.',
    longDescription: 'Space Odyssey is a space exploration game that lets you pilot your own starship, discover new planets, trade resources, and engage in epic space battles. The universe is yours to explore!',
    genre: ['Simulation', 'Space', 'Adventure'],
    tags: ['Open World', 'Space', 'Exploration'],
    releaseDate: '2024-01-30',
    images: {
      cover: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=800&h=600&fit=crop',
      screenshots: [
        'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=1920&h=1080&fit=crop',
        'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1920&h=1080&fit=crop',
      ],
    },
    systemRequirements: {
      minimum: {
        os: 'Windows 10',
        processor: 'Intel Core i5-9400',
        memory: '8 GB RAM',
        graphics: 'NVIDIA GTX 1060',
        storage: '45 GB',
      },
      recommended: {
        os: 'Windows 11',
        processor: 'Intel Core i7-11700K',
        memory: '16 GB RAM',
        graphics: 'NVIDIA RTX 3070',
        storage: '45 GB SSD',
      },
    },
    featured: true,
  },
  {
    id: '5',
    title: 'Zombie Survival',
    developer: 'Horror Studios',
    publisher: 'VGHUB Games',
    price: 19.99,
    originalPrice: 29.99,
    discount: 33,
    rating: 4.4,
    reviewCount: 743,
    description: 'Survive the zombie apocalypse in this intense survival game.',
    longDescription: 'Zombie Survival puts you in the middle of a zombie apocalypse. Scavenge for resources, build fortifications, and fight hordes of undead in this intense survival horror experience.',
    genre: ['Survival', 'Horror', 'Action'],
    tags: ['Zombies', 'Survival', 'Horror'],
    releaseDate: '2024-02-15',
    images: {
      cover: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=600&fit=crop',
      screenshots: [
        'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=1920&h=1080&fit=crop',
      ],
    },
    systemRequirements: {
      minimum: {
        os: 'Windows 10',
        processor: 'Intel Core i5-8400',
        memory: '8 GB RAM',
        graphics: 'NVIDIA GTX 1050',
        storage: '30 GB',
      },
      recommended: {
        os: 'Windows 11',
        processor: 'Intel Core i7-10700K',
        memory: '16 GB RAM',
        graphics: 'NVIDIA RTX 3060',
        storage: '30 GB SSD',
      },
    },
  },
  {
    id: '6',
    title: 'Puzzle Master',
    developer: 'Brain Games',
    publisher: 'VGHUB Games',
    price: 9.99,
    rating: 4.3,
    reviewCount: 456,
    description: 'Challenge your mind with hundreds of puzzles.',
    longDescription: 'Puzzle Master offers hundreds of challenging puzzles that will test your logic and problem-solving skills. From simple brain teasers to complex challenges, there\'s something for everyone.',
    genre: ['Puzzle', 'Casual', 'Indie'],
    tags: ['Puzzle', 'Casual', 'Brain Training'],
    releaseDate: '2024-03-01',
    images: {
      cover: 'https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=800&h=600&fit=crop',
      screenshots: [
        'https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=1920&h=1080&fit=crop',
      ],
    },
    systemRequirements: {
      minimum: {
        os: 'Windows 10',
        processor: 'Intel Core i3-8100',
        memory: '4 GB RAM',
        graphics: 'Integrated Graphics',
        storage: '5 GB',
      },
      recommended: {
        os: 'Windows 11',
        processor: 'Intel Core i5-8400',
        memory: '8 GB RAM',
        graphics: 'NVIDIA GTX 1050',
        storage: '5 GB SSD',
      },
    },
  },
]

export const categories = [
  'All Games',
  'Action',
  'Adventure',
  'RPG',
  'Racing',
  'Simulation',
  'Sports',
  'Horror',
  'Puzzle',
  'Fantasy',
  'Space',
  'Indie',
]

export function getGameById(id: string): Game | undefined {
  return games.find(game => game.id === id)
}

export function getFeaturedGames(): Game[] {
  return games.filter(game => game.featured)
}

export function getTrendingGames(): Game[] {
  return games.filter(game => game.trending)
}

export function getGamesByGenre(genre: string): Game[] {
  if (genre === 'All Games') return games
  return games.filter(game => game.genre.includes(genre))
}


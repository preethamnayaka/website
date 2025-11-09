# VGHUB - Game Publishing Platform

A modern game and app publishing platform inspired by Epic Games, built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- 🎮 **Game Storefront** - Browse and discover games with advanced filtering and search
- 🛒 **Shopping Cart** - Add games to cart and checkout
- 📚 **Game Library** - Manage your purchased games
- ⭐ **Reviews & Ratings** - Read and write reviews for games
- 👤 **User Authentication** - Sign up, sign in, and manage your account
- 🎨 **Epic Games-inspired Design** - Modern, dark theme with smooth animations

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
/
├── app/                    # Next.js app directory
│   ├── (auth)/            # Auth routes
│   ├── store/             # Store routes
│   ├── game/[id]/         # Game detail pages
│   ├── library/           # User library
│   ├── cart/              # Shopping cart
│   └── login/             # Authentication
├── components/            # React components
│   ├── GameCard.tsx
│   ├── Header.tsx
│   ├── Footer.tsx
│   └── ...
├── lib/                   # Utilities
│   ├── data.ts           # Game data
│   ├── store.ts          # Zustand state management
│   └── reviews.ts        # Reviews data
└── public/               # Static assets
```

## Technologies Used

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **Lucide React** - Icons

## Features in Detail

### Store
- Browse games by category
- Search functionality
- Filter by price, rating, genre
- Sort by popularity, price, date
- Grid and list view modes

### Game Details
- Large hero images
- Screenshot gallery
- System requirements
- Reviews and ratings
- Similar games recommendations

### Shopping Cart
- Add/remove items
- Quantity management
- Checkout flow
- Automatic library addition

### User Library
- View purchased games
- Search library
- Play button for owned games

## License

MIT


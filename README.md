# Real Estate Favorites App

A full-stack application for browsing and favoriting real estate properties. Built with Next.js (frontend) and Node.js/Express (backend).

## Features

-  Browse property listings with images, location, price, and details
-  Favorite/unfavorite properties per user
-  Simple user identification (no real authentication)
-  Persistent favorites storage (in-memory)
-  Modern UI with animations and loading states
-  Error handling and validation

## Tech Stack

### Frontend
- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **CSS Modules**

### Backend
- **Node.js**
- **Express**
- **TypeScript**
- **Vitest** (for testing)

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The backend will run on `http://localhost:4000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file (optional, defaults to `http://localhost:4000`):
```bash
NEXT_PUBLIC_API_URL=http://localhost:4000
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Properties
- `GET /api/properties` - Get all properties

### Favorites
- `GET /api/users/:userId/favorites` - Get user's favorite property IDs
- `POST /api/users/:userId/favorites` - Toggle favorite status
  - Body: `{ propertyId: string, isFavorite: boolean }`

## Testing

Run backend tests:
```bash
cd backend
npm test
```

## Project Structure

```
real-estate-favorites-app/
├── backend/
│   ├── src/
│   │   ├── data/
│   │   │   └── properties.ts      # Mock property data
│   │   ├── store/
│   │   │   ├── favoritesStore.ts  # In-memory favorites storage
│   │   │   └── favoritesStore.test.ts
│   │   └── index.ts               # Express server
│   ├── package.json
│   └── tsconfig.json
│
└── frontend/
    ├── src/
    │   ├── app/
    │   │   ├── page.tsx           # Main page
    │   │   ├── layout.tsx
    │   │   └── globals.css
    │   ├── components/
    │   │   ├── UserSelector.tsx
    │   │   ├── PropertyCard.tsx
    │   │   └── PropertyList.tsx
    │   ├── services/
    │   │   └── api.ts              # API client
    │   └── types/
    │       └── index.ts            # TypeScript types
    ├── package.json
    └── next.config.ts
```

## Usage

1. Start both backend and frontend servers
2. Open `http://localhost:3000` in your browser
3. Select a user from the dropdown (or enter a custom user ID)
4. Browse properties and click the heart icon to favorite/unfavorite
5. Each user has their own separate favorites list

## Design Decisions

- **In-memory storage**: Simple and sufficient for this assessment. In production, would use a database.
- **No real auth**: As per requirements, simple user ID selection for demo purposes.
- **Optimistic updates**: UI updates immediately, rolls back on error for better UX.
- **Component separation**: Clear separation of concerns with reusable components.
- **TypeScript**: Type safety across the stack.
- **CSS Modules**: Scoped styling without external dependencies.

## Future Improvements

- Add database persistence (PostgreSQL/MongoDB)
- Implement real authentication
- Add property search and filtering
- Add pagination for large property lists
- Add property detail pages
- Add more comprehensive error handling
- Add E2E tests with Playwright/Cypress
- Add loading skeletons instead of spinners
- Add toast notifications for actions


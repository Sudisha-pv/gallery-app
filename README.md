# React Photo Gallery Web App

A responsive photo gallery application built with React, featuring photo fetching from Pexels API, search filtering by author name, and favorites management with localStorage persistence.

## Features

- ✅ Fetch 30 photos from Pexels API
- ✅ Responsive grid layout (1/2/4 columns)
- ✅ Search photos by author name
- ✅ Mark photos as favorites (persists across page refreshes)
- ✅ useReducer for state management
- ✅ Custom hook for API fetching
- ✅ Performance optimized with useMemo and useCallback
- ✅ Tailwind CSS styling

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Install Tailwind CSS:**
   ```bash
   npm install -D tailwindcss postcss autoprefixer
   ```

3. **Get Pexels API Key:**
   - Visit [https://www.pexels.com/api/](https://www.pexels.com/api/)
   - Sign up for a free account
   - Get your API key

4. **Configure API Key:**
   - Copy `.env.example` to `.env`
   - Add your Pexels API key:
     ```
     VITE_PEXELS_API_KEY=your_api_key_here
     ```

5. **Run the development server:**
   ```bash
   npm run dev
   ```

6. **Open in browser:**
   - Navigate to `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   ├── PhotoCard.jsx      # Individual photo card with favorite button
│   ├── SearchBar.jsx      # Search input component
│   └── Gallery.jsx        # Main gallery with grid layout
├── hooks/
│   └── useFetchPhotos.js  # Custom hook for API fetching
├── reducer/
│   └── favoriteReducer.js # Reducer for favorites management
└── App.jsx                # Root component with useReducer
```

## Technologies Used

- React 18+
- Vite
- Tailwind CSS
- Pexels API
- localStorage for persistence

## Requirements Met

✅ Functional components only  
✅ React hooks (useState, useEffect, useReducer, useMemo, useCallback)  
✅ Custom hook for API  
✅ No external UI libraries  
✅ Responsive design  
✅ Performance optimized

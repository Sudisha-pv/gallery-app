# Screen Recording Answers

## Question 1: Show the app working

**Answer:**
"My React Photo Gallery app fetches 30 photos from the Picsum Photos API. The search bar filters photos by photographer name in real-time with case-insensitive matching. When I click the heart icon, it adds or removes favorites. The favorites persist after page refresh because they're saved in localStorage."

---

## Question 2: Explain useFetchPhotos hook

**Answer:**
"The useFetchPhotos hook returns three things:
1. **photos** - array of photo objects with id, imageUrl, author, and altText
2. **loading** - boolean that's true while fetching data
3. **error** - string with error message if something fails

When the API fails, I catch the error, set the error state with a user-friendly message like 'Failed to fetch photos from the server', and set photos to an empty array. The Gallery component then displays this error message instead of crashing."

---

## Question 3: Explain useReducer code

**Answer:**
"My favoriteReducer handles two actions:
1. **ADD_FAVORITE** - adds a photo ID to the favorites array
2. **REMOVE_FAVORITE** - removes a photo ID from the array

I chose useReducer instead of useState because:
- Favorites management involves multiple related operations (add, remove, persist)
- The state updates follow a predictable pattern
- useReducer makes the logic more testable and maintainable
- It's better when state updates depend on previous state

In App.jsx, I initialize the reducer by loading from localStorage, then use useEffect to save favorites whenever they change."

---

## Question 4: Explain useCallback and useMemo

**Answer:**
"I used two performance optimizations:

**useMemo for filteredPhotos:**
Without useMemo, every time Gallery re-renders, we'd re-filter the entire photos array even if nothing changed. With useMemo, we only recalculate when photos or searchQuery changes. This prevents unnecessary work and improves performance with large photo lists.

**useCallback for handleSearch:**
Without useCallback, a new function is created on every render, which could cause SearchBar to re-render unnecessarily. With useCallback, the function reference stays the same unless dependencies change. This prevents unnecessary re-renders and improves performance."

---

## Question 5: One difficult thing

**Answer:**
"The most challenging part was getting the responsive grid layout with equal-sized photos.

**The Problem:**
Initially, I tried a masonry layout where photos kept their natural aspect ratios, but it looked messy and unbalanced. Different photo heights made the grid chaotic.

**How I Solved It:**
I used `aspect-square` in Tailwind CSS on the PhotoCard component. This forces all photos into perfect squares using `object-cover` to crop them nicely. Combined with a responsive grid (1/2/3/4 columns based on screen size), it creates a clean, professional look like Instagram or Pinterest. The key was using a container with `aspect-square` and `object-cover` on the image."

---

## Quick Reference - File Locations:

- **useFetchPhotos:** `src/hooks/useFetchPhotos.js`
- **favoriteReducer:** `src/reducer/favoriteReducer.js`
- **useReducer usage:** `src/App.jsx`
- **useMemo & useCallback:** `src/components/Gallery.jsx`
- **PhotoCard (aspect-square):** `src/components/PhotoCard.jsx`

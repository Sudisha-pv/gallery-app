# Screen Recording Script - 5 Minutes

## 1. Show the App Working (1 minute)

**What to show:**
- Open http://localhost:5175 in browser
- Show photos loading from Picsum API
- Type in search bar to filter by photographer name (case-insensitive)
- Click heart icon to add/remove favorites
- Refresh the page to show favorites persist (localStorage)

**What to say:**
"Here's my React Photo Gallery app. When it loads, it fetches 30 photos from the Picsum Photos API. I can search by photographer name - the filtering happens in real-time and is case-insensitive. I can click the heart icon to mark photos as favorites. Watch - when I refresh the page, my favorites are still here because they're saved in localStorage."

---

## 2. useFetchPhotos Hook (1 minute)

**File:** `src/hooks/useFetchPhotos.js`

**What to say:**
"This is my custom hook for fetching photos. It returns three things:
1. **photos** - an array of photo objects with id, imageUrl, author, and altText
2. **loading** - a boolean that's true while fetching
3. **error** - a string with an error message if something goes wrong

When the component mounts, useEffect runs and fetches 30 photos from the Picsum API. I transform the API response into a normalized format with consistent field names.

If the API fails - maybe the network is down or the API returns an error - I catch the error, set the error state with a user-friendly message, and set photos to an empty array. The Gallery component then displays this error message to the user instead of crashing."

---

## 3. useReducer Code (1 minute)

**File:** `src/reducer/favoriteReducer.js` and `src/App.jsx`

**What to say:**
"My reducer handles two actions:
1. **ADD_FAVORITE** - adds a photo ID to the favorites array
2. **REMOVE_FAVORITE** - removes a photo ID from the favorites array

I chose useReducer instead of useState because:
- Favorites management involves multiple related operations (add, remove, persist to localStorage)
- The state updates follow a predictable pattern - it's always adding or removing IDs
- useReducer makes the logic more testable and easier to understand
- It's a better pattern when state updates depend on the previous state

In App.jsx, I initialize the reducer by loading favorites from localStorage. Then I have a useEffect that saves favorites to localStorage whenever they change. This gives us persistence across page refreshes."

---

## 4. useMemo and useCallback (1 minute)

**File:** `src/components/Gallery.jsx`

**What to say:**
"I used two performance optimizations here:

**useMemo for filteredPhotos:**
This memoizes the filtered photos array. The problem it solves: without useMemo, every time Gallery re-renders, we'd re-filter the entire photos array even if nothing changed. With useMemo, we only recalculate when photos or searchQuery changes. If I removed it, the app would still work but would be slower with large photo lists.

**useCallback for handleSearch:**
This memoizes the search handler function. The problem it solves: without useCallback, a new function is created on every render, which could cause SearchBar to re-render unnecessarily if it's wrapped in React.memo. With useCallback, the function reference stays the same unless dependencies change. If I removed it, the app would work but might have unnecessary re-renders."

---

## 5. One Difficult Thing (1 minute)

**What to say:**
"The most challenging part was getting the responsive grid layout to work properly with equal-sized photos. 

**The Problem:**
Initially, I tried a masonry layout where photos kept their natural aspect ratios, but it looked messy and unbalanced. Different photo heights made the grid look chaotic.

**How I Solved It:**
I used `aspect-square` in Tailwind CSS on the PhotoCard component. This forces all photos into perfect squares using `object-cover` to crop them nicely. Combined with a responsive grid (1 column on mobile, 2 on tablet, 3 on laptop, 4 on desktop), it creates a clean, professional look like you see on Instagram or Pinterest.

The key was in PhotoCard.jsx - using a container with `aspect-square` and `object-cover` on the image ensures consistent sizing while maintaining good image quality."

---

## Quick Tips for Recording:

1. **Practice once** before recording
2. **Speak clearly** and at a moderate pace
3. **Show your face** if possible (builds trust)
4. **Keep it under 5 minutes** - be concise
5. **Be confident** - you built this!

## Recording Checklist:

- [ ] App is running (http://localhost:5175)
- [ ] Code editor is open with files ready
- [ ] Browser and editor visible on screen
- [ ] Audio is clear
- [ ] Screen recording software ready (OBS, Loom, etc.)

Good luck! 🎥

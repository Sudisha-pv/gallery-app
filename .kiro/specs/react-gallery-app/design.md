# Design Document: React Photo Gallery Web App

## Overview

The React Photo Gallery Web App is a single-page application that demonstrates modern React patterns including custom hooks, useReducer for state management, and performance optimization techniques. The application fetches photos from a public API (Unsplash or Pexels), displays them in a responsive grid layout, and allows users to filter by author name and mark favorites with localStorage persistence.

### Core Functionality

- Fetch and display 30+ photos from a public API on initialization
- Responsive grid layout (1/2/4 columns based on viewport width)
- Real-time author name filtering with case-insensitive search
- Favorite photos with persistent storage across sessions
- Loading and error states for improved UX
- Performance-optimized rendering with useMemo and useCallback

### Technology Stack

- React 18+ with functional components and hooks
- Unsplash API or Pexels API for photo data
- Tailwind CSS or custom CSS for styling (no UI component libraries)
- localStorage for favorites persistence

## Architecture

### Component Hierarchy

```
App (Root)
├── SearchBar
└── Gallery
    └── PhotoCard (multiple instances)
```

### Data Flow

1. **Initialization**: App component mounts and Gallery uses useFetchPhotos hook to fetch photos from API
2. **Search Flow**: User types in SearchBar → Gallery filters photos using useMemo → PhotoCards re-render with filtered results
3. **Favorite Flow**: User clicks heart icon in PhotoCard → dispatch action to favoriteReducer in App → update localStorage → PhotoCard re-renders with new favorite state

### State Management Architecture

- **Local Component State**: SearchBar manages its own input value
- **Custom Hook State**: useFetchPhotos manages photos array, loading, and error states
- **Reducer State**: App component uses useReducer with favoriteReducer to manage favorites array
- **Derived State**: Gallery computes filtered photos using useMemo based on search query

## Components and Interfaces

### App.jsx

**Responsibility**: Root component that manages global favorites state and renders the main application structure.

**State**:
- `favorites`: Array of photo IDs managed by useReducer with favoriteReducer

**Effects**:
- Load favorites from localStorage on mount
- Save favorites to localStorage whenever favorites state changes

**Props**: None (root component)

**Interface**:
```javascript
// No props
// Provides favorites context to child components via prop drilling
```

### Gallery.jsx

**Responsibility**: Main gallery component that fetches photos, handles search filtering, and renders the photo grid.

**Props**:
```javascript
{
  favorites: string[],           // Array of favorite photo IDs
  onToggleFavorite: (id) => void // Callback to toggle favorite status
}
```

**State**:
- `searchQuery`: String for author name filtering

**Hooks Used**:
- `useFetchPhotos()`: Custom hook returning {photos, loading, error}
- `useMemo`: Memoizes filtered photos based on searchQuery
- `useCallback`: Memoizes search handler function

**Interface**:
```javascript
const Gallery = ({ favorites, onToggleFavorite }) => {
  const { photos, loading, error } = useFetchPhotos();
  const [searchQuery, setSearchQuery] = useState('');
  
  const filteredPhotos = useMemo(() => {
    // Filter logic
  }, [photos, searchQuery]);
  
  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
  }, []);
  
  // Render SearchBar and PhotoCards
};
```

### SearchBar.jsx

**Responsibility**: Provides search input for filtering photos by author name.

**Props**:
```javascript
{
  onSearch: (query: string) => void, // Callback when search query changes
  placeholder?: string                // Optional placeholder text
}
```

**State**:
- `inputValue`: Controlled input value

**Interface**:
```javascript
const SearchBar = ({ onSearch, placeholder = "Search by author..." }) => {
  const [inputValue, setInputValue] = useState('');
  
  const handleChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
    onSearch(value);
  };
  
  // Render input field
};
```

### PhotoCard.jsx

**Responsibility**: Displays individual photo with image, author name, and favorite button.

**Props**:
```javascript
{
  photo: {
    id: string,
    imageUrl: string,
    author: string,
    altText?: string
  },
  isFavorite: boolean,
  onToggleFavorite: (id: string) => void
}
```

**State**: None (stateless component)

**Interface**:
```javascript
const PhotoCard = ({ photo, isFavorite, onToggleFavorite }) => {
  // Render photo card with image, author, and heart icon
};
```

## Custom Hook

### useFetchPhotos.js

**Responsibility**: Encapsulates API fetching logic for photos.

**Parameters**: None

**Returns**:
```javascript
{
  photos: Array<{
    id: string,
    imageUrl: string,
    author: string,
    altText: string
  }>,
  loading: boolean,
  error: string | null
}
```

**Implementation Details**:
- Uses useState for photos, loading, and error states
- Uses useEffect to fetch photos on mount
- Handles API errors gracefully
- Transforms API response to normalized photo objects

**API Integration**:
- **Unsplash API**: `https://api.unsplash.com/photos?per_page=30`
  - Requires API key in headers: `Authorization: Client-ID YOUR_ACCESS_KEY`
  - Response mapping: `id`, `urls.regular` → imageUrl, `user.name` → author, `alt_description` → altText
  
- **Pexels API**: `https://api.pexels.com/v1/curated?per_page=30`
  - Requires API key in headers: `Authorization: YOUR_API_KEY`
  - Response mapping: `id`, `src.large` → imageUrl, `photographer` → author, `alt` → altText

## State Management

### favoriteReducer.js

**Responsibility**: Manages favorites state with actions for adding and removing favorites.

**State Shape**:
```javascript
// State is an array of photo IDs
string[]
```

**Actions**:
```javascript
{
  type: 'ADD_FAVORITE',
  payload: string // photo ID
}

{
  type: 'REMOVE_FAVORITE',
  payload: string // photo ID
}
```

**Reducer Logic**:
```javascript
const favoriteReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_FAVORITE':
      return [...state, action.payload];
    case 'REMOVE_FAVORITE':
      return state.filter(id => id !== action.payload);
    default:
      return state;
  }
};
```

### localStorage Integration

**Key**: `photoGalleryFavorites`

**Storage Format**: JSON stringified array of photo IDs

**Operations**:
- **Load**: `JSON.parse(localStorage.getItem('photoGalleryFavorites') || '[]')`
- **Save**: `localStorage.setItem('photoGalleryFavorites', JSON.stringify(favorites))`

## Data Models

### Photo Object

```javascript
{
  id: string,          // Unique identifier from API
  imageUrl: string,    // URL to the photo image
  author: string,      // Photographer/author name
  altText: string      // Alternative text for accessibility
}
```

**Validation Rules**:
- `id`: Required, non-empty string
- `imageUrl`: Required, valid URL string
- `author`: Required, non-empty string
- `altText`: Optional, defaults to empty string

### Favorites State

```javascript
string[] // Array of photo IDs
```

**Validation Rules**:
- Must be an array
- Each element must be a string matching a valid photo ID
- No duplicate IDs allowed

### Search Query

```javascript
string // Author name search query
```

**Validation Rules**:
- Can be empty (shows all photos)
- Case-insensitive matching
- Partial string matching supported


## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Photo Data Structure and Display

*For any* set of photos returned by the API, each photo object in the application state should contain `id`, `imageUrl`, `author`, and `altText` fields, and each photo should be rendered as a PhotoCard in the gallery.

**Validates: Requirements 1.2, 1.3**

### Property 2: Case-Insensitive Author Filtering

*For any* search query string, the filtered photos list should only contain photos whose author names contain the search query (case-insensitive), and changing the case of the search query should produce the same filtered results.

**Validates: Requirements 3.2, 3.4**

### Property 3: Favorite Button Presence

*For any* PhotoCard component rendered in the gallery, it should display a favorite button with a heart icon.

**Validates: Requirements 4.1**

### Property 4: Favorite Toggle Idempotence

*For any* photo, clicking the favorite button twice in succession should return the photo to its original favorite state (toggling on then off, or off then on, results in the original state).

**Validates: Requirements 4.2**

### Property 5: Favorites Persistence Round-Trip

*For any* set of favorite photo IDs, if the favorites are saved to localStorage and the application is reinitialized, the loaded favorites should match the saved favorites exactly.

**Validates: Requirements 4.4, 4.5**

### Property 6: Custom Hook Return Structure

*For any* invocation of the useFetchPhotos custom hook, the returned object should contain three fields: `photos` (array), `loading` (boolean), and `error` (string or null).

**Validates: Requirements 5.2, 5.3, 5.4**

## Error Handling

### API Request Failures

**Error Scenarios**:
- Network timeout or connection failure
- API rate limiting (429 status)
- Invalid API key (401 status)
- API server error (500 status)
- Malformed response data

**Handling Strategy**:
- Catch all fetch errors in useFetchPhotos hook
- Set error state with user-friendly message
- Display error message in Gallery component
- Provide retry mechanism or fallback message
- Log detailed error to console for debugging

**Error Messages**:
- Network error: "Unable to load photos. Please check your internet connection."
- API error: "Failed to fetch photos from the server. Please try again later."
- Data error: "Received invalid photo data. Please refresh the page."

### localStorage Failures

**Error Scenarios**:
- localStorage not available (private browsing mode)
- localStorage quota exceeded
- localStorage access denied

**Handling Strategy**:
- Wrap localStorage operations in try-catch blocks
- Gracefully degrade to in-memory favorites if localStorage fails
- Log warning to console but don't block functionality
- Continue app operation without persistence

### Invalid Photo Data

**Error Scenarios**:
- Missing required fields (id, imageUrl, author)
- Invalid URL format
- Null or undefined values

**Handling Strategy**:
- Validate photo objects before adding to state
- Filter out invalid photos with console warning
- Provide default values for optional fields (altText)
- Ensure app doesn't crash on malformed data

### Search Input Edge Cases

**Edge Cases**:
- Empty search query (show all photos)
- Special characters in search query
- Very long search strings
- Unicode characters

**Handling Strategy**:
- Trim whitespace from search query
- Handle empty string as "show all"
- Escape special regex characters if using regex matching
- Use simple string.includes() for reliable matching

## Testing Strategy

### Overview

The testing strategy employs a dual approach combining unit tests for specific examples and edge cases with property-based tests for universal behaviors. This ensures both concrete correctness and comprehensive input coverage.

### Unit Testing

**Framework**: Jest with React Testing Library

**Focus Areas**:
- Specific examples of component rendering
- User interaction flows (clicking favorite, typing in search)
- Edge cases (empty states, error states, loading states)
- Integration between components
- localStorage integration

**Key Unit Tests**:

1. **App Component**:
   - Renders without crashing
   - Initializes favorites from localStorage on mount
   - Saves favorites to localStorage when state changes
   - Handles missing localStorage gracefully

2. **Gallery Component**:
   - Displays loading indicator while fetching
   - Displays error message on API failure
   - Renders correct number of PhotoCards for fetched photos
   - Empty search query displays all photos
   - Passes correct props to PhotoCard components

3. **SearchBar Component**:
   - Renders input field with placeholder
   - Calls onSearch callback when input changes
   - Handles empty input correctly

4. **PhotoCard Component**:
   - Renders photo image with correct src and alt
   - Displays author name
   - Shows filled heart icon when isFavorite is true
   - Shows empty heart icon when isFavorite is false
   - Calls onToggleFavorite with correct photo ID on click

5. **useFetchPhotos Hook**:
   - Returns loading=true initially
   - Returns photos array after successful fetch
   - Returns error message on fetch failure
   - Fetches at least 30 photos

6. **favoriteReducer**:
   - ADD_FAVORITE adds photo ID to array
   - REMOVE_FAVORITE removes photo ID from array
   - Handles unknown action types gracefully

7. **Responsive Layout**:
   - 1 column layout at viewport width < 768px
   - 2 column layout at viewport width 768-1023px
   - 4 column layout at viewport width >= 1024px

### Property-Based Testing

**Framework**: fast-check (JavaScript property-based testing library)

**Configuration**: Minimum 100 iterations per property test

**Property Tests**:

1. **Property 1: Photo Data Structure and Display**
   - **Tag**: Feature: react-gallery-app, Property 1: For any set of photos returned by the API, each photo object should contain id, imageUrl, author, and altText fields, and each should be rendered
   - **Generator**: Array of photo objects with random valid data
   - **Test**: Verify each photo has required fields and PhotoCard count matches photo count

2. **Property 2: Case-Insensitive Author Filtering**
   - **Tag**: Feature: react-gallery-app, Property 2: For any search query, filtered photos should only contain matching authors (case-insensitive)
   - **Generator**: Random search query strings with various cases
   - **Test**: Verify filtered results match query regardless of case

3. **Property 3: Favorite Button Presence**
   - **Tag**: Feature: react-gallery-app, Property 3: For any PhotoCard, it should display a favorite button
   - **Generator**: Random photo objects
   - **Test**: Verify favorite button exists in rendered PhotoCard

4. **Property 4: Favorite Toggle Idempotence**
   - **Tag**: Feature: react-gallery-app, Property 4: For any photo, clicking favorite twice returns to original state
   - **Generator**: Random photo IDs and initial favorite states
   - **Test**: Toggle twice and verify state matches initial state

5. **Property 5: Favorites Persistence Round-Trip**
   - **Tag**: Feature: react-gallery-app, Property 5: For any set of favorites, save and reload should preserve the set
   - **Generator**: Random arrays of photo IDs
   - **Test**: Save to localStorage, clear state, reload, verify match

6. **Property 6: Custom Hook Return Structure**
   - **Tag**: Feature: react-gallery-app, Property 6: For any hook invocation, return object should have photos, loading, and error fields
   - **Generator**: Various API response scenarios
   - **Test**: Verify return object structure in all cases

### Test Coverage Goals

- Line coverage: > 80%
- Branch coverage: > 75%
- Function coverage: > 85%
- Critical paths: 100% (favorites, search, API fetch)

### Testing Best Practices

- Mock API calls to avoid external dependencies
- Use React Testing Library queries that reflect user behavior
- Test accessibility (ARIA labels, keyboard navigation)
- Avoid testing implementation details (specific hook usage)
- Focus on user-facing behavior and outcomes
- Use data-testid sparingly, prefer semantic queries
- Test error boundaries and edge cases thoroughly

# Implementation Plan: React Photo Gallery Web App

## Overview

This implementation plan breaks down the React Photo Gallery Web App into discrete, incremental coding tasks. The app will be built using Vite + React, fetch photos from Unsplash or Pexels API, use Tailwind CSS for styling, implement useReducer for favorites management, and include performance optimizations with useMemo and useCallback. Each task builds on previous steps to ensure a working application at every checkpoint.

## Tasks

- [x] 1. Initialize project structure and dependencies
  - Create Vite + React project with `npm create vite@latest`
  - Install dependencies: React 18+, Tailwind CSS
  - Install dev dependencies: fast-check for property-based testing
  - Configure Tailwind CSS with postcss and tailwind.config.js
  - Set up the directory structure: src/components, src/hooks, src/reducer
  - Create placeholder files: App.jsx, Gallery.jsx, PhotoCard.jsx, SearchBar.jsx, useFetchPhotos.js, favoriteReducer.js
  - _Requirements: 7.1, 7.2, 8.2_

- [ ] 2. Implement favoriteReducer for state management
  - [x] 2.1 Create favoriteReducer.js with ADD_FAVORITE and REMOVE_FAVORITE actions
    - Write reducer function that handles adding photo IDs to favorites array
    - Write reducer function that handles removing photo IDs from favorites array
    - Handle default case to return current state
    - _Requirements: 4.3_
  
  - [ ]* 2.2 Write unit tests for favoriteReducer
    - Test ADD_FAVORITE adds ID to array
    - Test REMOVE_FAVORITE removes ID from array
    - Test unknown action types return state unchanged
    - _Requirements: 4.3_

- [ ] 3. Implement useFetchPhotos custom hook
  - [x] 3.1 Create useFetchPhotos.js hook with API integration
    - Implement useState for photos, loading, and error states
    - Implement useEffect to fetch photos on mount
    - Choose API (Unsplash or Pexels) and implement fetch with proper headers
    - Transform API response to normalized photo objects {id, imageUrl, author, altText}
    - Handle API errors and set error state with user-friendly messages
    - Return {photos, loading, error} object
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 5.1, 5.2, 5.3, 5.4, 5.5_
  
  - [ ]* 3.2 Write property test for custom hook return structure
    - **Property 6: Custom Hook Return Structure**
    - **Validates: Requirements 5.2, 5.3, 5.4**
    - Test that useFetchPhotos always returns object with photos, loading, and error fields
    - _Requirements: 5.2, 5.3, 5.4_
  
  - [ ]* 3.3 Write unit tests for useFetchPhotos hook
    - Test loading state is true initially
    - Test photos array is populated after successful fetch
    - Test error state is set on fetch failure
    - Mock API responses for consistent testing
    - _Requirements: 1.1, 1.4, 1.5, 5.2, 5.3, 5.4_

- [ ] 4. Checkpoint - Verify core data layer
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 5. Implement PhotoCard component
  - [x] 5.1 Create PhotoCard.jsx with image, author, and favorite button
    - Accept props: photo {id, imageUrl, author, altText}, isFavorite, onToggleFavorite
    - Render image with src={photo.imageUrl} and alt={photo.altText}
    - Display author name below image
    - Render heart icon button that calls onToggleFavorite(photo.id) on click
    - Show filled heart when isFavorite is true, empty heart when false
    - Style with Tailwind CSS: card layout, hover effects, responsive design
    - _Requirements: 1.2, 4.1, 4.2, 8.2, 9.4_
  
  - [ ]* 5.2 Write property test for favorite button presence
    - **Property 3: Favorite Button Presence**
    - **Validates: Requirements 4.1**
    - Test that any PhotoCard renders with a favorite button
    - _Requirements: 4.1_
  
  - [ ]* 5.3 Write unit tests for PhotoCard component
    - Test renders image with correct src and alt
    - Test displays author name
    - Test shows filled heart when isFavorite is true
    - Test shows empty heart when isFavorite is false
    - Test calls onToggleFavorite with correct photo ID on click
    - _Requirements: 1.2, 4.1, 4.2_

- [ ] 6. Implement SearchBar component
  - [x] 6.1 Create SearchBar.jsx with controlled input
    - Accept props: onSearch callback, optional placeholder
    - Implement useState for inputValue
    - Render input field with onChange handler
    - Call onSearch(value) when input changes
    - Style with Tailwind CSS: full-width input, padding, border, focus states
    - _Requirements: 3.1, 8.2_
  
  - [ ]* 6.2 Write unit tests for SearchBar component
    - Test renders input field with placeholder
    - Test calls onSearch callback when input changes
    - Test handles empty input correctly
    - _Requirements: 3.1_

- [ ] 7. Implement Gallery component with filtering and performance optimization
  - [x] 7.1 Create Gallery.jsx with photo fetching and search filtering
    - Accept props: favorites array, onToggleFavorite callback
    - Use useFetchPhotos hook to get {photos, loading, error}
    - Implement useState for searchQuery
    - Implement useMemo to compute filteredPhotos based on searchQuery (case-insensitive author matching)
    - Implement useCallback for handleSearch function
    - Render SearchBar with handleSearch callback
    - Display loading indicator when loading is true
    - Display error message when error is not null
    - Render grid of PhotoCard components with filteredPhotos
    - Pass isFavorite={favorites.includes(photo.id)} to each PhotoCard
    - Style grid with Tailwind CSS: responsive columns (1/2/4 based on viewport), gap spacing
    - _Requirements: 1.4, 1.5, 2.1, 2.2, 2.3, 2.4, 3.1, 3.2, 3.3, 3.4, 5.5, 6.1, 6.2, 6.3, 8.2, 9.1, 9.2, 9.3, 9.4_
  
  - [ ]* 7.2 Write property test for photo data structure and display
    - **Property 1: Photo Data Structure and Display**
    - **Validates: Requirements 1.2, 1.3**
    - Test that any set of photos results in correct PhotoCard count and structure
    - _Requirements: 1.2, 1.3_
  
  - [ ]* 7.3 Write property test for case-insensitive author filtering
    - **Property 2: Case-Insensitive Author Filtering**
    - **Validates: Requirements 3.2, 3.4**
    - Test that filtered photos only contain matching authors regardless of query case
    - _Requirements: 3.2, 3.4_
  
  - [ ]* 7.4 Write unit tests for Gallery component
    - Test displays loading indicator while fetching
    - Test displays error message on API failure
    - Test renders correct number of PhotoCards for fetched photos
    - Test empty search query displays all photos
    - Test passes correct props to PhotoCard components
    - Test responsive grid layout at different viewport widths
    - _Requirements: 1.4, 1.5, 2.1, 2.2, 2.3, 3.2, 3.3_

- [ ] 8. Checkpoint - Verify component integration
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 9. Implement App component with favorites management and localStorage
  - [x] 9.1 Create App.jsx with useReducer and localStorage integration
    - Implement useReducer with favoriteReducer, initialize with empty array
    - Implement useEffect to load favorites from localStorage on mount (key: 'photoGalleryFavorites')
    - Implement useEffect to save favorites to localStorage whenever favorites state changes
    - Wrap localStorage operations in try-catch for graceful degradation
    - Implement handleToggleFavorite function that dispatches ADD_FAVORITE or REMOVE_FAVORITE
    - Render Gallery component with favorites and onToggleFavorite props
    - Style with Tailwind CSS: container, padding, background, typography
    - _Requirements: 4.2, 4.3, 4.4, 4.5, 7.1, 7.2, 7.3, 8.2, 9.3_
  
  - [ ]* 9.2 Write property test for favorite toggle idempotence
    - **Property 4: Favorite Toggle Idempotence**
    - **Validates: Requirements 4.2**
    - Test that toggling favorite twice returns to original state
    - _Requirements: 4.2_
  
  - [ ]* 9.3 Write property test for favorites persistence round-trip
    - **Property 5: Favorites Persistence Round-Trip**
    - **Validates: Requirements 4.4, 4.5**
    - Test that any set of favorites saved to localStorage can be loaded back exactly
    - _Requirements: 4.4, 4.5_
  
  - [ ]* 9.4 Write unit tests for App component
    - Test renders without crashing
    - Test initializes favorites from localStorage on mount
    - Test saves favorites to localStorage when state changes
    - Test handles missing localStorage gracefully
    - Test handleToggleFavorite adds favorite when not present
    - Test handleToggleFavorite removes favorite when present
    - _Requirements: 4.2, 4.3, 4.4, 4.5_

- [ ] 10. Final integration and polish
  - [x] 10.1 Add final styling and UX improvements
    - Ensure consistent spacing and typography throughout
    - Add hover effects for interactive elements
    - Verify responsive design works at all breakpoints
    - Add accessibility attributes (ARIA labels, alt text)
    - Test keyboard navigation for favorite buttons
    - _Requirements: 2.4, 8.2, 9.3, 9.4_
  
  - [x] 10.2 Create .env.example file with API key placeholder
    - Document which API is being used (Unsplash or Pexels)
    - Provide instructions for obtaining API key
    - _Requirements: 1.1_
  
  - [ ]* 10.3 Run all tests and verify coverage
    - Execute all unit tests and property-based tests
    - Verify test coverage meets goals (>80% line coverage)
    - Fix any failing tests
    - _Requirements: All_

- [ ] 11. Final checkpoint - Complete implementation
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation at key milestones
- Property tests validate universal correctness properties from the design document
- Unit tests validate specific examples and edge cases
- The implementation uses React functional components exclusively (no class components)
- No external UI component libraries are used (Tailwind CSS only for styling)
- Performance optimizations (useMemo, useCallback) are integrated into Gallery component
- localStorage operations include error handling for graceful degradation

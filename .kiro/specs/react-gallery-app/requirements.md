# Requirements Document

## Introduction

This document specifies the requirements for a React Photo Gallery Web App - a simplified photo gallery application that demonstrates React hooks, custom hooks, useReducer, and performance optimization patterns. The application fetches photos from a public API, displays them in a responsive grid, supports author name filtering, and allows users to favorite photos with localStorage persistence.

## Glossary

- **Gallery_App**: The React-based web application that displays photos in a grid layout
- **Photo_API**: The external public API service that provides photo data
- **Photo_Card**: A UI component displaying a single photo with author name and favorite button
- **Search_Input**: The input field that accepts author name queries for filtering
- **Favorite_Button**: The heart icon button that toggles favorite status for a photo
- **Custom_Hook**: A reusable React hook that encapsulates the photo fetching logic
- **Grid_Layout**: The responsive layout system that arranges Photo_Cards in columns based on viewport size
- **Valid_Author_Query**: A string used to filter photos by author name (can be empty to show all)

## Requirements

### Requirement 1: Fetch Photos from API

**User Story:** As a user, I want the app to load photos from a public API when it starts, so that I can browse a collection of images.

#### Acceptance Criteria

1. WHEN the Gallery_App initializes, THE Gallery_App SHALL fetch at least 30 photos from the Photo_API
2. WHEN the Photo_API returns photo data, THE Gallery_App SHALL display each photo in the gallery
3. WHEN photo data is received, THE Gallery_App SHALL extract and store the image URL and author name for each photo
4. IF the Photo_API request fails, THEN THE Gallery_App SHALL display an error message to the user
5. WHILE photos are being fetched, THE Gallery_App SHALL display a loading indicator

### Requirement 2: Display Photos in Responsive Grid

**User Story:** As a user, I want photos to display in a grid that adapts to my screen size, so that I have an optimal viewing experience on any device.

#### Acceptance Criteria

1. WHEN the viewport width is less than 768 pixels, THE Grid_Layout SHALL display photos in 1 column
2. WHEN the viewport width is between 768 pixels and 1024 pixels, THE Grid_Layout SHALL display photos in 2 columns
3. WHEN the viewport width is greater than or equal to 1024 pixels, THE Grid_Layout SHALL display photos in 4 columns
4. THE Grid_Layout SHALL maintain consistent spacing between Photo_Cards across all viewport sizes

### Requirement 3: Search Filter by Author Name

**User Story:** As a user, I want to filter photos by author name, so that I can find images from specific photographers.

#### Acceptance Criteria

1. THE Gallery_App SHALL display a Search_Input field at the top of the page
2. WHEN the user types in the Search_Input, THE Gallery_App SHALL filter photos in real-time based on the author name
3. WHEN the user clears the Search_Input, THE Gallery_App SHALL display all photos
4. THE Gallery_App SHALL perform case-insensitive matching when filtering by author name

### Requirement 4: Favorite Photos with useReducer

**User Story:** As a user, I want to mark photos as favorites, so that I can keep track of images I like across page refreshes.

#### Acceptance Criteria

1. THE Photo_Card SHALL display a Favorite_Button with a heart icon
2. WHEN the user clicks the Favorite_Button, THE Gallery_App SHALL toggle the favorite status of that photo
3. THE Gallery_App SHALL use the useReducer hook for managing favorite state
4. WHEN the favorite status changes, THE Gallery_App SHALL persist the favorites list to localStorage
5. WHEN the Gallery_App initializes, THE Gallery_App SHALL load the favorites list from localStorage

### Requirement 5: Custom Hook for API

**User Story:** As a developer, I want a reusable custom hook for fetching photos, so that the API logic is encapsulated and maintainable.

#### Acceptance Criteria

1. THE Gallery_App SHALL implement a Custom_Hook for fetching photos from the Photo_API
2. THE Custom_Hook SHALL return the photos array to the calling component
3. THE Custom_Hook SHALL return a loading state boolean to the calling component
4. THE Custom_Hook SHALL return an error state to the calling component
5. THE Gallery_App main component SHALL use the Custom_Hook to fetch and display photos

### Requirement 6: Performance Optimization

**User Story:** As a user, I want the app to perform efficiently, so that filtering and interactions feel responsive.

#### Acceptance Criteria

1. THE Gallery_App SHALL use the useMemo hook for computing the filtered photos list
2. THE Gallery_App SHALL use the useCallback hook for handling search input changes
3. THE Gallery_App SHALL prevent unnecessary re-renders of Photo_Cards when filtering

### Requirement 7: React Implementation

**User Story:** As a developer evaluating this code, I want to see modern React patterns, so that I can assess knowledge of current best practices.

#### Acceptance Criteria

1. THE Gallery_App SHALL use React functional components exclusively
2. THE Gallery_App SHALL use React hooks for state management
3. THE Gallery_App SHALL use the useEffect hook for API calls and side effects
4. THE Gallery_App SHALL NOT use class-based components

### Requirement 8: No External UI Libraries

**User Story:** As a developer evaluating this code, I want to see custom-built UI components, so that I can assess CSS and styling skills.

#### Acceptance Criteria

1. THE Gallery_App SHALL NOT import UI component libraries such as Material-UI, Bootstrap, Ant Design, or Chakra UI
2. THE Gallery_App SHALL use Tailwind CSS or custom CSS for all styling
3. THE Gallery_App SHALL implement all UI components without CSS framework dependencies

### Requirement 9: User Experience

**User Story:** As a user, I want a clean and responsive interface, so that I can easily navigate and interact with the application.

#### Acceptance Criteria

1. THE Gallery_App SHALL display loading states during API calls
2. THE Gallery_App SHALL display error messages in a user-friendly format when requests fail
3. THE Gallery_App SHALL use consistent styling throughout the interface
4. THE Gallery_App SHALL provide visual feedback on hover for interactive elements such as Photo_Cards and Favorite_Buttons

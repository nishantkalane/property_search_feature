# BhuExpert Real Estate Property Search

A full-stack real estate property search application built with React, Node.js, Express, MongoDB, and TypeScript.

## Features

### Backend
- RESTful API for property search with filtering and pagination
- Google Maps integration for nearby amenities
- Caching mechanism for API rate limiting
- MongoDB integration with efficient queries and indexing (with mock data fallback)
- Error handling and validation

### Frontend
- Responsive property search interface
- Interactive map integration with Google Maps
- Property grid and detailed property view
- Nearby amenities visualization
- Pagination controls

## Tech Stack

### Backend
- Node.js
- Express
- TypeScript
- MongoDB (with Mongoose and mock data fallback)
- Redis (for caching with in-memory fallback)
- Google Maps API

### Frontend
- React
- TypeScript
- Material UI
- React Router
- Axios
- Google Maps JavaScript API

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
- Redis (optional, for caching)
- Google Maps API key

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file with the following variables:
```
MONGO_URI=mongodb://localhost:27017/bhuexpert
PORT=3001
GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
```

4. Seed the database with sample properties:
```bash
npm run seed
```

5. Start the development server:
```bash
npm run dev
```

The server will run on `http://localhost:3001`.

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Update the Google Maps API key in the `PropertyMap.tsx` component:
```typescript
<LoadScript googleMapsApiKey="YOUR_GOOGLE_MAPS_API_KEY">
```

4. Start the development server:
```bash
npm run dev
```

The application will run on `http://localhost:3000`.

## API Documentation

### Property Search
```
GET /api/properties/search
```

Query Parameters:
- `city` - Filter by city name
- `minPrice` - Filter by minimum price
- `maxPrice` - Filter by maximum price
- `propertyType` - Filter by property type (apartment, house, villa, etc.)
- `minBedrooms` - Filter by minimum number of bedrooms
- `sortBy` - Sort results by (price, date)
- `page` - Page number for pagination
- `limit` - Number of results per page

### Nearby Amenities
```
GET /api/properties/:id/nearby-amenities
```

Query Parameters:
- `types` - Comma-separated list of amenity types (school, hospital, restaurant, etc.)
- `radius` - Search radius in meters
- `limit` - Maximum number of amenities per type

## Design Decisions and Trade-offs

### Database Design
- MongoDB was chosen for its flexibility with complex property data and geospatial querying capabilities.
- Indexing on frequently queried fields (city, price, propertyType) for performance.

### API Architecture
- RESTful API design for simplicity and standard HTTP methods.
- Query parameters for filtering to keep URLs clean and cacheable.
- Pagination to limit result size and improve performance.

### Caching Strategy
- Redis caching for Google Maps API results to reduce API calls and handle rate limits.
- TTL (time to live) for cached data to ensure freshness.

### Frontend Architecture
- Component-based structure for reusability and maintainability.
- Material UI for consistent design and responsive components.
- Debouncing for search inputs to reduce unnecessary API calls.

## Future Improvements

- Implement user authentication and saved searches
- Add geospatial search capabilities
- Enhance map features (drawing tools, isochrones)
- Implement Redis caching for search results
- Add real-time updates using WebSockets
- Improve test coverage
- Implement CI/CD pipeline

## Debugging and Logging Analysis

### Primary Issues from Server Logs
1. MongoDB connection pool exhaustion (waitQueueSize: 150)
2. Google Maps API quota exceeded (429 Too Many Requests)
3. Low cache hit ratio (12% vs expected >80%)
4. Unhandled promise rejection in GoogleMapsService.searchNearbyPlaces

### API Call Trace Analysis
1. Bottleneck: MongoDB.find operation takes 2500ms
2. Google Maps call failed with timeout after 2800ms
3. Redis cache miss before Google Maps call

### Network Log Analysis
1. Server response time is high (3542ms)
2. Google Maps API rate limit reached (Retry-After: 86400)
3. Cache miss for property search results

### Critical Issues to Address
1. MongoDB connection pool configuration and query optimization
2. Google Maps API quota and rate limiting
3. Redis cache efficiency improvements

## Deployment

### Running Locally

1. Clone the repository
```
git clone <repository-url>
cd Bhu\ expert
```

2. Install backend dependencies
```
cd backend
npm install
```

3. Install frontend dependencies
```
cd ../frontend
npm install
```

4. Start the backend server
```
cd backend
npm start
```

5. Start the frontend development server
```
cd frontend
npm run dev
```

6. Access the application in your browser at the local URL shown in the frontend terminal

### Notes on Database and Cache Services

This application has been designed to work without requiring external database and cache services by:

1. Using mock data when MongoDB is unavailable
2. Using in-memory cache when Redis is unavailable 

This makes it easy to run the application for demonstration purposes without needing to set up MongoDB or Redis.

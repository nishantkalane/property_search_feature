import axios from 'axios';

// Create an axios instance with default config
const api = axios.create({
  baseURL: 'http://localhost:3001/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add a request interceptor for handling common tasks
api.interceptors.request.use(
  (config) => {
    // Add any request interceptor logic here
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add a response interceptor for handling errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle common API errors
    if (error.response) {
      // The request was made and the server responded with a status code
      // that falls out of the range of 2xx
      console.error('API Error:', error.response.data);
      
      // You can handle specific status codes here
      if (error.response.status === 429) {
        console.error('Rate limit exceeded');
      }
    } else if (error.request) {
      // The request was made but no response was received
      console.error('Network Error:', error.request);
    } else {
      // Something happened in setting up the request that triggered an Error
      console.error('Request Error:', error.message);
    }
    
    return Promise.reject(error);
  }
);

// API service functions
export const PropertyService = {
  // Get all properties with filters
  searchProperties: async (params = {}) => {
    try {
      const response = await api.get('/properties/search', { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  // Get property by ID
  getPropertyById: async (id: string) => {
    try {
      const response = await api.get(`/properties/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  // Get nearby amenities
  getNearbyAmenities: async (id: string, params = {}) => {
    try {
      const response = await api.get(`/properties/${id}/nearby-amenities`, { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  }
};

export default api;

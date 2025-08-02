import { Request, Response } from 'express';
import Property, { IProperty } from '../models/property.model';
import { GoogleMapsService } from '../services/google-maps.service';
import { AmenityCache } from '../services/amenity-cache.service';
import dotenv from 'dotenv';
import { mockProperties } from '../mock/property-data';

dotenv.config();

const googleMapsService = new GoogleMapsService(process.env.GOOGLE_MAPS_API_KEY || '');
const amenityCache = new AmenityCache();

// Function to use either DB or mock data based on availability
const getProperties = async (query: any = {}, options: any = {}) => {
    try {
        return await Property.find(query, null, options);
    } catch (error) {
        console.log('Using mock data due to database error');
        // Filter mock data based on query
        let filteredData = [...mockProperties];
        
        if (query['location.city']) {
            filteredData = filteredData.filter(p => 
                p.location.city.toLowerCase() === query['location.city'].toLowerCase());
        }
        
        if (query.price && query.price.$gte) {
            filteredData = filteredData.filter(p => p.price >= query.price.$gte);
        }
        
        if (query.price && query.price.$lte) {
            filteredData = filteredData.filter(p => p.price <= query.price.$lte);
        }
        
        if (query.propertyType) {
            filteredData = filteredData.filter(p => p.propertyType === query.propertyType);
        }
        
        if (query.bedrooms && query.bedrooms.$gte) {
            filteredData = filteredData.filter(p => p.bedrooms >= query.bedrooms.$gte);
        }
        
        // Apply sorting
        if (options.sort && Object.keys(options.sort).length > 0) {
            const sortField = Object.keys(options.sort)[0];
            if (sortField) {
                const sortOrder = options.sort[sortField];
                
                filteredData.sort((a: any, b: any) => {
                    if (sortField === 'price') {
                        return sortOrder === 1 ? a.price - b.price : b.price - a.price;
                    }
                    return 0;
                });
            }
        }
        
        // Apply pagination
        const skip = options.skip || 0;
        const limit = options.limit || 10;
        
        return filteredData.slice(skip, skip + limit);
    }
};

// Function to count documents
const countDocuments = async (query: any = {}) => {
    try {
        return await Property.countDocuments(query);
    } catch (error) {
        console.log('Using mock data count due to database error');
        // Filter mock data based on query and return count
        let filteredData = [...mockProperties];
        
        if (query['location.city']) {
            filteredData = filteredData.filter(p => 
                p.location.city.toLowerCase() === query['location.city'].toLowerCase());
        }
        
        if (query.price && query.price.$gte) {
            filteredData = filteredData.filter(p => p.price >= query.price.$gte);
        }
        
        if (query.price && query.price.$lte) {
            filteredData = filteredData.filter(p => p.price <= query.price.$lte);
        }
        
        if (query.propertyType) {
            filteredData = filteredData.filter(p => p.propertyType === query.propertyType);
        }
        
        if (query.bedrooms && query.bedrooms.$gte) {
            filteredData = filteredData.filter(p => p.bedrooms >= query.bedrooms.$gte);
        }
        
        return filteredData.length;
    }
};

export const searchProperties = async (req: Request, res: Response) => {
    try {
        const { city, minPrice, maxPrice, propertyType, minBedrooms, sortBy, page = 1, limit = 10 } = req.query;

        const query: any = {};

        // Validate input parameters
        if (city && typeof city === 'string') {
            query['location.city'] = city;
        }
        
        if (minPrice || maxPrice) {
            query.price = {};
            if (minPrice && !isNaN(Number(minPrice))) {
                query.price.$gte = Number(minPrice);
            }
            if (maxPrice && !isNaN(Number(maxPrice))) {
                query.price.$lte = Number(maxPrice);
            }
        }
        
        if (propertyType && typeof propertyType === 'string') {
            query.propertyType = propertyType;
        }
        
        if (minBedrooms && !isNaN(Number(minBedrooms))) {
            query.bedrooms = { $gte: Number(minBedrooms) };
        }

        const sortOptions: any = {};
        if (sortBy === 'price') {
            sortOptions.price = 1;
        } else if (sortBy === 'date') {
            sortOptions.listedDate = -1;
        } else {
            // Default sort by date
            sortOptions.listedDate = -1;
        }

        const pageNum = Number(page) > 0 ? Number(page) : 1;
        const limitNum = Number(limit) > 0 && Number(limit) <= 50 ? Number(limit) : 10;
        const skip = (pageNum - 1) * limitNum;

        try {
            // Try to use database
            const properties = await getProperties(query, { 
                sort: sortOptions,
                skip: skip,
                limit: limitNum 
            });

            const total = await countDocuments(query);

            res.status(200).json({
                properties,
                totalPages: Math.ceil(total / limitNum),
                currentPage: pageNum,
                totalResults: total
            });
        } catch (dbError) {
            console.error('Database error:', dbError);
            // Fallback to pure mock data
            res.status(200).json({
                properties: mockProperties.slice(0, 10),
                totalPages: 1,
                currentPage: 1,
                totalResults: mockProperties.length
            });
        }

    } catch (error: any) {
        console.error('Error in searchProperties:', error.message);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

export const getPropertyById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        
        if (!id) {
            return res.status(400).json({ message: 'Property ID is required' });
        }
        
        try {
            // Try to find the property in the database
            const property = await Property.findById(id);
            if (property) {
                return res.status(200).json({ property });
            }
        } catch (dbError) {
            console.log('Database error, using mock data:', dbError);
        }
        
        // If we couldn't find it in the database or there was an error, check mock data
        const mockProperty = mockProperties.find(p => p._id === id);
        
        if (mockProperty) {
            return res.status(200).json({ property: mockProperty });
        }
        
        return res.status(404).json({ message: 'Property not found' });
    } catch (error: any) {
        console.error('Error in getPropertyById:', error.message);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

export const getNearbyAmenities = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { types = 'school,hospital,restaurant', radius = 5000, limit = 5 } = req.query;
        
        // Validate params
        if (!id) {
            return res.status(400).json({ message: 'Property ID is required' });
        }
        
        const typesArray = typeof types === 'string' ? types.split(',') : [];
        const radiusNum = typeof radius === 'string' ? parseInt(radius) : 5000;
        const limitNum = typeof limit === 'string' ? parseInt(limit) : 5;
        
        if (radiusNum <= 0 || radiusNum > 50000) {
            return res.status(400).json({ message: 'Radius must be between 1 and 50000 meters' });
        }
        
        if (limitNum <= 0 || limitNum > 20) {
            return res.status(400).json({ message: 'Limit must be between 1 and 20' });
        }

        // Find the property
        const property = await Property.findById(id);
        if (!property) {
            return res.status(404).json({ message: 'Property not found' });
        }

        // For demonstration purposes, we'll use fake coordinates
        // In a real application, you would store coordinates with each property
        const propertyCoordinates = { lat: 12.9716, lng: 77.5946 };
        
        const amenitiesByType: Record<string, any[]> = {};
        
        // Check cache first
        for (const type of typesArray) {
            const cachedAmenities = await amenityCache.get(id, type);
            
            if (cachedAmenities) {
                amenitiesByType[type] = cachedAmenities;
                continue;
            }
            
            // If not in cache, fetch from Google Maps API
            try {
                const places = await googleMapsService.searchNearbyPlaces(
                    propertyCoordinates,
                    type,
                    radiusNum
                );
                
                // Convert to our format and limit results
                const formattedPlaces = places.slice(0, limitNum).map((place: any) => ({
                    type,
                    name: place.name,
                    address: place.vicinity,
                    distance: '1.2 km', // This would be calculated with the Distance Matrix API
                    duration: '5 mins',  // This would be calculated with the Distance Matrix API
                    placeId: place.place_id,
                    rating: place.rating,
                    userRatingsTotal: place.user_ratings_total
                }));
                
                amenitiesByType[type] = formattedPlaces;
                
                // Save to cache for 1 hour
                await amenityCache.set(id, type, formattedPlaces, 3600);
                
            } catch (error: any) {
                console.error(`Error fetching ${type} amenities:`, error.message);
                amenitiesByType[type] = [];
            }
        }

        const response = {
            property: {
                id: property._id,
                title: property.title,
                coordinates: propertyCoordinates
            },
            amenities: amenitiesByType,
            searchRadius: radiusNum,
            timestamp: new Date().toISOString()
        };

        res.status(200).json(response);
        
    } catch (error: any) {
        console.error('Error in getNearbyAmenities:', error.message);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

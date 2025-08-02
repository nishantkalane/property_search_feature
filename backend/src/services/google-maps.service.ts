import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

export class GoogleMapsService {
    private apiKey: string;

    constructor(apiKey: string) {
        this.apiKey = apiKey;
    }

    async searchNearbyPlaces(
        location: { lat: number; lng: number },
        type: string,
        radius: number
    ): Promise<any> {
        try {
            const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json`;
            const response = await axios.get(url, {
                params: {
                    location: `${location.lat},${location.lng}`,
                    radius,
                    type,
                    key: this.apiKey
                }
            });

            if (response.data.status !== 'OK' && response.data.status !== 'ZERO_RESULTS') {
                throw new Error(`Google Maps API error: ${response.data.status}`);
            }

            return response.data.results;
        } catch (error: any) {
            console.error('Error searching nearby places:', error.message);
            throw error;
        }
    }

    async calculateDistance(
        origin: { lat: number; lng: number },
        destinations: { lat: number; lng: number }[]
    ): Promise<any> {
        try {
            const url = `https://maps.googleapis.com/maps/api/distancematrix/json`;
            const destinationsStr = destinations.map(d => `${d.lat},${d.lng}`).join('|');

            const response = await axios.get(url, {
                params: {
                    origins: `${origin.lat},${origin.lng}`,
                    destinations: destinationsStr,
                    mode: 'driving',
                    key: this.apiKey
                }
            });

            if (response.data.status !== 'OK') {
                throw new Error(`Google Maps API error: ${response.data.status}`);
            }

            return response.data.rows[0].elements;
        } catch (error: any) {
            console.error('Error calculating distance:', error.message);
            throw error;
        }
    }

    async getPlaceDetails(placeId: string): Promise<any> {
        try {
            const url = `https://maps.googleapis.com/maps/api/place/details/json`;
            const response = await axios.get(url, {
                params: {
                    place_id: placeId,
                    fields: 'name,rating,user_ratings_total,formatted_address,geometry',
                    key: this.apiKey
                }
            });

            if (response.data.status !== 'OK') {
                throw new Error(`Google Maps API error: ${response.data.status}`);
            }

            return response.data.result;
        } catch (error: any) {
            console.error('Error getting place details:', error.message);
            throw error;
        }
    }
}

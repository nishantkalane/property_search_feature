import { Schema, model, Document } from 'mongoose';

export interface INearbyAmenity extends Document {
    type: string;
    name: string;
    address: string;
    distance: string;
    duration: string;
    placeId: string;
    rating?: number;
    userRatingsTotal?: number;
}

const NearbyAmenitySchema = new Schema<INearbyAmenity>({
    type: { type: String, required: true },
    name: { type: String, required: true },
    address: { type: String, required: true },
    distance: { type: String, required: true },
    duration: { type: String, required: true },
    placeId: { type: String, required: true },
    rating: { type: Number },
    userRatingsTotal: { type: Number }
});

const NearbyAmenity = model<INearbyAmenity>('NearbyAmenity', NearbyAmenitySchema);

export default NearbyAmenity;

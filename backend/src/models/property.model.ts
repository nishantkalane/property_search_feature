import { Schema, model, Document } from 'mongoose';

interface ILocation {
  city: string;
  state: string;
  pincode: string;
}

export interface IProperty extends Document {
  title: string;
  description: string;
  price: number;
  location: ILocation;
  propertyType: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  amenities: string[];
  images: string[];
  listedDate: Date;
  status: string;
}

const LocationSchema = new Schema<ILocation>({
    city: { type: String, required: true },
    state: { type: String, required: true },
    pincode: { type: String, required: true },
});

const PropertySchema = new Schema<IProperty>({
  title: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  location: { type: LocationSchema, required: true },
  propertyType: { type: String, required: true },
  bedrooms: { type: Number, required: true },
  bathrooms: { type: Number, required: true },
  area: { type: Number, required: true },
  amenities: [{ type: String }],
  images: [{ type: String }],
  listedDate: { type: Date, default: Date.now },
  status: { type: String, default: 'available' },
});

PropertySchema.index({ 'location.city': 1 });
PropertySchema.index({ price: 1 });
PropertySchema.index({ listedDate: -1 });


const Property = model<IProperty>('Property', PropertySchema);

export default Property;

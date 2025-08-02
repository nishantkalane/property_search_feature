export interface NearbyAmenity {
  type: string;
  name: string;
  address: string;
  distance: string;
  duration: string;
  placeId: string;
  rating?: number;
  userRatingsTotal?: number;
}

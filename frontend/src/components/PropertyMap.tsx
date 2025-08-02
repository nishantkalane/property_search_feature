import { useState, useCallback } from 'react';
import { GoogleMap, LoadScript, Marker, InfoWindow, Circle } from '@react-google-maps/api';
import { Box, Paper, Typography, CircularProgress } from '@mui/material';
import { PropertyType } from '../types/property';
import { NearbyAmenity } from '../types/amenity';

interface PropertyMapProps {
  properties: PropertyType[];
  selectedProperty: PropertyType | null;
  nearbyAmenities: Record<string, NearbyAmenity[]>;
  onPropertySelect: (property: PropertyType) => void;
  onAmenityTypeToggle: (type: string) => void;
  activeAmenityTypes: string[];
}

interface MapStyle {
  width: string;
  height: string;
}

const mapContainerStyle: MapStyle = {
  width: '100%',
  height: '500px',
};

const PropertyMap: React.FC<PropertyMapProps> = ({
  properties,
  selectedProperty,
  nearbyAmenities,
  onPropertySelect,
  onAmenityTypeToggle,
  activeAmenityTypes,
}) => {
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [selectedMarker, setSelectedMarker] = useState<PropertyType | NearbyAmenity | null>(null);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  // Center map on Bangalore by default
  const center = {
    lat: 12.9716,
    lng: 77.5946,
  };

  const onLoad = useCallback((map: google.maps.Map) => {
    setMap(map);
    setIsLoaded(true);
  }, []);

  const onUnmount = useCallback(() => {
    setMap(null);
  }, []);

  // Function to determine marker color based on property type
  const getPropertyMarkerIcon = (property: PropertyType) => {
    return {
      path: google.maps.SymbolPath.CIRCLE,
      fillColor: selectedProperty && selectedProperty._id === property._id ? '#ff0000' : '#2196f3',
      fillOpacity: 0.8,
      strokeWeight: 2,
      strokeColor: '#ffffff',
      scale: 10,
    };
  };

  // Function to determine marker color based on amenity type
  const getAmenityMarkerIcon = (type: string) => {
    const colors: Record<string, string> = {
      school: '#4caf50',
      hospital: '#f44336',
      restaurant: '#ff9800',
      park: '#8bc34a',
      shopping_mall: '#9c27b0',
      default: '#795548',
    };

    return {
      path: google.maps.SymbolPath.CIRCLE,
      fillColor: colors[type] || colors.default,
      fillOpacity: 0.8,
      strokeWeight: 1,
      strokeColor: '#ffffff',
      scale: 8,
    };
  };

  if (!isLoaded) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Paper elevation={3} sx={{ p: 2, mb: 4 }}>
      <LoadScript googleMapsApiKey="YOUR_GOOGLE_MAPS_API_KEY">
        <GoogleMap
          mapContainerStyle={mapContainerStyle}
          center={selectedProperty ? { lat: 12.9716, lng: 77.5946 } : center}
          zoom={12}
          onLoad={onLoad}
          onUnmount={onUnmount}
        >
          {/* Property Markers */}
          {properties.map((property) => (
            <Marker
              key={property._id}
              position={{ lat: 12.9716, lng: 77.5946 }} // This would be property.coordinates in a real app
              icon={getPropertyMarkerIcon(property)}
              onClick={() => {
                setSelectedMarker(property);
                onPropertySelect(property);
              }}
            />
          ))}

          {/* Radius Circle around selected property */}
          {selectedProperty && (
            <Circle
              center={{ lat: 12.9716, lng: 77.5946 }} // This would be selectedProperty.coordinates in a real app
              radius={5000} // 5km radius
              options={{
                strokeColor: '#2196f3',
                strokeOpacity: 0.8,
                strokeWeight: 2,
                fillColor: '#2196f3',
                fillOpacity: 0.1,
              }}
            />
          )}

          {/* Amenity Markers */}
          {selectedProperty &&
            activeAmenityTypes.flatMap((type) => {
              const amenitiesOfType = nearbyAmenities[type] || [];
              return amenitiesOfType.map((amenity, index) => (
                <Marker
                  key={`${type}-${index}`}
                  position={{ lat: 12.9716 + (Math.random() * 0.02), lng: 77.5946 + (Math.random() * 0.02) }} // This would be amenity.coordinates in a real app
                  icon={getAmenityMarkerIcon(amenity.type)}
                  onClick={() => setSelectedMarker(amenity)}
                />
              ));
            })}

          {/* Info Window for selected marker */}
          {selectedMarker && (
            <InfoWindow
              position={{ lat: 12.9716, lng: 77.5946 }} // This would be marker.coordinates in a real app
              onCloseClick={() => setSelectedMarker(null)}
            >
              <Box sx={{ p: 1, maxWidth: 200 }}>
                {'title' in selectedMarker ? (
                  // Property info
                  <>
                    <Typography variant="subtitle1">{selectedMarker.title}</Typography>
                    <Typography variant="body2">₹{selectedMarker.price.toLocaleString()}</Typography>
                    <Typography variant="body2">{selectedMarker.bedrooms} bed, {selectedMarker.bathrooms} bath</Typography>
                  </>
                ) : (
                  // Amenity info
                  <>
                    <Typography variant="subtitle1">{selectedMarker.name}</Typography>
                    <Typography variant="body2">{selectedMarker.address}</Typography>
                    <Typography variant="body2">Distance: {selectedMarker.distance}</Typography>
                    <Typography variant="body2">Travel Time: {selectedMarker.duration}</Typography>
                    {selectedMarker.rating && (
                      <Typography variant="body2">Rating: {selectedMarker.rating}/5</Typography>
                    )}
                  </>
                )}
              </Box>
            </InfoWindow>
          )}
        </GoogleMap>
      </LoadScript>
    </Paper>
  );
};

export default PropertyMap;

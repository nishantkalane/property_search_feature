import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Typography, Grid, Paper, Box, Chip, Divider, Button, Card, CardContent, CircularProgress, Alert, Tabs, Tab } from '@mui/material';
import { PropertyService } from '../services/api';
import { PropertyType } from '../types/property';
import AmenityList from '../components/AmenityList';
import PropertyMap from '../components/PropertyMap';

const PropertyDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [property, setProperty] = useState<PropertyType | null>(null);
  const [nearbyAmenities, setNearbyAmenities] = useState<Record<string, any[]>>({});
  const [loading, setLoading] = useState<boolean>(true);
  const [amenitiesLoading, setAmenitiesLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<number>(0);
  const [activeAmenityTypes, setActiveAmenityTypes] = useState<string[]>([]);

  useEffect(() => {
    const fetchProperty = async () => {
      setLoading(true);
      
      try {
        if (id) {
          // Get property by ID
          const response = await PropertyService.getPropertyById(id);
          if (response.property) {
            setProperty(response.property);
            // Fetch amenities after finding the property
            fetchNearbyAmenities(response.property._id);
          } else {
            setError('Property not found');
          }
        } else {
          setError('Property ID is missing');
        }
      } catch (err: any) {
        setError(err.message || 'Failed to fetch property details');
        console.error('Error fetching property:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProperty();
  }, [id]);

  const fetchNearbyAmenities = async (propertyId: string) => {
    setAmenitiesLoading(true);
    
    try {
      const params = {
        types: 'school,hospital,restaurant,park,shopping_mall',
        radius: 5000,
        limit: 10
      };
      const response = await PropertyService.getNearbyAmenities(propertyId, params);
      setNearbyAmenities(response.amenities);
      setActiveAmenityTypes(Object.keys(response.amenities));
    } catch (err: any) {
      console.error('Error fetching amenities:', err);
    } finally {
      setAmenitiesLoading(false);
    }
  };

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  const handleAmenityTypeToggle = (type: string) => {
    setActiveAmenityTypes(prev => 
      prev.includes(type)
        ? prev.filter(t => t !== type)
        : [...prev, type]
    );
  };

  if (loading) {
    return (
      <Container sx={{ py: 4, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  if (error || !property) {
    return (
      <Container sx={{ py: 4 }}>
        <Alert severity="error">{error || 'Property not found'}</Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Grid container spacing={4}>
        <Grid item xs={12}>
          <Typography variant="h4" component="h1" gutterBottom>
            {property.title}
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" gutterBottom>
            {property.location.city}, {property.location.state}, {property.location.pincode}
          </Typography>
        </Grid>
        
        <Grid item xs={12} md={8}>
          <Box
            component="img"
            sx={{
              height: 400,
              width: '100%',
              objectFit: 'cover',
              borderRadius: 2,
              mb: 2
            }}
            alt={property.title}
            src={`https://source.unsplash.com/random/800x400/?house,${property.propertyType}`}
          />
          
          <Grid container spacing={2} sx={{ mb: 3 }}>
            {property.images.slice(0, 4).map((img, index) => (
              <Grid item xs={3} key={index}>
                <Box
                  component="img"
                  sx={{
                    height: 100,
                    width: '100%',
                    objectFit: 'cover',
                    borderRadius: 1,
                    cursor: 'pointer'
                  }}
                  alt={`${property.title} - Image ${index + 1}`}
                  src={`https://source.unsplash.com/random/200x100/?house,${index}`}
                />
              </Grid>
            ))}
          </Grid>
        </Grid>
        
        <Grid item xs={12} md={4}>
          <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
            <Typography variant="h4" color="primary" gutterBottom>
              ₹{property.price.toLocaleString()}
            </Typography>
            
            <Grid container spacing={2} sx={{ mb: 2 }}>
              <Grid item xs={4}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h5">{property.bedrooms}</Typography>
                  <Typography variant="body2">Bedrooms</Typography>
                </Box>
              </Grid>
              <Grid item xs={4}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h5">{property.bathrooms}</Typography>
                  <Typography variant="body2">Bathrooms</Typography>
                </Box>
              </Grid>
              <Grid item xs={4}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h5">{property.area}</Typography>
                  <Typography variant="body2">Sq. Ft.</Typography>
                </Box>
              </Grid>
            </Grid>
            
            <Divider sx={{ my: 2 }} />
            
            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle1" gutterBottom>Property Type</Typography>
              <Chip label={property.propertyType} color="primary" />
            </Box>
            
            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle1" gutterBottom>Listed On</Typography>
              <Typography variant="body2">
                {new Date(property.listedDate).toLocaleDateString()}
              </Typography>
            </Box>
            
            <Button variant="contained" color="primary" fullWidth>
              Contact Agent
            </Button>
          </Paper>
        </Grid>
        
        <Grid item xs={12}>
          <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
            <Typography variant="h5" gutterBottom>Description</Typography>
            <Typography variant="body1" paragraph>
              {property.description}
            </Typography>
            
            <Divider sx={{ my: 2 }} />
            
            <Typography variant="h5" gutterBottom>Amenities</Typography>
            <Grid container spacing={1}>
              {property.amenities.map((amenity, index) => (
                <Grid item key={index}>
                  <Chip label={amenity} />
                </Grid>
              ))}
            </Grid>
          </Paper>
        </Grid>
        
        <Grid item xs={12}>
          <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom>Nearby Amenities</Typography>
            
            <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}>
              <Tabs value={activeTab} onChange={handleTabChange} aria-label="amenities tabs">
                <Tab label="Map View" />
                <Tab label="List View" />
              </Tabs>
            </Box>
            
            <div role="tabpanel" hidden={activeTab !== 0}>
              {activeTab === 0 && (
                <PropertyMap
                  properties={[property]}
                  selectedProperty={property}
                  nearbyAmenities={nearbyAmenities}
                  onPropertySelect={() => {}}
                  onAmenityTypeToggle={handleAmenityTypeToggle}
                  activeAmenityTypes={activeAmenityTypes}
                />
              )}
            </div>
            
            <div role="tabpanel" hidden={activeTab !== 1}>
              {activeTab === 1 && (
                <AmenityList
                  amenities={nearbyAmenities}
                  loading={amenitiesLoading}
                  propertyLocation={{ lat: 12.9716, lng: 77.5946 }} // This would be property.coordinates in a real app
                />
              )}
            </div>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default PropertyDetails;

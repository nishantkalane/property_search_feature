import { Grid, Box, Typography, CircularProgress, Alert } from '@mui/material';
import PropertyCard from './PropertyCard';
import { PropertyType } from '../types/property';

interface PropertyGridProps {
  properties: PropertyType[];
  loading: boolean;
  error: string | null;
  onPropertySelect: (id: string) => void;
  onShowAmenities: (id: string) => void;
}

const PropertyGrid: React.FC<PropertyGridProps> = ({ 
  properties, 
  loading, 
  error, 
  onPropertySelect,
  onShowAmenities
}) => {
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mb: 4 }}>
        {error}
      </Alert>
    );
  }

  if (properties.length === 0) {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h6">No properties found matching your criteria.</Typography>
      </Box>
    );
  }

  return (
    <Grid container spacing={3}>
      {properties.map((property) => (
        <Grid item key={property._id} xs={12} sm={6} md={4}>
          <PropertyCard 
            property={property} 
            onClick={onPropertySelect} 
            onShowAmenities={onShowAmenities} 
          />
        </Grid>
      ))}
    </Grid>
  );
};

export default PropertyGrid;

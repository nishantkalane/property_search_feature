import { Accordion, AccordionSummary, AccordionDetails, Typography, List, ListItem, ListItemText, Chip, Box, CircularProgress, Card, CardContent, Button, Divider, Grid } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import DirectionsIcon from '@mui/icons-material/Directions';
import { NearbyAmenity } from '../types/amenity';

interface AmenityListProps {
  amenities: Record<string, NearbyAmenity[]>;
  loading: boolean;
  propertyLocation: { lat: number; lng: number };
}

interface AmenityCardProps {
  amenity: NearbyAmenity;
  onDirections: () => void;
}

// Individual amenity card component
const AmenityCard: React.FC<AmenityCardProps> = ({ amenity, onDirections }) => {
  return (
    <Card variant="outlined" sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="h6">{amenity.name}</Typography>
        <Typography variant="body2" color="text.secondary">{amenity.address}</Typography>
        
        <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Chip 
              label={`${amenity.distance}`} 
              size="small" 
              sx={{ mr: 1 }} 
            />
            <Chip 
              label={`${amenity.duration}`} 
              size="small" 
              color="primary" 
            />
          </Box>
          
          {amenity.rating && (
            <Chip 
              label={`★ ${amenity.rating}`} 
              size="small" 
              color="secondary"
              sx={{ ml: 1 }} 
            />
          )}
        </Box>
        
        <Button 
          startIcon={<DirectionsIcon />}
          onClick={onDirections}
          size="small"
          sx={{ mt: 1 }}
        >
          Get Directions
        </Button>
      </CardContent>
    </Card>
  );
};

const AmenityList: React.FC<AmenityListProps> = ({ amenities, loading, propertyLocation }) => {
  const handleDirections = (amenity: NearbyAmenity) => {
    // In a real app, this would open Google Maps directions
    window.open(`https://www.google.com/maps/dir/?api=1&origin=${propertyLocation.lat},${propertyLocation.lng}&destination=${amenity.address}&travelmode=driving`, '_blank');
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  const amenityTypes = Object.keys(amenities);

  if (amenityTypes.length === 0) {
    return (
      <Typography variant="body1" sx={{ p: 2 }}>
        No nearby amenities found.
      </Typography>
    );
  }

  return (
    <Box>
      {amenityTypes.map((type) => (
        <Accordion key={type} defaultExpanded>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h6" sx={{ textTransform: 'capitalize' }}>
              {type} ({amenities[type].length})
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Grid container spacing={2}>
              {amenities[type].map((amenity, index) => (
                <Grid item xs={12} sm={6} key={index}>
                  <AmenityCard 
                    amenity={amenity} 
                    onDirections={() => handleDirections(amenity)} 
                  />
                </Grid>
              ))}
            </Grid>
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
};

export default AmenityList;

import { Card, CardContent, CardMedia, Typography, Button, Box, Chip, Grid } from '@mui/material';
import { PropertyType } from '../types/property';

interface PropertyCardProps {
  property: PropertyType;
  onClick: (id: string) => void;
  onShowAmenities: (id: string) => void;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property, onClick, onShowAmenities }) => {
  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardMedia
        component="img"
        height="200"
        image={`https://source.unsplash.com/random/400x200/?house,${property.propertyType}`}
        alt={property.title}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography gutterBottom variant="h5" component="div">
          {property.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {property.description.substring(0, 100)}...
        </Typography>
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
          <Typography variant="h6" color="primary">
            ₹{property.price.toLocaleString()}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {property.location.city}, {property.location.state}
          </Typography>
        </Box>
        
        <Grid container spacing={1} sx={{ mb: 2 }}>
          <Grid item>
            <Chip label={`${property.bedrooms} Bed`} size="small" />
          </Grid>
          <Grid item>
            <Chip label={`${property.bathrooms} Bath`} size="small" />
          </Grid>
          <Grid item>
            <Chip label={`${property.area} sqft`} size="small" />
          </Grid>
          <Grid item>
            <Chip label={property.propertyType} size="small" color="primary" />
          </Grid>
        </Grid>
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Button size="small" onClick={() => onClick(property._id)}>View Details</Button>
          <Button size="small" color="secondary" onClick={() => onShowAmenities(property._id)}>Nearby Amenities</Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default PropertyCard;

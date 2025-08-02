import { useState } from 'react';
import { TextField, FormControl, InputLabel, Select, MenuItem, Button, Grid, Paper, Typography, SelectChangeEvent, Slider, Box } from '@mui/material';

export interface SearchFilters {
  city: string;
  minPrice: number | '';
  maxPrice: number | '';
  propertyType: string;
  minBedrooms: number | '';
}

interface SearchProps {
  onSearch: (filters: SearchFilters) => void;
}

const SearchComponent: React.FC<SearchProps> = ({ onSearch }) => {
  const [filters, setFilters] = useState<SearchFilters>({
    city: '',
    minPrice: '',
    maxPrice: '',
    propertyType: '',
    minBedrooms: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
  };

  const handleSelectChange = (e: SelectChangeEvent) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
  };

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const numValue = value === '' ? '' : Number(value);
    setFilters({ ...filters, [name]: numValue });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(filters);
  };

  return (
    <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
      <Typography variant="h5" gutterBottom>
        Find Your Dream Property
      </Typography>
      <form onSubmit={handleSubmit}>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth
              label="City"
              name="city"
              value={filters.city}
              onChange={handleChange}
              variant="outlined"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <FormControl fullWidth variant="outlined">
              <InputLabel>Property Type</InputLabel>
              <Select
                name="propertyType"
                value={filters.propertyType}
                onChange={handleSelectChange}
                label="Property Type"
              >
                <MenuItem value="">All Types</MenuItem>
                <MenuItem value="apartment">Apartment</MenuItem>
                <MenuItem value="house">House</MenuItem>
                <MenuItem value="villa">Villa</MenuItem>
                <MenuItem value="penthouse">Penthouse</MenuItem>
                <MenuItem value="bungalow">Bungalow</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              type="number"
              label="Min Price"
              name="minPrice"
              value={filters.minPrice}
              onChange={handleNumberChange}
              variant="outlined"
              InputProps={{ inputProps: { min: 0 } }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              type="number"
              label="Max Price"
              name="maxPrice"
              value={filters.maxPrice}
              onChange={handleNumberChange}
              variant="outlined"
              InputProps={{ inputProps: { min: 0 } }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <FormControl fullWidth variant="outlined">
              <InputLabel>Min Bedrooms</InputLabel>
              <Select
                name="minBedrooms"
                value={filters.minBedrooms === '' ? '' : filters.minBedrooms.toString()}
                onChange={handleSelectChange}
                label="Min Bedrooms"
              >
                <MenuItem value="">Any</MenuItem>
                <MenuItem value="1">1+</MenuItem>
                <MenuItem value="2">2+</MenuItem>
                <MenuItem value="3">3+</MenuItem>
                <MenuItem value="4">4+</MenuItem>
                <MenuItem value="5">5+</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12}>
            <Button variant="contained" color="primary" type="submit" fullWidth>
              Search
            </Button>
          </Grid>
        </Grid>
      </form>
    </Paper>
  );
};

export default SearchComponent;

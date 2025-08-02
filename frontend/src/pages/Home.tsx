import { useState, useEffect, useCallback } from 'react';
import { Container, Typography, Box, Grid, Tabs, Tab, CircularProgress, Divider, Chip, Paper, ToggleButton, ToggleButtonGroup } from '@mui/material';
import SearchComponent, { SearchFilters } from '../components/SearchComponent';
import PropertyGrid from '../components/PropertyGrid';
import PaginationComponent from '../components/PaginationComponent';
import PropertyMap from '../components/PropertyMap';
import { PropertyType } from '../types/property';
import { PropertyService } from '../services/api';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const [properties, setProperties] = useState<PropertyType[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [filters, setFilters] = useState<SearchFilters>({
    city: '',
    minPrice: '',
    maxPrice: '',
    propertyType: '',
    minBedrooms: ''
  });
  const [selectedProperty, setSelectedProperty] = useState<PropertyType | null>(null);
  const [nearbyAmenities, setNearbyAmenities] = useState<Record<string, any[]>>({});
  const [activeAmenityTypes, setActiveAmenityTypes] = useState<string[]>([]);

  const navigate = useNavigate();

  const fetchProperties = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      let queryParams = new URLSearchParams();
      
      if (filters.city) queryParams.append('city', filters.city);
      if (filters.minPrice !== '') queryParams.append('minPrice', filters.minPrice.toString());
      if (filters.maxPrice !== '') queryParams.append('maxPrice', filters.maxPrice.toString());
      if (filters.propertyType) queryParams.append('propertyType', filters.propertyType);
      if (filters.minBedrooms !== '') queryParams.append('minBedrooms', filters.minBedrooms.toString());
      
      queryParams.append('page', currentPage.toString());
      queryParams.append('limit', '9');
      queryParams.append('sortBy', 'date');

      const response = await PropertyService.searchProperties(Object.fromEntries(queryParams));
      
      setProperties(response.properties);
      setTotalPages(response.totalPages);
      
      if (response.data.properties.length > 0 && !selectedProperty) {
        setSelectedProperty(response.data.properties[0]);
      }
      
    } catch (err: any) {
      setError(err.message || 'Failed to fetch properties');
      console.error('Error fetching properties:', err);
    } finally {
      setLoading(false);
    }
  }, [filters, currentPage, selectedProperty]);

  useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);

  const handleSearch = (newFilters: SearchFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePropertySelect = (property: PropertyType) => {
    setSelectedProperty(property);
  };

  const handlePropertyClick = (id: string) => {
    navigate(`/property/${id}`);
  };

  const handleShowAmenities = async (id: string) => {
    try {
      const params = {
        types: 'school,hospital,restaurant',
        radius: 5000,
        limit: 10
      };
      const response = await PropertyService.getNearbyAmenities(id, params);
      setNearbyAmenities(response.amenities);
      setActiveAmenityTypes(Object.keys(response.data.amenities));
      
      // Find and select the property
      const property = properties.find(p => p._id === id);
      if (property) {
        setSelectedProperty(property);
      }
      
      // Switch to map view
      setViewMode('map');
    } catch (err: any) {
      console.error('Error fetching amenities:', err);
    }
  };

  const handleAmenityTypeToggle = (type: string) => {
    setActiveAmenityTypes(prev => 
      prev.includes(type)
        ? prev.filter(t => t !== type)
        : [...prev, type]
    );
  };

  const handleViewModeChange = (event: React.MouseEvent<HTMLElement>, newMode: 'grid' | 'map' | null) => {
    if (newMode !== null) {
      setViewMode(newMode);
    }
  };

  return (
    <Container maxWidth="lg">
      <Typography variant="h4" component="h1" gutterBottom sx={{ mt: 4 }}>
        Find Your Perfect Property
      </Typography>
      
      <SearchComponent onSearch={handleSearch} />
      
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h5" component="h2">
          {loading ? 'Searching...' : `${properties.length} Properties Found`}
        </Typography>
        
        <ToggleButtonGroup
          value={viewMode}
          exclusive
          onChange={handleViewModeChange}
          aria-label="view mode"
        >
          <ToggleButton value="grid" aria-label="grid view">
            Grid
          </ToggleButton>
          <ToggleButton value="map" aria-label="map view">
            Map
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>
      
      {viewMode === 'grid' ? (
        <PropertyGrid 
          properties={properties} 
          loading={loading} 
          error={error}
          onPropertySelect={handlePropertyClick}
          onShowAmenities={handleShowAmenities}
        />
      ) : (
        <PropertyMap
          properties={properties}
          selectedProperty={selectedProperty}
          nearbyAmenities={nearbyAmenities}
          onPropertySelect={handlePropertySelect}
          onAmenityTypeToggle={handleAmenityTypeToggle}
          activeAmenityTypes={activeAmenityTypes}
        />
      )}
      
      {!loading && properties.length > 0 && (
        <PaginationComponent
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}
    </Container>
  );
};

export default Home;

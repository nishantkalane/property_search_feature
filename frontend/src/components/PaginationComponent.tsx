import { Box, Pagination, Typography } from '@mui/material';

interface PaginationComponentProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const PaginationComponent: React.FC<PaginationComponentProps> = ({ 
  currentPage, 
  totalPages, 
  onPageChange 
}) => {
  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    onPageChange(value);
  };

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', my: 4 }}>
      <Pagination 
        count={totalPages} 
        page={currentPage} 
        onChange={handleChange} 
        color="primary" 
        showFirstButton 
        showLastButton
      />
      <Typography variant="body2" sx={{ ml: 2 }}>
        Page {currentPage} of {totalPages}
      </Typography>
    </Box>
  );
};

export default PaginationComponent;

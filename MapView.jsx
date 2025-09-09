import React, { useState, useEffect } from 'react';
import { Box, Typography, CircularProgress } from '@mui/material';

const MapView = ({ destination, itinerary }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate map loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    
    return () => clearTimeout(timer);
  }, [destination]);

  // For demo purposes - replace with actual map integration
  const renderMap = () => {
    if (!destination) {
      return (
        <Box 
          display="flex" 
          alignItems="center" 
          justifyContent="center" 
          height="100%"
          sx={{ color: 'text.secondary' }}
        >
          <Typography>Enter a destination to view map</Typography>
        </Box>
      );
    }

    if (isLoading) {
      return (
        <Box 
          display="flex" 
          alignItems="center" 
          justifyContent="center" 
          height="100%"
        >
          <CircularProgress />
        </Box>
      );
    }

    // Placeholder map - replace with actual map component
    return (
      <Box
        sx={{
          height: '100%',
          width: '100%',
          background: 'linear-gradient(45deg, #e3f2fd, #bbdefb)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          borderRadius: 1,
        }}
      >
        <Typography variant="h6" color="primary">
          📍 {destination}
        </Typography>
        
        {/* Placeholder pins for itinerary locations */}
        {itinerary?.days && (
          <>
            <Box
              sx={{
                position: 'absolute',
                top: '20%',
                left: '30%',
                width: 8,
                height: 8,
                bgcolor: 'error.main',
                borderRadius: '50%',
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                top: '60%',
                right: '25%',
                width: 8,
                height: 8,
                bgcolor: 'warning.main',
                borderRadius: '50%',
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                bottom: '25%',
                left: '45%',
                width: 8,
                height: 8,
                bgcolor: 'success.main',
                borderRadius: '50%',
              }}
            />
          </>
        )}
      </Box>
    );
  };

  return (
    <Box sx={{ height: '100%', minHeight: 250 }}>
      {renderMap()}
    </Box>
  );
};

export default MapView;
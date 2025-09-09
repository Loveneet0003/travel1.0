import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Box, Snackbar, Alert } from '@mui/material';
import Header from './components/Header';
import Home from './pages/Home';
import PlanTrip from './pages/PlanTrip';
import MyTrips from './pages/MyTrips';
import Profile from './pages/Profile';
import { AuthProvider } from './contexts/AuthContext';

function App() {
  const [notification, setNotification] = useState({ open: false, message: '', type: 'info' });

  const showNotification = (message, type = 'info') => {
    setNotification({ open: true, message, type });
  };

  const closeNotification = () => {
    setNotification({ ...notification, open: false });
  };

  return (
    <AuthProvider>
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/plan" element={<PlanTrip showNotification={showNotification} />} />
          <Route path="/trips" element={<MyTrips />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        
        <Snackbar
          open={notification.open}
          autoHideDuration={6000}
          onClose={closeNotification}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
          <Alert 
            onClose={closeNotification} 
            severity={notification.type}
            variant="filled"
          >
            {notification.message}
          </Alert>
        </Snackbar>
      </Box>
    </AuthProvider>
  );
}

export default App;
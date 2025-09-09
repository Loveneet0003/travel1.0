import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Button,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Chip,
  TextField,
  InputAdornment,
  Paper,
} from '@mui/material';
import {
  Search,
  TravelExplore,
  AutoAwesome,
  Schedule,
  LocationOn,
  Star,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const features = [
    {
      icon: <AutoAwesome sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'AI-Powered Planning',
      description: 'Get personalized itineraries based on your preferences, budget, and travel style.',
    },
    {
      icon: <Schedule sx={{ fontSize: 40, color: 'secondary.main' }} />,
      title: 'Real-Time Updates',
      description: 'Stay informed with live flight, weather, and traffic updates that adapt your plans.',
    },
    {
      icon: <LocationOn sx={{ fontSize: 40, color: 'error.main' }} />,
      title: 'Smart Recommendations',
      description: 'Discover hidden gems and local favorites with our intelligent recommendation engine.',
    },
  ];

  const popularDestinations = [
    {
      name: 'Goa, India',
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop',
      rating: 4.8,
      trips: '12,450 trips planned',
      tags: ['Beach', 'Nightlife', 'Adventure'],
    },
    {
      name: 'Himachal Pradesh',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
      rating: 4.9,
      trips: '8,230 trips planned',
      tags: ['Mountains', 'Trekking', 'Nature'],
    },
    {
      name: 'Kerala Backwaters',
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=400&h=300&fit=crop',
      rating: 4.7,
      trips: '6,890 trips planned',
      tags: ['Nature', 'Culture', 'Relaxation'],
    },
  ];

  const handleQuickSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/plan?query=${encodeURIComponent(searchQuery)}`);
    } else {
      navigate('/plan');
    }
  };

  return (
    <Box>
      {/* Hero Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Box textAlign="center" mb={6}>
            <Typography
              variant="h1"
              component="h1"
              gutterBottom
              sx={{
                background: 'linear-gradient(45deg, #2563eb, #10b981)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 3,
              }}
            >
              Plan Your Perfect Trip with AI
            </Typography>
            <Typography
              variant="h5"
              color="text.secondary"
              sx={{ mb: 4, maxWidth: 600, mx: 'auto' }}
            >
              Get personalized itineraries, real-time updates, and smart recommendations
              all powered by artificial intelligence.
            </Typography>

            <Paper
              elevation={3}
              sx={{
                p: 2,
                mb: 4,
                maxWidth: 600,
                mx: 'auto',
                display: 'flex',
                alignItems: 'center',
                gap: 2,
              }}
            >
              <TextField
                fullWidth
                placeholder="Where would you like to go? (e.g., 'Beach vacation in Goa for 3 days')"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleQuickSearch()}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search color="primary" />
                    </InputAdornment>
                  ),
                }}
                variant="outlined"
                sx={{ '& .MuiOutlinedInput-root': { border: 'none' } }}
              />
              <Button
                variant="contained"
                size="large"
                onClick={handleQuickSearch}
                sx={{ minWidth: 120 }}
              >
                Plan Trip
              </Button>
            </Paper>

            <Box display="flex" justifyContent="center" gap={2} flexWrap="wrap">
              {['Budget Travel', 'Luxury Escape', 'Adventure', 'Family Fun', 'Solo Journey'].map((tag) => (
                <Chip
                  key={tag}
                  label={tag}
                  onClick={() => navigate(`/plan?category=${tag.toLowerCase()}`)}
                  sx={{
                    cursor: 'pointer',
                    '&:hover': { backgroundColor: 'primary.light', color: 'white' },
                  }}
                />
              ))}
            </Box>
          </Box>
        </motion.div>

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Grid container spacing={4} sx={{ mb: 8 }}>
            {features.map((feature, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Card
                  elevation={0}
                  sx={{
                    p: 3,
                    textAlign: 'center',
                    height: '100%',
                    border: '1px solid',
                    borderColor: 'divider',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: 4,
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  <Box mb={2}>{feature.icon}</Box>
                  <Typography variant="h6" gutterBottom fontWeight={600}>
                    {feature.title}
                  </Typography>
                  <Typography color="text.secondary">
                    {feature.description}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </motion.div>

        {/* Popular Destinations */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Typography variant="h3" textAlign="center" gutterBottom sx={{ mb: 4 }}>
            Popular Destinations
          </Typography>
          <Grid container spacing={3}>
            {popularDestinations.map((destination, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Card
                  sx={{
                    cursor: 'pointer',
                    '&:hover': {
                      transform: 'scale(1.02)',
                      boxShadow: 6,
                    },
                    transition: 'all 0.3s ease',
                  }}
                  onClick={() => navigate(`/plan?destination=${destination.name}`)}
                >
                  <CardMedia
                    component="img"
                    height="200"
                    image={destination.image}
                    alt={destination.name}
                  />
                  <CardContent>
                    <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                      <Typography variant="h6" fontWeight={600}>
                        {destination.name}
                      </Typography>
                      <Box display="flex" alignItems="center" gap={0.5}>
                        <Star sx={{ fontSize: 18, color: 'warning.main' }} />
                        <Typography variant="body2">{destination.rating}</Typography>
                      </Box>
                    </Box>
                    <Typography variant="body2" color="text.secondary" mb={1}>
                      {destination.trips}
                    </Typography>
                    <Box display="flex" gap={1} flexWrap="wrap">
                      {destination.tags.map((tag) => (
                        <Chip key={tag} label={tag} size="small" variant="outlined" />
                      ))}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Box
            textAlign="center"
            sx={{
              mt: 8,
              p: 6,
              bgcolor: 'primary.main',
              borderRadius: 3,
              color: 'white',
            }}
          >
            <TravelExplore sx={{ fontSize: 60, mb: 2 }} />
            <Typography variant="h4" gutterBottom>
              Ready to Start Your Journey?
            </Typography>
            <Typography variant="h6" sx={{ mb: 3, opacity: 0.9 }}>
              Join thousands of travelers who trust TravelAI for their perfect trips
            </Typography>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate('/plan')}
              sx={{
                bgcolor: 'white',
                color: 'primary.main',
                '&:hover': { bgcolor: 'grey.100' },
                px: 4,
                py: 1.5,
              }}
            >
              Start Planning Now
            </Button>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Home;
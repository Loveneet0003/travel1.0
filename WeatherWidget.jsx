import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CircularProgress,
  Alert,
} from '@mui/material';
import {
  WbSunny,
  Cloud,
  Grain,
  Thermostat,
  Opacity,
  Air,
} from '@mui/icons-material';

const WeatherWidget = ({ destination }) => {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (destination) {
      fetchWeather();
    }
  }, [destination]);

  const fetchWeather = async () => {
    setLoading(true);
    setError(null);

    try {
      // Simulate API call - replace with actual weather service
      setTimeout(() => {
        // Mock weather data
        setWeather({
          temperature: 28,
          condition: 'sunny',
          humidity: 65,
          windSpeed: 12,
          description: 'Sunny and pleasant',
        });

        setForecast([
          { day: 'Today', temp: 28, condition: 'sunny', icon: '☀️' },
          { day: 'Tomorrow', temp: 26, condition: 'cloudy', icon: '⛅' },
          { day: 'Day 3', temp: 24, condition: 'rainy', icon: '🌧️' },
          { day: 'Day 4', temp: 29, condition: 'sunny', icon: '☀️' },
          { day: 'Day 5', temp: 27, condition: 'partly-cloudy', icon: '⛅' },
        ]);
        
        setLoading(false);
      }, 1500);
    } catch (err) {
      setError('Failed to fetch weather data');
      setLoading(false);
    }
  };

  const getWeatherIcon = (condition) => {
    const icons = {
      sunny: <WbSunny sx={{ color: '#ffb74d', fontSize: 30 }} />,
      cloudy: <Cloud sx={{ color: '#90a4ae', fontSize: 30 }} />,
      rainy: <Grain sx={{ color: '#64b5f6', fontSize: 30 }} />,
      'partly-cloudy': <Cloud sx={{ color: '#ffb74d', fontSize: 30 }} />,
    };
    return icons[condition] || <WbSunny sx={{ fontSize: 30 }} />;
  };

  if (!destination) {
    return (
      <Box textAlign="center" py={2}>
        <Typography color="text.secondary">
          Enter a destination to see weather
        </Typography>
      </Box>
    );
  }

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" py={2}>
        <CircularProgress size={24} />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mb: 2 }}>
        {error}
      </Alert>
    );
  }

  return (
    <Box>
      {weather && (
        <Card sx={{ mb: 2, bgcolor: 'primary.light', color: 'white' }}>
          <CardContent>
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Box>
                <Typography variant="h3" fontWeight="bold">
                  {weather.temperature}°C
                </Typography>
                <Typography variant="body1" sx={{ opacity: 0.9 }}>
                  {weather.description}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  {destination}
                </Typography>
              </Box>
              {getWeatherIcon(weather.condition)}
            </Box>
            
            <Grid container spacing={2} sx={{ mt: 2 }}>
              <Grid item xs={6}>
                <Box display="flex" alignItems="center" gap={1}>
                  <Opacity sx={{ fontSize: 16 }} />
                  <Typography variant="body2">
                    Humidity: {weather.humidity}%
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box display="flex" alignItems="center" gap={1}>
                  <Air sx={{ fontSize: 16 }} />
                  <Typography variant="body2">
                    Wind: {weather.windSpeed} km/h
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      )}

      {forecast.length > 0 && (
        <Box>
          <Typography variant="subtitle1" gutterBottom>
            5-Day Forecast
          </Typography>
          <Grid container spacing={1}>
            {forecast.map((day, index) => (
              <Grid item xs={12} key={index}>
                <Card variant="outlined" sx={{ p: 1 }}>
                  <Box display="flex" justifyContent="space-between" alignItems="center">
                    <Typography variant="body2" fontWeight={600}>
                      {day.day}
                    </Typography>
                    <Box display="flex" alignItems="center" gap={1}>
                      <Typography variant="body2">
                        {day.temp}°C
                      </Typography>
                      <span style={{ fontSize: '16px' }}>{day.icon}</span>
                    </Box>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}
    </Box>
  );
};

export default WeatherWidget;
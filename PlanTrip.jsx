import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Paper,
  Grid,
  TextField,
  Button,
  Slider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Card,
  CardContent,
  CircularProgress,
  Divider,
} from '@mui/material';
import {
  Send,
  Mic,
  MicOff,
  AutoAwesome,
  LocationOn,
  Schedule,
  AttachMoney,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import ChatInterface from '../components/ChatInterface';
import ItineraryDisplay from '../components/ItineraryDisplay';
import MapView from '../components/MapView';
import WeatherWidget from '../components/WeatherWidget';
import { useAI } from '../hooks/useAI';

const PlanTrip = ({ showNotification }) => {
  const [preferences, setPreferences] = useState({
    destination: '',
    duration: 3,
    budget: [5000, 25000],
    travelStyle: 'balanced',
    interests: [],
    travelers: 2,
    accommodation: 'hotel',
  });

  const [chatMessages, setChatMessages] = useState([
    {
      type: 'ai',
      content: "Hi! I'm your AI travel assistant. Tell me about your dream trip and I'll create a personalized itinerary for you!",
      timestamp: new Date(),
    }
  ]);

  const [currentMessage, setCurrentMessage] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [generatedItinerary, setGeneratedItinerary] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const { generateItinerary } = useAI();

  const interestOptions = [
    'Adventure', 'Culture', 'Food', 'Nature', 'History',
    'Nightlife', 'Photography', 'Shopping', 'Relaxation', 'Sports'
  ];

  const travelStyles = [
    { value: 'budget', label: 'Budget Traveler' },
    { value: 'balanced', label: 'Balanced' },
    { value: 'luxury', label: 'Luxury' },
    { value: 'adventure', label: 'Adventure' },
    { value: 'cultural', label: 'Cultural' },
  ];

  const handleSendMessage = async () => {
    if (!currentMessage.trim()) return;

    const userMessage = {
      type: 'user',
      content: currentMessage,
      timestamp: new Date(),
    };

    setChatMessages(prev => [...prev, userMessage]);
    setCurrentMessage('');
    setIsGenerating(true);

    try {
      // Simulate AI response - replace with actual AI service call
      const aiResponse = await generateItinerary({
        message: currentMessage,
        preferences,
      });

      setChatMessages(prev => [...prev, {
        type: 'ai',
        content: aiResponse.message,
        timestamp: new Date(),
      }]);

      if (aiResponse.itinerary) {
        setGeneratedItinerary(aiResponse.itinerary);
      }
    } catch (error) {
      showNotification?.('Failed to generate response. Please try again.', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleQuickPlan = async () => {
    if (!preferences.destination) {
      showNotification?.('Please enter a destination first.', 'warning');
      return;
    }

    setIsGenerating(true);

    try {
      const quickPlanMessage = `Plan a ${preferences.duration}-day trip to ${preferences.destination} for ${preferences.travelers} people with a budget of ₹${preferences.budget[0]}-${preferences.budget[1]}. Travel style: ${preferences.travelStyle}. Interests: ${preferences.interests.join(', ')}.`;

      setChatMessages(prev => [...prev, {
        type: 'user',
        content: quickPlanMessage,
        timestamp: new Date(),
      }]);

      const result = await generateItinerary({
        message: quickPlanMessage,
        preferences,
      });

      setChatMessages(prev => [...prev, {
        type: 'ai',
        content: result.message,
        timestamp: new Date(),
      }]);

      setGeneratedItinerary(result.itinerary);
      showNotification?.('Itinerary generated successfully!', 'success');
    } catch (error) {
      showNotification?.('Failed to generate itinerary. Please try again.', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  const toggleInterest = (interest) => {
    setPreferences(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Grid container spacing={3}>
        {/* Left Panel - Preferences */}
        <Grid item xs={12} lg={3}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Paper elevation={2} sx={{ p: 3, mb: 2 }}>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <AutoAwesome color="primary" />
                Trip Preferences
              </Typography>
              
              <TextField
                fullWidth
                label="Destination"
                value={preferences.destination}
                onChange={(e) => setPreferences(prev => ({ ...prev, destination: e.target.value }))}
                sx={{ mb: 2 }}
                placeholder="e.g., Goa, Paris, Tokyo"
              />

              <Box sx={{ mb: 2 }}>
                <Typography gutterBottom>Duration: {preferences.duration} days</Typography>
                <Slider
                  value={preferences.duration}
                  onChange={(e, newValue) => setPreferences(prev => ({ ...prev, duration: newValue }))}
                  min={1}
                  max={30}
                  marks={[
                    { value: 1, label: '1d' },
                    { value: 7, label: '1w' },
                    { value: 14, label: '2w' },
                    { value: 30, label: '1m' },
                  ]}
                />
              </Box>

              <Box sx={{ mb: 2 }}>
                <Typography gutterBottom>
                  Budget: ₹{preferences.budget[0].toLocaleString()} - ₹{preferences.budget[1].toLocaleString()}
                </Typography>
                <Slider
                  value={preferences.budget}
                  onChange={(e, newValue) => setPreferences(prev => ({ ...prev, budget: newValue }))}
                  valueLabelDisplay="auto"
                  min={1000}
                  max={200000}
                  step={1000}
                />
              </Box>

              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Travel Style</InputLabel>
                <Select
                  value={preferences.travelStyle}
                  onChange={(e) => setPreferences(prev => ({ ...prev, travelStyle: e.target.value }))}
                >
                  {travelStyles.map((style) => (
                    <MenuItem key={style.value} value={style.value}>
                      {style.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <Box sx={{ mb: 2 }}>
                <Typography gutterBottom>Interests</Typography>
                <Box display="flex" flexWrap="wrap" gap={1}>
                  {interestOptions.map((interest) => (
                    <Chip
                      key={interest}
                      label={interest}
                      onClick={() => toggleInterest(interest)}
                      color={preferences.interests.includes(interest) ? 'primary' : 'default'}
                      variant={preferences.interests.includes(interest) ? 'filled' : 'outlined'}
                      size="small"
                    />
                  ))}
                </Box>
              </Box>

              <TextField
                fullWidth
                type="number"
                label="Number of Travelers"
                value={preferences.travelers}
                onChange={(e) => setPreferences(prev => ({ ...prev, travelers: parseInt(e.target.value) || 1 }))}
                sx={{ mb: 3 }}
                inputProps={{ min: 1, max: 20 }}
              />

              <Button
                fullWidth
                variant="contained"
                size="large"
                onClick={handleQuickPlan}
                disabled={isGenerating || !preferences.destination}
                startIcon={isGenerating ? <CircularProgress size={20} /> : <AutoAwesome />}
              >
                {isGenerating ? 'Generating...' : 'Quick Plan'}
              </Button>
            </Paper>
          </motion.div>
        </Grid>

        {/* Middle Panel - Chat Interface */}
        <Grid item xs={12} lg={6}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Paper elevation={2} sx={{ height: 600, display: 'flex', flexDirection: 'column' }}>
              <Box sx={{ p: 2, bgcolor: 'primary.main', color: 'white', borderRadius: '4px 4px 0 0' }}>
                <Typography variant="h6">AI Travel Assistant</Typography>
              </Box>
              
              <Box sx={{ flexGrow: 1, overflow: 'auto', p: 2 }}>
                <ChatInterface messages={chatMessages} isGenerating={isGenerating} />
              </Box>

              <Divider />

              <Box sx={{ p: 2 }}>
                <Box display="flex" gap={1} alignItems="center">
                  <TextField
                    fullWidth
                    placeholder="Describe your ideal trip..."
                    value={currentMessage}
                    onChange={(e) => setCurrentMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage()}
                    multiline
                    maxRows={3}
                    variant="outlined"
                  />
                  <Button
                    variant="contained"
                    onClick={handleSendMessage}
                    disabled={isGenerating || !currentMessage.trim()}
                    sx={{ minWidth: 56, height: 56 }}
                  >
                    <Send />
                  </Button>
                </Box>
              </Box>
            </Paper>
          </motion.div>
        </Grid>

        {/* Right Panel - Map and Weather */}
        <Grid item xs={12} lg={3}>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Paper elevation={2} sx={{ p: 2, mb: 2, height: 300 }}>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <LocationOn color="primary" />
                Map View
              </Typography>
              <MapView destination={preferences.destination} itinerary={generatedItinerary} />
            </Paper>

            {preferences.destination && (
              <Paper elevation={2} sx={{ p: 2 }}>
                <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Schedule color="primary" />
                  Weather Forecast
                </Typography>
                <WeatherWidget destination={preferences.destination} />
              </Paper>
            )}
          </motion.div>
        </Grid>
      </Grid>

      {/* Generated Itinerary */}
      <AnimatePresence>
        {generatedItinerary && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.5 }}
          >
            <Box sx={{ mt: 3 }}>
              <ItineraryDisplay itinerary={generatedItinerary} />
            </Box>
          </motion.div>
        )}
      </AnimatePresence>
    </Container>
  );
};

export default PlanTrip;
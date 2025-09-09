import React from 'react';
import {
  Paper,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineDot,
  TimelineConnector,
  TimelineContent,
} from '@mui/material';
import {
  Schedule,
  LocationOn,
  Restaurant,
  Hotel,
  DirectionsCar,
  Flight,
  AttachMoney,
  Star,
  Bookmark,
  Share,
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const ItineraryDisplay = ({ itinerary }) => {
  if (!itinerary) return null;

  const { 
    destination, 
    duration, 
    totalBudget, 
    days, 
    hotels, 
    transportation, 
    highlights,
    tips 
  } = itinerary;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Box>
            <Typography variant="h4" gutterBottom>
              {destination} - {duration} Days
            </Typography>
            <Box display="flex" gap={2} alignItems="center">
              <Chip 
                icon={<AttachMoney />} 
                label={`₹${totalBudget?.toLocaleString()}`} 
                color="primary" 
              />
              <Chip 
                icon={<Schedule />} 
                label={`${duration} days`} 
                variant="outlined" 
              />
            </Box>
          </Box>
          <Box display="flex" gap={1}>
            <Button startIcon={<Bookmark />} variant="outlined">
              Save
            </Button>
            <Button startIcon={<Share />} variant="outlined">
              Share
            </Button>
          </Box>
        </Box>

        <Grid container spacing={3}>
          {/* Daily Itinerary */}
          <Grid item xs={12} lg={8}>
            <Typography variant="h5" gutterBottom>
              Daily Itinerary
            </Typography>
            
            {days?.map((day, index) => (
              <Card key={index} sx={{ mb: 2 }}>
                <CardContent>
                  <Typography variant="h6" color="primary" gutterBottom>
                    Day {day.day}: {day.title}
                  </Typography>
                  
                  <Timeline>
                    {day.activities?.map((activity, actIndex) => (
                      <TimelineItem key={actIndex}>
                        <TimelineSeparator>
                          <TimelineDot 
                            color={activity.type === 'meal' ? 'secondary' : 'primary'}
                          >
                            {activity.type === 'meal' ? <Restaurant /> : <LocationOn />}
                          </TimelineDot>
                          {actIndex < day.activities.length - 1 && <TimelineConnector />}
                        </TimelineSeparator>
                        <TimelineContent>
                          <Typography variant="subtitle1" fontWeight={600}>
                            {activity.time} - {activity.name}
                          </Typography>
                          <Typography variant="body2" color="text.secondary" mb={1}>
                            {activity.description}
                          </Typography>
                          <Box display="flex" gap={1} alignItems="center">
                            <Chip 
                              size="small" 
                              label={`₹${activity.cost}`} 
                              variant="outlined" 
                            />
                            {activity.duration && (
                              <Chip 
                                size="small" 
                                label={activity.duration} 
                                color="secondary" 
                                variant="outlined" 
                              />
                            )}
                          </Box>
                        </TimelineContent>
                      </TimelineItem>
                    ))}
                  </Timeline>
                </CardContent>
              </Card>
            ))}
          </Grid>

          {/* Side Information */}
          <Grid item xs={12} lg={4}>
            <Box sx={{ position: 'sticky', top: 20 }}>
              {/* Hotels */}
              {hotels && (
                <Card sx={{ mb: 2 }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Hotel color="primary" />
                      Accommodation
                    </Typography>
                    {hotels.map((hotel, index) => (
                      <Box key={index} mb={2}>
                        <Typography variant="subtitle1" fontWeight={600}>
                          {hotel.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" mb={1}>
                          {hotel.location}
                        </Typography>
                        <Box display="flex" justifyContent="space-between" alignItems="center">
                          <Box display="flex" alignItems="center" gap={0.5}>
                            <Star sx={{ fontSize: 16, color: 'warning.main' }} />
                            <Typography variant="body2">{hotel.rating}</Typography>
                          </Box>
                          <Typography variant="body2" fontWeight={600}>
                            ₹{hotel.pricePerNight}/night
                          </Typography>
                        </Box>
                      </Box>
                    ))}
                  </CardContent>
                  <CardActions>
                    <Button size="small" fullWidth variant="outlined">
                      View Hotels
                    </Button>
                  </CardActions>
                </Card>
              )}

              {/* Transportation */}
              {transportation && (
                <Card sx={{ mb: 2 }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <DirectionsCar color="primary" />
                      Transportation
                    </Typography>
                    <List dense>
                      {transportation.map((transport, index) => (
                        <ListItem key={index} disablePadding>
                          <ListItemIcon>
                            {transport.type === 'flight' ? <Flight /> : <DirectionsCar />}
                          </ListItemIcon>
                          <ListItemText
                            primary={`${transport.from} → ${transport.to}`}
                            secondary={`${transport.mode} • ₹${transport.cost}`}
                          />
                        </ListItem>
                      ))}
                    </List>
                  </CardContent>
                </Card>
              )}

              {/* Highlights */}
              {highlights && highlights.length > 0 && (
                <Card sx={{ mb: 2 }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Trip Highlights
                    </Typography>
                    <List dense>
                      {highlights.map((highlight, index) => (
                        <ListItem key={index} disablePadding>
                          <ListItemIcon>
                            <Star color="warning" />
                          </ListItemIcon>
                          <ListItemText primary={highlight} />
                        </ListItem>
                      ))}
                    </List>
                  </CardContent>
                </Card>
              )}

              {/* Travel Tips */}
              {tips && tips.length > 0 && (
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Travel Tips
                    </Typography>
                    <List dense>
                      {tips.map((tip, index) => (
                        <ListItem key={index} disablePadding>
                          <ListItemText 
                            primary={tip}
                            sx={{ '& .MuiListItemText-primary': { fontSize: '0.9rem' } }}
                          />
                        </ListItem>
                      ))}
                    </List>
                  </CardContent>
                </Card>
              )}
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </motion.div>
  );
};

export default ItineraryDisplay;
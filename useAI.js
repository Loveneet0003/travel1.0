import { useState } from 'react';

export const useAI = () => {
  const [isLoading, setIsLoading] = useState(false);

  const generateItinerary = async ({ message, preferences }) => {
    setIsLoading(true);
    
    try {
      // Simulate AI processing time
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock AI response - replace with actual AI service
      const mockItinerary = {
        destination: preferences.destination || 'Sample Destination',
        duration: preferences.duration || 3,
        totalBudget: preferences.budget?.[1] || 25000,
        days: [
          {
            day: 1,
            title: 'Arrival & Exploration',
            activities: [
              {
                time: '10:00 AM',
                name: 'Hotel Check-in',
                description: 'Settle into your accommodation and freshen up',
                type: 'accommodation',
                cost: 0,
                duration: '30 mins'
              },
              {
                time: '12:00 PM',
                name: 'Welcome Lunch',
                description: 'Try local cuisine at a popular restaurant',
                type: 'meal',
                cost: 800,
                duration: '1 hour'
              },
              {
                time: '2:00 PM',
                name: 'City Center Walking Tour',
                description: 'Explore the main attractions and get oriented',
                type: 'activity',
                cost: 500,
                duration: '3 hours'
              },
              {
                time: '6:00 PM',
                name: 'Sunset Viewpoint',
                description: 'Watch the sunset from the best vantage point',
                type: 'sightseeing',
                cost: 200,
                duration: '1 hour'
              }
            ]
          },
          {
            day: 2,
            title: 'Adventure & Culture',
            activities: [
              {
                time: '9:00 AM',
                name: 'Adventure Activity',
                description: 'Exciting outdoor activity based on your interests',
                type: 'adventure',
                cost: 1500,
                duration: '4 hours'
              },
              {
                time: '2:00 PM',
                name: 'Local Market Visit',
                description: 'Experience local culture and shop for souvenirs',
                type: 'shopping',
                cost: 1000,
                duration: '2 hours'
              },
              {
                time: '7:00 PM',
                name: 'Traditional Dinner',
                description: 'Authentic local dining experience',
                type: 'meal',
                cost: 1200,
                duration: '2 hours'
              }
            ]
          }
        ],
        hotels: [
          {
            name: 'Sample Hotel',
            location: 'City Center',
            rating: 4.2,
            pricePerNight: 3500,
            amenities: ['WiFi', 'Pool', 'Restaurant']
          }
        ],
        transportation: [
          {
            type: 'flight',
            from: 'Your City',
            to: preferences.destination,
            mode: 'Air',
            cost: 8000
          }
        ],
        highlights: [
          'Visit iconic landmarks',
          'Experience local culture',
          'Try authentic cuisine',
          'Adventure activities'
        ],
        tips: [
          'Best time to visit is during cooler months',
          'Carry cash for local markets',
          'Book popular attractions in advance',
          'Try local street food safely'
        ]
      };

      const aiMessage = `I've created a fantastic ${preferences.duration}-day itinerary for ${preferences.destination}! 

🎯 **Your Trip Highlights:**
• Perfect balance of adventure and relaxation
• Budget-friendly options within ₹${preferences.budget?.[0]?.toLocaleString()}-${preferences.budget?.[1]?.toLocaleString()}
• Activities matching your interests: ${preferences.interests.join(', ')}

✨ **What makes this special:**
- Carefully timed activities to avoid crowds
- Mix of popular attractions and hidden gems  
- Real-time weather and traffic considerations
- Local insider recommendations

Your detailed itinerary is ready below! Feel free to ask me to modify anything or get more details about specific activities.`;

      return {
        success: true,
        message: aiMessage,
        itinerary: mockItinerary
      };
    } catch (error) {
      return {
        success: false,
        message: "I'm sorry, I encountered an issue generating your itinerary. Please try again or provide more specific details about your trip preferences.",
        error: error.message
      };
    } finally {
      setIsLoading(false);
    }
  };

  const refineItinerary = async (itinerary, modifications) => {
    setIsLoading(true);
    
    try {
      // Simulate refinement processing
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock refinement logic
      return {
        success: true,
        message: "Great! I've updated your itinerary based on your preferences.",
        itinerary: { ...itinerary, modified: true }
      };
    } catch (error) {
      return {
        success: false,
        message: "Sorry, I couldn't refine your itinerary right now. Please try again.",
        error: error.message
      };
    } finally {
      setIsLoading(false);
    }
  };

  const getChatResponse = async (message, context) => {
    setIsLoading(true);
    
    try {
      // Simulate chat processing
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock intelligent responses based on message content
      let response = "I'd be happy to help with that! ";
      
      if (message.toLowerCase().includes('budget')) {
        response = "For budget optimization, I can suggest cost-effective alternatives while maintaining quality. What's your ideal budget range?";
      } else if (message.toLowerCase().includes('weather')) {
        response = "Weather is crucial for trip planning! I'll check the forecast and suggest the best activities for each day's conditions.";
      } else if (message.toLowerCase().includes('food')) {
        response = "Great choice! I'll include must-try local dishes, popular restaurants, and street food experiences in your itinerary.";
      } else if (message.toLowerCase().includes('change') || message.toLowerCase().includes('modify')) {
        response = "No problem! I can easily modify your itinerary. What would you like to change?";
      } else {
        response = "That sounds interesting! Let me think about the best way to incorporate that into your travel plans.";
      }
      
      return {
        success: true,
        message: response
      };
    } catch (error) {
      return {
        success: false,
        message: "I'm having trouble processing your request right now. Please try again.",
        error: error.message
      };
    } finally {
      setIsLoading(false);
    }
  };

  return {
    generateItinerary,
    refineItinerary, 
    getChatResponse,
    isLoading
  };
};
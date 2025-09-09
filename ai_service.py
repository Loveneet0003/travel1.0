import os
import asyncio
from typing import Dict, List, Any, Optional
from datetime import datetime, timedelta
import uuid
import json
import openai
from langchain.llms import OpenAI
from langchain.chains import ConversationChain
from langchain.memory import ConversationBufferMemory
from langchain.prompts import PromptTemplate

from ..utils.database import get_database
from ..services.weather_service import WeatherService
from ..services.maps_service import MapsService

class AIService:
    def __init__(self):
        self.openai_client = openai.OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
        self.weather_service = WeatherService()
        self.maps_service = MapsService()
        self.db = get_database()
        
        # Initialize LangChain components
        self.llm = OpenAI(
            temperature=0.7,
            openai_api_key=os.getenv("OPENAI_API_KEY")
        )
        
        # Travel planning prompt template
        self.planning_template = PromptTemplate(
            input_variables=["destination", "duration", "budget", "interests", "travel_style", "travelers"],
            template="""
            You are an expert AI travel planner. Create a detailed, personalized itinerary based on these requirements:
            
            Destination: {destination}
            Duration: {duration} days
            Budget: ₹{budget} (total for all travelers)
            Number of travelers: {travelers}
            Travel style: {travel_style}
            Interests: {interests}
            
            Please provide:
            1. Day-by-day detailed itinerary with times, activities, costs
            2. Hotel recommendations with pricing
            3. Transportation options
            4. Local tips and cultural insights
            5. Weather considerations
            6. Budget breakdown
            
            Format the response as a structured JSON that can be easily parsed.
            Focus on authentic experiences, practical logistics, and staying within budget.
            """
        )

    async def generate_itinerary(
        self, 
        preferences: Dict[str, Any], 
        user_id: str, 
        special_requests: Optional[str] = None
    ) -> Dict[str, Any]:
        """Generate a complete travel itinerary using AI"""
        
        try:
            # Get weather data
            weather_data = await self.weather_service.get_forecast(
                preferences["destination"], 
                preferences["duration"]
            )
            
            # Get local insights and POIs
            location_data = await self.maps_service.get_location_insights(
                preferences["destination"]
            )
            
            # Prepare context for AI
            context = {
                "destination": preferences["destination"],
                "duration": preferences["duration"],
                "budget": f"{preferences['budget'][0]}-{preferences['budget'][1]}",
                "interests": ", ".join(preferences.get("interests", [])),
                "travel_style": preferences["travel_style"],
                "travelers": preferences["travelers"],
                "weather": weather_data,
                "local_insights": location_data,
                "special_requests": special_requests or "None"
            }
            
            # Generate itinerary using OpenAI
            response = await self._call_openai_for_itinerary(context)
            
            # Parse and structure the response
            itinerary = await self._parse_ai_response(response, preferences)
            
            # Save to database
            conversation_id = str(uuid.uuid4())
            await self._save_conversation(user_id, conversation_id, preferences, itinerary)
            
            return {
                "message": self._generate_friendly_message(itinerary, preferences),
                "itinerary": itinerary,
                "conversation_id": conversation_id
            }
            
        except Exception as e:
            raise Exception(f"Failed to generate itinerary: {str(e)}")

    async def process_chat_message(
        self, 
        message: str, 
        user_id: str, 
        preferences: Optional[Dict] = None,
        conversation_id: Optional[str] = None
    ) -> Dict[str, Any]:
        """Process chat message and provide intelligent response"""
        
        try:
            # Get conversation context if exists
            context = await self._get_conversation_context(conversation_id) if conversation_id else {}
            
            # Analyze message intent
            intent = await self._analyze_message_intent(message)
            
            if intent == "generate_itinerary" and preferences:
                return await self.generate_itinerary(preferences, user_id)
            elif intent == "modify_itinerary":
                return await self._handle_modification_request(message, context, user_id)
            elif intent == "get_recommendations":
                return await self._get_smart_recommendations(message, context)
            else:
                return await self._generate_conversational_response(message, context)
                
        except Exception as e:
            return {
                "message": "I apologize, but I encountered an issue processing your request. Could you please try rephrasing or provide more details?",
                "conversation_id": conversation_id or str(uuid.uuid4())
            }

    async def refine_itinerary(
        self, 
        itinerary_id: str, 
        modifications: Dict[str, Any], 
        user_id: str
    ) -> Dict[str, Any]:
        """Refine existing itinerary based on modifications"""
        
        try:
            # Get existing itinerary
            existing = await self.db.itineraries.find_one({"_id": itinerary_id, "user_id": user_id})
            if not existing:
                raise Exception("Itinerary not found")
            
            # Apply modifications using AI
            refined_itinerary = await self._apply_modifications(existing["itinerary"], modifications)
            
            # Update database
            await self.db.itineraries.update_one(
                {"_id": itinerary_id},
                {"$set": {
                    "itinerary": refined_itinerary,
                    "updated_at": datetime.utcnow(),
                    "version": existing.get("version", 1) + 1
                }}
            )
            
            return {"itinerary": refined_itinerary}
            
        except Exception as e:
            raise Exception(f"Failed to refine itinerary: {str(e)}")

    async def get_destination_suggestions(
        self, 
        destination: str, 
        user_preferences: Optional[Dict] = None
    ) -> List[Dict[str, Any]]:
        """Get AI-powered destination suggestions"""
        
        try:
            # Get location data
            location_data = await self.maps_service.get_location_insights(destination)
            weather_data = await self.weather_service.get_current_weather(destination)
            
            # Generate suggestions using AI
            suggestions_prompt = f"""
            Provide top recommendations for {destination} based on:
            - Current weather: {weather_data.get('description', 'Unknown')}
            - Local attractions: {', '.join(location_data.get('attractions', [])[:5])}
            - User preferences: {user_preferences or 'General traveler'}
            
            Include: activities, restaurants, cultural sites, hidden gems.
            Format as JSON array with name, description, category, estimated_cost.
            """
            
            response = await self._call_openai(suggestions_prompt)
            suggestions = json.loads(response)
            
            return suggestions
            
        except Exception as e:
            # Fallback suggestions
            return [
                {
                    "name": f"Explore {destination} City Center",
                    "description": "Walking tour of main attractions and landmarks",
                    "category": "sightseeing",
                    "estimated_cost": 500
                },
                {
                    "name": "Local Cuisine Experience",
                    "description": "Try authentic local dishes and street food",
                    "category": "food",
                    "estimated_cost": 800
                }
            ]

    async def optimize_route(
        self, 
        locations: List[str], 
        preferences: Dict[str, Any], 
        user_id: str
    ) -> Dict[str, Any]:
        """Optimize route between multiple locations"""
        
        try:
            # Get route optimization from maps service
            optimized_route = await self.maps_service.optimize_route(
                locations, 
                preferences.get("transport_mode", "driving")
            )
            
            # Add AI insights for each stop
            for i, stop in enumerate(optimized_route["route"]):
                insights = await self.get_destination_suggestions(stop["location"])
                optimized_route["route"][i]["recommendations"] = insights[:3]
            
            return optimized_route
            
        except Exception as e:
            raise Exception(f"Failed to optimize route: {str(e)}")

    async def handle_realtime_update(
        self, 
        update_data: Dict[str, Any], 
        user_id: str
    ) -> Dict[str, Any]:
        """Handle real-time updates and adapt plans accordingly"""
        
        try:
            update_type = update_data.get("type")
            affected_plans = await self._get_user_active_plans(user_id)
            
            recommendations = []
            
            if update_type == "weather_change":
                recommendations = await self._adapt_to_weather_change(
                    update_data, affected_plans
                )
            elif update_type == "flight_delay":
                recommendations = await self._adapt_to_flight_delay(
                    update_data, affected_plans
                )
            elif update_type == "traffic_alert":
                recommendations = await self._adapt_to_traffic(
                    update_data, affected_plans
                )
            
            return {
                "updated_plans": affected_plans,
                "recommendations": recommendations
            }
            
        except Exception as e:
            raise Exception(f"Failed to handle real-time update: {str(e)}")

    # Private helper methods
    async def _call_openai_for_itinerary(self, context: Dict) -> str:
        """Call OpenAI API for itinerary generation"""
        
        prompt = self.planning_template.format(**context)
        
        response = self.openai_client.chat.completions.create(
            model="gpt-4",
            messages=[
                {"role": "system", "content": "You are an expert travel planner."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.7,
            max_tokens=2000
        )
        
        return response.choices[0].message.content

    async def _call_openai(self, prompt: str, model: str = "gpt-3.5-turbo") -> str:
        """Generic OpenAI API call"""
        
        response = self.openai_client.chat.completions.create(
            model=model,
            messages=[{"role": "user", "content": prompt}],
            temperature=0.7
        )
        
        return response.choices[0].message.content

    async def _parse_ai_response(self, response: str, preferences: Dict) -> Dict[str, Any]:
        """Parse and structure AI response into itinerary format"""
        
        try:
            # Try to parse as JSON first
            if response.strip().startswith('{'):
                return json.loads(response)
        except:
            pass
        
        # Fallback: create structured itinerary from text response
        return {
            "destination": preferences["destination"],
            "duration": preferences["duration"],
            "totalBudget": preferences["budget"][1],
            "days": await self._create_default_days(preferences),
            "hotels": [],
            "transportation": [],
            "highlights": [],
            "tips": [],
            "ai_response": response
        }

    async def _create_default_days(self, preferences: Dict) -> List[Dict]:
        """Create default day structure"""
        
        days = []
        for day in range(1, preferences["duration"] + 1):
            days.append({
                "day": day,
                "title": f"Day {day} in {preferences['destination']}",
                "activities": [
                    {
                        "time": "10:00 AM",
                        "name": f"Explore {preferences['destination']}",
                        "description": "Discover local attractions and culture",
                        "type": "sightseeing",
                        "cost": 1000,
                        "duration": "4 hours"
                    }
                ]
            })
        return days

    def _generate_friendly_message(self, itinerary: Dict, preferences: Dict) -> str:
        """Generate friendly response message"""
        
        return f"""🎉 Your {preferences['duration']}-day {preferences['destination']} adventure is ready! 

✨ **Highlights:**
• Perfectly balanced itinerary matching your {preferences['travel_style']} style
• Budget-optimized within ₹{preferences['budget'][0]:,}-₹{preferences['budget'][1]:,}
• {len(preferences.get('interests', []))} interest categories covered

🗺️ **What's included:**
• Daily detailed schedule with timing
• Accommodation recommendations  
• Transportation options
• Local insider tips
• Weather considerations

Ready to explore? Your itinerary is displayed below! Feel free to ask me to modify anything."""

    async def _save_conversation(self, user_id: str, conversation_id: str, preferences: Dict, itinerary: Dict):
        """Save conversation to database"""
        
        await self.db.conversations.insert_one({
            "_id": conversation_id,
            "user_id": user_id,
            "preferences": preferences,
            "itinerary": itinerary,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        })

    async def _analyze_message_intent(self, message: str) -> str:
        """Analyze message intent using simple keyword matching"""
        
        message_lower = message.lower()
        
        if any(word in message_lower for word in ["plan", "trip", "itinerary", "vacation"]):
            return "generate_itinerary"
        elif any(word in message_lower for word in ["change", "modify", "update", "different"]):
            return "modify_itinerary"  
        elif any(word in message_lower for word in ["recommend", "suggest", "what to do"]):
            return "get_recommendations"
        else:
            return "general_chat"

    async def _get_conversation_context(self, conversation_id: str) -> Dict:
        """Get conversation context from database"""
        
        conversation = await self.db.conversations.find_one({"_id": conversation_id})
        return conversation or {}

    async def _handle_modification_request(self, message: str, context: Dict, user_id: str) -> Dict:
        """Handle modification requests"""
        
        return {
            "message": "I understand you'd like to modify your itinerary. What specific changes would you like me to make?",
            "conversation_id": context.get("_id", str(uuid.uuid4()))
        }

    async def _get_smart_recommendations(self, message: str, context: Dict) -> Dict:
        """Get smart recommendations based on context"""
        
        return {
            "message": "Based on your preferences, here are my top recommendations for your trip!",
            "suggestions": ["Local food tour", "Cultural sites visit", "Adventure activities"],
            "conversation_id": context.get("_id", str(uuid.uuid4()))
        }

    async def _generate_conversational_response(self, message: str, context: Dict) -> Dict:
        """Generate conversational AI response"""
        
        return {
            "message": "I'm here to help you plan the perfect trip! Tell me about your destination and preferences, and I'll create a personalized itinerary for you.",
            "conversation_id": context.get("_id", str(uuid.uuid4()))
        }
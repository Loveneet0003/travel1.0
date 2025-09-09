from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime
import asyncio

from ..services.ai_service import AIService
from ..utils.auth import get_current_user
from ..models.user import User

router = APIRouter()

class TripPreferences(BaseModel):
    destination: str = Field(..., description="Destination for the trip")
    duration: int = Field(default=3, ge=1, le=30, description="Trip duration in days")
    budget: List[int] = Field(default=[5000, 25000], description="Budget range [min, max]")
    travel_style: str = Field(default="balanced", description="Travel style preference")
    interests: List[str] = Field(default=[], description="User interests")
    travelers: int = Field(default=2, ge=1, le=20, description="Number of travelers")
    accommodation: str = Field(default="hotel", description="Accommodation preference")

class ChatMessage(BaseModel):
    message: str = Field(..., description="User message")
    preferences: Optional[TripPreferences] = None
    conversation_id: Optional[str] = None

class ItineraryRequest(BaseModel):
    preferences: TripPreferences
    special_requests: Optional[str] = None

class ItineraryResponse(BaseModel):
    success: bool
    message: str
    itinerary: Optional[Dict[str, Any]] = None
    conversation_id: str
    timestamp: datetime

@router.post("/generate", response_model=ItineraryResponse)
async def generate_itinerary(
    request: ItineraryRequest,
    current_user: User = Depends(get_current_user)
):
    """
    Generate a complete travel itinerary based on user preferences
    """
    try:
        ai_service = AIService()
        
        # Generate itinerary using AI service
        result = await ai_service.generate_itinerary(
            preferences=request.preferences.dict(),
            user_id=current_user.id,
            special_requests=request.special_requests
        )
        
        return ItineraryResponse(
            success=True,
            message=result["message"],
            itinerary=result["itinerary"],
            conversation_id=result["conversation_id"],
            timestamp=datetime.utcnow()
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/chat")
async def chat_with_ai(
    message: ChatMessage,
    current_user: User = Depends(get_current_user)
):
    """
    Chat with AI assistant for travel planning
    """
    try:
        ai_service = AIService()
        
        response = await ai_service.process_chat_message(
            message=message.message,
            user_id=current_user.id,
            preferences=message.preferences.dict() if message.preferences else None,
            conversation_id=message.conversation_id
        )
        
        return {
            "success": True,
            "response": response["message"],
            "itinerary": response.get("itinerary"),
            "conversation_id": response["conversation_id"],
            "suggestions": response.get("suggestions", [])
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/refine/{itinerary_id}")
async def refine_itinerary(
    itinerary_id: str,
    modifications: Dict[str, Any],
    current_user: User = Depends(get_current_user)
):
    """
    Refine existing itinerary based on user feedback
    """
    try:
        ai_service = AIService()
        
        result = await ai_service.refine_itinerary(
            itinerary_id=itinerary_id,
            modifications=modifications,
            user_id=current_user.id
        )
        
        return {
            "success": True,
            "message": "Itinerary updated successfully",
            "itinerary": result["itinerary"]
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/suggestions/{destination}")
async def get_destination_suggestions(
    destination: str,
    current_user: User = Depends(get_current_user)
):
    """
    Get AI-powered suggestions for a destination
    """
    try:
        ai_service = AIService()
        
        suggestions = await ai_service.get_destination_suggestions(
            destination=destination,
            user_preferences=current_user.preferences
        )
        
        return {
            "success": True,
            "destination": destination,
            "suggestions": suggestions
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/optimize-route")
async def optimize_route(
    locations: List[str],
    preferences: Dict[str, Any],
    current_user: User = Depends(get_current_user)
):
    """
    Optimize route between multiple locations
    """
    try:
        ai_service = AIService()
        
        optimized_route = await ai_service.optimize_route(
            locations=locations,
            preferences=preferences,
            user_id=current_user.id
        )
        
        return {
            "success": True,
            "optimized_route": optimized_route,
            "total_distance": optimized_route["total_distance"],
            "estimated_time": optimized_route["estimated_time"]
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/realtime-update")
async def handle_realtime_update(
    update_data: Dict[str, Any],
    current_user: User = Depends(get_current_user)
):
    """
    Handle real-time updates (weather, flight delays, etc.)
    """
    try:
        ai_service = AIService()
        
        updated_plans = await ai_service.handle_realtime_update(
            update_data=update_data,
            user_id=current_user.id
        )
        
        return {
            "success": True,
            "message": "Plans updated based on real-time information",
            "updated_plans": updated_plans,
            "recommendations": updated_plans.get("recommendations", [])
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/conversation/{conversation_id}")
async def get_conversation_history(
    conversation_id: str,
    current_user: User = Depends(get_current_user)
):
    """
    Get conversation history with AI assistant
    """
    try:
        ai_service = AIService()
        
        history = await ai_service.get_conversation_history(
            conversation_id=conversation_id,
            user_id=current_user.id
        )
        
        return {
            "success": True,
            "conversation_id": conversation_id,
            "history": history
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
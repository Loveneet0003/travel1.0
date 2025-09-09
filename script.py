# Let me create a comprehensive file structure and core components for your AI travel planning website
# This will include the essential features that can be built as a functional MVP

import os
import json

# Create the project structure
project_structure = {
    "ai-travel-planner/": {
        "frontend/": {
            "src/": {
                "components/": [
                    "Header.jsx",
                    "ChatInterface.jsx", 
                    "ItineraryDisplay.jsx",
                    "MapView.jsx",
                    "WeatherWidget.jsx",
                    "BookingCard.jsx",
                    "UserProfile.jsx",
                    "LoadingSpinner.jsx"
                ],
                "pages/": [
                    "Home.jsx",
                    "PlanTrip.jsx",
                    "MyTrips.jsx",
                    "Profile.jsx"
                ],
                "hooks/": [
                    "useAI.js",
                    "useWeather.js",
                    "useGeolocation.js"
                ],
                "utils/": [
                    "api.js",
                    "constants.js",
                    "helpers.js"
                ],
                "styles/": [
                    "globals.css",
                    "components.css"
                ]
            },
            "public/": [
                "index.html",
                "manifest.json",
                "favicon.ico"
            ],
            "package.json": "dependencies_config"
        },
        "backend/": {
            "src/": {
                "routes/": [
                    "auth.py",
                    "trips.py", 
                    "ai_planner.py",
                    "bookings.py",
                    "weather.py"
                ],
                "models/": [
                    "user.py",
                    "trip.py",
                    "itinerary.py"
                ],
                "services/": [
                    "ai_service.py",
                    "weather_service.py",
                    "maps_service.py",
                    "booking_service.py"
                ],
                "utils/": [
                    "database.py",
                    "auth.py",
                    "helpers.py"
                ]
            },
            "requirements.txt": "python_dependencies",
            "main.py": "fastapi_app"
        },
        "database/": {
            "schemas/": [
                "users.sql",
                "trips.sql", 
                "itineraries.sql"
            ],
            "migrations/": [
                "001_initial.sql"
            ]
        },
        "docker/": [
            "Dockerfile.frontend",
            "Dockerfile.backend",
            "docker-compose.yml"
        ],
        "docs/": [
            "API.md",
            "SETUP.md",
            "DEPLOYMENT.md"
        ]
    }
}

print("🚀 AI Travel Planner - Project Structure Generated")
print("=" * 60)

def print_structure(structure, prefix=""):
    for key, value in structure.items():
        if isinstance(value, dict):
            print(f"{prefix}📁 {key}")
            print_structure(value, prefix + "  ")
        elif isinstance(value, list):
            print(f"{prefix}📁 {key}")
            for item in value:
                print(f"{prefix}  📄 {item}")
        else:
            print(f"{prefix}📄 {key}")

print_structure(project_structure)
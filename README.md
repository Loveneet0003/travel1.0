# TravelAI - AI-Powered Travel Planning Platform

A comprehensive, full-stack travel planning website that leverages artificial intelligence to create personalized itineraries with real-time updates and smart recommendations.

## 🚀 Features

### Core Functionality
- **AI-Powered Itinerary Generation**: Create personalized travel plans based on budget, interests, and preferences
- **Real-Time Updates**: Live weather, flight, and traffic updates that automatically adapt your itinerary
- **Smart Chat Interface**: Natural language interaction with AI travel assistant
- **Interactive Maps**: Visual route planning and location discovery
- **Weather Integration**: 5-day forecasts with activity recommendations
- **Multi-language Support**: Localized content and currency conversion

### Advanced Features
- **Route Optimization**: AI-powered route planning for multiple destinations
- **Budget Tracking**: Smart budget allocation and expense monitoring
- **Social Sharing**: Share and collaborate on trip plans
- **Offline Mode**: Access itineraries without internet connection
- **Real-time Collaboration**: Plan trips with friends and family

## 🛠 Tech Stack

### Frontend
- **React 18** with TypeScript
- **Material-UI (MUI)** for modern component design
- **Framer Motion** for smooth animations
- **React Query** for efficient data fetching
- **Mapbox GL JS** for interactive maps
- **Socket.io** for real-time updates

### Backend
- **FastAPI** (Python) for high-performance API
- **MongoDB** for flexible data storage
- **Redis** for caching and session management
- **Celery** for background task processing
- **WebSockets** for real-time communication

### AI & APIs
- **OpenAI GPT-4** for intelligent planning
- **LangChain** for AI workflow orchestration
- **Weather APIs** (Tomorrow.io/OpenWeatherMap)
- **Maps APIs** (Mapbox/Google Maps)
- **Travel APIs** (Amadeus/Skyscanner for flights, Booking.com for hotels)

### Infrastructure
- **Docker** containerization
- **Nginx** reverse proxy
- **MongoDB Atlas** (production database)
- **Redis Cloud** (production cache)

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ and npm/yarn
- Python 3.9+
- Docker and Docker Compose
- MongoDB (local or Atlas)
- Redis

### Environment Variables
Create `.env` files in both frontend and backend directories:

**Backend (.env):**
```env
# Database
DATABASE_URL=mongodb://localhost:27017/travelai
REDIS_URL=redis://localhost:6379

# AI Services
OPENAI_API_KEY=your_openai_key
ANTHROPIC_API_KEY=your_claude_key

# External APIs
WEATHER_API_KEY=your_weather_key
MAPBOX_API_KEY=your_mapbox_key
AMADEUS_API_KEY=your_amadeus_key
BOOKING_API_KEY=your_booking_key

# Security
JWT_SECRET=your_jwt_secret_key
ENCRYPTION_KEY=your_encryption_key

# Email & SMS
SENDGRID_API_KEY=your_sendgrid_key
TWILIO_ACCOUNT_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_token

# Environment
ENVIRONMENT=development
DEBUG=true
```

**Frontend (.env):**
```env
REACT_APP_API_URL=http://localhost:8000
REACT_APP_MAPBOX_TOKEN=your_mapbox_token
REACT_APP_ENVIRONMENT=development
REACT_APP_WEBSOCKET_URL=ws://localhost:8000
```

### Quick Start with Docker

1. **Clone the repository**
```bash
git clone https://github.com/your-username/travelai.git
cd travelai
```

2. **Start all services**
```bash
docker-compose up -d
```

3. **Access the application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Documentation: http://localhost:8000/docs

### Manual Development Setup

**Backend Setup:**
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

**Frontend Setup:**
```bash
cd frontend
npm install
npm start
```

## 🏗 Project Structure

```
travelai/
├── frontend/                 # React application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/          # Main application pages
│   │   ├── hooks/          # Custom React hooks
│   │   ├── utils/          # Utility functions
│   │   └── styles/         # Global styles
│   └── public/             # Static assets
├── backend/                 # FastAPI application
│   ├── src/
│   │   ├── routes/         # API endpoints
│   │   ├── services/       # Business logic
│   │   ├── models/         # Data models
│   │   └── utils/          # Helper functions
│   └── requirements.txt    # Python dependencies
├── database/               # Database schemas and migrations
├── docker/                 # Docker configuration files
├── docs/                   # Documentation
└── docker-compose.yml      # Development environment
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - User logout

### AI Planning
- `POST /api/ai/generate` - Generate new itinerary
- `POST /api/ai/chat` - Chat with AI assistant
- `POST /api/ai/refine/{id}` - Refine existing itinerary
- `GET /api/ai/suggestions/{destination}` - Get destination suggestions

### Trip Management
- `GET /api/trips` - Get user's trips
- `POST /api/trips` - Create new trip
- `PUT /api/trips/{id}` - Update trip
- `DELETE /api/trips/{id}` - Delete trip
- `POST /api/trips/{id}/share` - Share trip with others

### Weather & Maps
- `GET /api/weather/{destination}` - Get weather forecast
- `POST /api/maps/route` - Calculate optimized route
- `GET /api/maps/places` - Search places and POIs

## 🚀 Deployment

### Production Environment Variables
```bash
# Set production environment
ENVIRONMENT=production
DEBUG=false

# Use production databases
DATABASE_URL=mongodb+srv://user:pass@cluster.mongodb.net/travelai
REDIS_URL=redis://production-redis:6379

# Production domain
FRONTEND_URL=https://your-domain.com
BACKEND_URL=https://api.your-domain.com
```

### Docker Production Deploy
```bash
# Build production images
docker-compose -f docker-compose.prod.yml build

# Deploy to production
docker-compose -f docker-compose.prod.yml up -d

# Setup SSL with Let's Encrypt
./scripts/setup-ssl.sh your-domain.com
```

## 🧪 Testing

**Backend Tests:**
```bash
cd backend
pytest tests/ -v --cov=src
```

**Frontend Tests:**
```bash
cd frontend
npm test
npm run test:coverage
```

**Integration Tests:**
```bash
docker-compose -f docker-compose.test.yml up --abort-on-container-exit
```

## 📈 Performance Optimization

- **Redis Caching**: API responses cached for 5-15 minutes
- **Database Indexing**: Optimized queries for user data and itineraries
- **CDN Integration**: Static assets served via CloudFlare
- **Image Optimization**: WebP format with multiple resolutions
- **Code Splitting**: Lazy-loaded React components
- **API Rate Limiting**: Prevents abuse and ensures fair usage

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Data Encryption**: Sensitive data encrypted at rest
- **CORS Protection**: Configurable cross-origin resource sharing
- **Input Validation**: Comprehensive request validation
- **Rate Limiting**: API endpoint protection
- **SQL Injection Prevention**: Parameterized queries

## 🌐 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile: iOS 14+, Android 10+

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

### Development Guidelines
- Follow PEP 8 for Python code
- Use ESLint/Prettier for JavaScript/TypeScript
- Write tests for new features
- Update documentation as needed

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support & Documentation

- **API Documentation**: http://localhost:8000/docs
- **User Guide**: [docs/user-guide.md](docs/user-guide.md)
- **Developer Guide**: [docs/developer-guide.md](docs/developer-guide.md)
- **Deployment Guide**: [docs/deployment.md](docs/deployment.md)

## 🏆 Roadmap

### Phase 1 (Current)
- [x] Basic AI itinerary generation
- [x] User authentication
- [x] Trip management
- [x] Weather integration
- [x] Interactive maps

### Phase 2 (Next)
- [ ] Real-time collaboration
- [ ] Advanced AI personalization
- [ ] Mobile app (React Native)
- [ ] Booking integration
- [ ] AR travel guide

### Phase 3 (Future)
- [ ] Blockchain rewards system
- [ ] IoT integration (wearables)
- [ ] Advanced analytics dashboard
- [ ] Multi-tenant B2B platform
- [ ] Global marketplace

## ⭐ Acknowledgments

- OpenAI for GPT-4 API
- Material-UI team for excellent components
- FastAPI community for the amazing framework
- All contributors and beta testers

---

Built with ❤️ for travelers worldwide | © 2025 TravelAI
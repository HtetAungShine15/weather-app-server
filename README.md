# Weather App Backend

A Node.js/Express.js backend service for the Weather App that provides weather data from multiple APIs (OpenWeatherMap and Weatherstack) with automatic fallback support.

## Features

- 🌤️ **Multiple Weather APIs**: Supports OpenWeatherMap and Weatherstack APIs
- 🔄 **Automatic Fallback**: Automatically switches to backup API if primary fails
- 📍 **Location-based Weather**: Get weather by coordinates (latitude/longitude)
- 🔍 **City Search**: Search weather by city name
- 🏗️ **Microservices Architecture**: Clean separation of concerns with routes, controllers, services, and middleware
- 📦 **TypeScript**: Fully typed for better development experience
- ⚡ **Error Handling**: Comprehensive error handling and fallback mechanisms

## Project Structure

```
backend/
├── src/
│   ├── server.ts                 # Main server entry point
│   ├── routes/
│   │   └── weather.routes.ts     # Weather API routes
│   ├── controllers/
│   │   └── weather.controller.ts # Weather request handlers
│   ├── services/
│   │   ├── openweather.service.ts    # OpenWeatherMap API integration
│   │   ├── weatherstack.service.ts   # Weatherstack API integration
│   │   └── weather.service.ts        # Main weather service with fallback logic
│   ├── middleware/
│   │   └── error.middleware.ts   # Error handling middleware
│   └── types/
│       └── weather.types.ts      # TypeScript type definitions
├── env.txt                       # Environment variables
├── package.json
├── tsconfig.json
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables in `env.txt`:
```
OPENWEATHER_API_KEY=your_openweather_api_key
WEATHERSTACK_API_KEY=your_weatherstack_api_key
PORT=3000
FRONTEND_URL=http://localhost:8081
```

### Running the Server

#### Development Mode (with auto-reload):
```bash
npm run dev
```

#### Production Mode:
```bash
npm run build
npm start
```

The server will start on `http://localhost:3000` (or the port specified in `env.txt`).

## API Endpoints

### Health Check
```
GET /health
```
Returns server status.

### Get Weather by Coordinates
```
GET /api/weather/coordinates?lat={latitude}&lon={longitude}&api={api_name}
```

**Parameters:**
- `lat` (required): Latitude
- `lon` (required): Longitude
- `api` (optional): Preferred API (`openweather` or `weatherstack`)

**Example:**
```
GET /api/weather/coordinates?lat=16.8661&lon=96.1951&api=openweather
```

### Get Weather by City
```
GET /api/weather/city?city={city_name}&api={api_name}
```

**Parameters:**
- `city` (required): City name
- `api` (optional): Preferred API (`openweather` or `weatherstack`)

**Example:**
```
GET /api/weather/city?city=Yangon&api=openweather
```

## Response Format

### Success Response
```json
{
  "success": true,
  "data": {
    "location": {
      "name": "Yangon",
      "country": "MM",
      "lat": 16.8661,
      "lon": 96.1951
    },
    "current": {
      "temperature": 28,
      "condition": "clear",
      "description": "clear sky",
      "icon": "01d",
      "humidity": 65,
      "windSpeed": 3.5,
      "pressure": 1013,
      "feelsLike": 30
    },
    "forecast": {
      "daily": [...],
      "hourly": [...]
    }
  },
  "apiUsed": "openweather"
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error message here"
}
```

## API Keys

### OpenWeatherMap
1. Sign up at [OpenWeatherMap](https://openweathermap.org/api)
2. Get your API key from the dashboard
3. Add it to `env.txt` as `OPENWEATHER_API_KEY`

### Weatherstack
1. Sign up at [Weatherstack](https://weatherstack.com/)
2. Get your API key from the dashboard
3. Add it to `env.txt` as `WEATHERSTACK_API_KEY`

## Error Handling

The backend implements automatic fallback:
1. If the preferred API fails, it automatically tries the other API
2. If both APIs fail, returns an error response
3. All errors are logged to the console

## Development

### TypeScript Compilation
```bash
npm run build
```

### Watch Mode
```bash
npm run watch
```

## Technologies Used

- **Express.js**: Web framework
- **TypeScript**: Type safety
- **Axios**: HTTP client for API calls
- **CORS**: Cross-origin resource sharing
- **dotenv**: Environment variable management

## License

This project is part of the Weather App application.


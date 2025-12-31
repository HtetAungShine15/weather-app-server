import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import weatherRoutes from './routes/weather.routes';
import { errorHandler, notFoundHandler } from './middleware/error.middleware';

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:8081';

// Middleware
app.use(cors({ 
  origin: true, // Allow all origins in development
  credentials: true 
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (req, res) => {
  res.json({ success: true, message: 'Weather API server is running' });
});

// Routes
app.use('/api/weather', weatherRoutes);

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

// Start server - listen on all network interfaces (0.0.0.0) to allow device connections
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Weather API server running on port ${PORT}`);
  console.log(`📡 Frontend URL: ${FRONTEND_URL}`);
  console.log(`🌐 Server accessible at:`);
  console.log(`   - http://localhost:${PORT}`);
  console.log(`   - http://192.168.100.40:${PORT} (WiFi)`);
  console.log(`   - http://192.168.137.1:${PORT} (Mobile Hotspot)`);
  console.log(`🌤️  OpenWeather API Key: ${process.env.OPENWEATHER_API_KEY ? 'Set' : 'Missing'}`);
  console.log(`🌦️  Weatherstack API Key: ${process.env.WEATHERSTACK_API_KEY ? 'Set' : 'Missing'}`);
});

export default app;


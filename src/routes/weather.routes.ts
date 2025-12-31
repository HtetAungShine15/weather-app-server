import { Router } from 'express';
import * as WeatherController from '../controllers/weather.controller';

const router = Router();

router.get('/coordinates', WeatherController.getWeatherByCoordinates);
router.get('/city', WeatherController.getWeatherByCity);

export default router;


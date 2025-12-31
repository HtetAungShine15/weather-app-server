import { Request, Response } from 'express';
import * as WeatherService from '../services/weather.service';

export const getWeatherByCoordinates = async (req: Request, res: Response) => {
  try {
    const { lat, lon, api } = req.query;

    if (!lat || !lon) {
      return res.status(400).json({
        success: false,
        error: 'Latitude and longitude are required',
      });
    }

    const latitude = parseFloat(lat as string);
    const longitude = parseFloat(lon as string);

    if (isNaN(latitude) || isNaN(longitude)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid latitude or longitude',
      });
    }

    const preferredApi = api === 'weatherstack' ? 'weatherstack' : 'openweather';
    const result = await WeatherService.getWeatherByCoordinates(
      latitude,
      longitude,
      preferredApi
    );

    if (result.success) {
      return res.status(200).json(result);
    } else {
      return res.status(500).json(result);
    }
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error.message || 'Internal server error',
    });
  }
};

export const getWeatherByCity = async (req: Request, res: Response) => {
  try {
    const { city, api } = req.query;

    if (!city || typeof city !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'City name is required',
      });
    }

    const preferredApi = api === 'weatherstack' ? 'weatherstack' : 'openweather';
    const result = await WeatherService.getWeatherByCity(city, preferredApi);

    if (result.success) {
      return res.status(200).json(result);
    } else {
      return res.status(404).json(result);
    }
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error.message || 'Internal server error',
    });
  }
};


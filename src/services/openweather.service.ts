import axios from 'axios';

const API_KEY = process.env.OPENWEATHER_API_KEY || '45273c459ac7ee13009bab23bde87b92';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export interface OpenWeatherResponse {
  coord: { lat: number; lon: number };
  weather: Array<{ main: string; description: string; icon: string }>;
  main: {
    temp: number;
    feels_like: number;
    pressure: number;
    humidity: number;
  };
  wind: { speed: number };
  sys: { country: string };
  name: string;
  dt: number;
}

export interface OpenWeatherForecastResponse {
  list: Array<{
    dt: number;
    main: { temp: number; temp_max: number; temp_min: number };
    weather: Array<{ main: string; description: string; icon: string }>;
    dt_txt: string;
  }>;
  city: { name: string; country: string; coord: { lat: number; lon: number } };
}

export const getCurrentWeather = async (
  lat: number,
  lon: number
): Promise<OpenWeatherResponse> => {
  const response = await axios.get(`${BASE_URL}/weather`, {
    params: {
      lat,
      lon,
      appid: API_KEY,
      units: 'metric',
    },
  });
  
  // Check for OpenWeather API errors
  if (response.data.cod && response.data.cod !== 200) {
    throw new Error(response.data.message || 'OpenWeather API error');
  }
  
  return response.data;
};

export const getForecast = async (
  lat: number,
  lon: number
): Promise<OpenWeatherForecastResponse> => {
  const response = await axios.get(`${BASE_URL}/forecast`, {
    params: {
      lat,
      lon,
      appid: API_KEY,
      units: 'metric',
    },
  });
  
  // Check for OpenWeather API errors
  if (response.data.cod && response.data.cod !== '200') {
    throw new Error(response.data.message || 'OpenWeather API error');
  }
  
  return response.data;
};

export const searchCity = async (cityName: string): Promise<OpenWeatherResponse> => {
  const response = await axios.get(`${BASE_URL}/weather`, {
    params: {
      q: cityName,
      appid: API_KEY,
      units: 'metric',
    },
  });
  
  // Check for OpenWeather API errors
  if (response.data.cod && response.data.cod !== 200) {
    throw new Error(response.data.message || 'City not found');
  }
  
  return response.data;
};


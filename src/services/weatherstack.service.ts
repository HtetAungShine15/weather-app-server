import axios from 'axios';

const API_KEY = process.env.WEATHERSTACK_API_KEY || '08b9bf24b3eeff4b27036cc98620c23b';
const BASE_URL = 'https://api.weatherstack.com';

export interface WeatherstackResponse {
  location: {
    name: string;
    country: string;
    region: string;
    lat: number;
    lon: number;
  };
  current: {
    temperature: number;
    weather_descriptions: string[];
    weather_icons: string[];
    humidity: number;
    wind_speed: number;
    pressure: number;
    feelslike: number;
    uv_index: number;
  };
}

export interface WeatherstackForecastResponse {
  location: WeatherstackResponse['location'];
  current: WeatherstackResponse['current'];
  forecast?: {
    forecastday: Array<{
      date: string;
      day: {
        maxtemp: number;
        mintemp: number;
        condition: { text: string; icon: string };
      };
      hour: Array<{
        time: string;
        temp: number;
        condition: { text: string; icon: string };
      }>;
    }>;
  };
}

export const getCurrentWeather = async (
  lat: number,
  lon: number
): Promise<WeatherstackResponse> => {
  const response = await axios.get(`${BASE_URL}/current`, {
    params: {
      access_key: API_KEY,
      query: `${lat},${lon}`,
      units: 'm',
    },
  });
  
  // Check for Weatherstack API errors
  if (response.data.error) {
    throw new Error(response.data.error.info || 'Weatherstack API error');
  }
  
  return response.data;
};

export const searchCity = async (cityName: string): Promise<WeatherstackResponse> => {
  const response = await axios.get(`${BASE_URL}/current`, {
    params: {
      access_key: API_KEY,
      query: cityName,
      units: 'm',
    },
  });
  
  // Check for Weatherstack API errors
  if (response.data.error) {
    throw new Error(response.data.error.info || 'Weatherstack API error');
  }
  
  return response.data;
};


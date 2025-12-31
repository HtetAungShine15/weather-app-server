import { WeatherData, ApiResponse } from '../types/weather.types';
import * as OpenWeatherService from './openweather.service';
import * as WeatherstackService from './weatherstack.service';

const mapOpenWeatherToWeatherData = (
  current: OpenWeatherService.OpenWeatherResponse,
  forecast?: OpenWeatherService.OpenWeatherForecastResponse
): WeatherData => {
  const weather = current.weather[0];
  const condition = weather.main.toLowerCase();
  
  let dailyForecast: Array<{
    date: string;
    maxTemp: number;
    minTemp: number;
    condition: string;
    icon: string;
  }> = [];
  let hourlyForecast: Array<{
    time: string;
    temperature: number;
    condition: string;
    icon: string;
  }> = [];

  if (forecast) {
    const dailyMap = new Map<string, { max: number; min: number; condition: string; icon: string }>();
    
    forecast.list.forEach((item) => {
      const date = new Date(item.dt * 1000).toISOString().split('T')[0];
      const existing = dailyMap.get(date);
      
      if (!existing) {
        dailyMap.set(date, {
          max: item.main.temp_max,
          min: item.main.temp_min,
          condition: item.weather[0].main.toLowerCase(),
          icon: item.weather[0].icon,
        });
      } else {
        if (item.main.temp_max > existing.max) existing.max = item.main.temp_max;
        if (item.main.temp_min < existing.min) existing.min = item.main.temp_min;
      }
    });

    dailyForecast = Array.from(dailyMap.entries())
      .slice(0, 5)
      .map(([date, data]) => ({
        date,
        maxTemp: data.max,
        minTemp: data.min,
        condition: data.condition,
        icon: data.icon,
      }));

    hourlyForecast = forecast.list
      .slice(0, 24)
      .map((item) => ({
        time: new Date(item.dt * 1000).toISOString(),
        temperature: item.main.temp,
        condition: item.weather[0].main.toLowerCase(),
        icon: item.weather[0].icon,
      }));
  }

  return {
    location: {
      name: current.name,
      country: current.sys.country,
      lat: current.coord.lat,
      lon: current.coord.lon,
    },
    current: {
      temperature: current.main.temp,
      condition,
      description: weather.description,
      icon: weather.icon,
      humidity: current.main.humidity,
      windSpeed: current.wind.speed,
      pressure: current.main.pressure,
      feelsLike: current.main.feels_like,
    },
    forecast: {
      daily: dailyForecast,
      hourly: hourlyForecast,
    },
  };
};

const mapWeatherstackToWeatherData = (data: WeatherstackService.WeatherstackResponse): WeatherData => {
  const condition = data.current.weather_descriptions[0]?.toLowerCase() || 'clear';
  
  return {
    location: {
      name: data.location.name,
      country: data.location.country,
      region: data.location.region,
      lat: data.location.lat,
      lon: data.location.lon,
    },
    current: {
      temperature: data.current.temperature,
      condition,
      description: data.current.weather_descriptions[0] || 'Clear',
      icon: data.current.weather_icons[0] || '',
      humidity: data.current.humidity,
      windSpeed: data.current.wind_speed,
      pressure: data.current.pressure,
      feelsLike: data.current.feelslike,
      uvIndex: data.current.uv_index,
    },
    forecast: {
      daily: [],
      hourly: [],
    },
  };
};

export const getWeatherByCoordinates = async (
  lat: number,
  lon: number,
  preferredApi?: 'openweather' | 'weatherstack'
): Promise<ApiResponse> => {
  const apis = preferredApi
    ? [preferredApi, preferredApi === 'openweather' ? 'weatherstack' : 'openweather']
    : ['openweather', 'weatherstack'];

  for (const api of apis) {
    try {
      if (api === 'openweather') {
        const [current, forecast] = await Promise.all([
          OpenWeatherService.getCurrentWeather(lat, lon),
          OpenWeatherService.getForecast(lat, lon).catch(() => undefined),
        ]);
        const weatherData = mapOpenWeatherToWeatherData(current, forecast);
        return { success: true, data: weatherData, apiUsed: 'openweather' };
      } else {
        const data = await WeatherstackService.getCurrentWeather(lat, lon);
        const weatherData = mapWeatherstackToWeatherData(data);
        return { success: true, data: weatherData, apiUsed: 'weatherstack' };
      }
    } catch (error: any) {
      console.error(`${api} error:`, error.message);
      continue;
    }
  }

  return {
    success: false,
    error: 'All weather APIs failed. Please try again later.',
  };
};

export const getWeatherByCity = async (
  cityName: string,
  preferredApi?: 'openweather' | 'weatherstack'
): Promise<ApiResponse> => {
  const apis = preferredApi
    ? [preferredApi, preferredApi === 'openweather' ? 'weatherstack' : 'openweather']
    : ['openweather', 'weatherstack'];

  for (const api of apis) {
    try {
      if (api === 'openweather') {
        const current = await OpenWeatherService.searchCity(cityName);
        const forecast = await OpenWeatherService.getForecast(
          current.coord.lat,
          current.coord.lon
        ).catch(() => undefined);
        const weatherData = mapOpenWeatherToWeatherData(current, forecast);
        return { success: true, data: weatherData, apiUsed: 'openweather' };
      } else {
        const data = await WeatherstackService.searchCity(cityName);
        const weatherData = mapWeatherstackToWeatherData(data);
        return { success: true, data: weatherData, apiUsed: 'weatherstack' };
      }
    } catch (error: any) {
      console.error(`${api} error:`, error.message);
      continue;
    }
  }

  return {
    success: false,
    error: 'City not found or all weather APIs failed. Please try again.',
  };
};


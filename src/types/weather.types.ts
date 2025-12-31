export interface WeatherData {
  location: {
    name: string;
    country: string;
    region?: string;
    lat: number;
    lon: number;
  };
  current: {
    temperature: number;
    condition: string;
    description: string;
    icon: string;
    humidity: number;
    windSpeed: number;
    pressure: number;
    feelsLike: number;
    uvIndex?: number;
  };
  forecast?: {
    daily: Array<{
      date: string;
      maxTemp: number;
      minTemp: number;
      condition: string;
      icon: string;
    }>;
    hourly: Array<{
      time: string;
      temperature: number;
      condition: string;
      icon: string;
    }>;
  };
}

export interface ApiResponse {
  success: boolean;
  data?: WeatherData;
  error?: string;
  apiUsed?: string;
}


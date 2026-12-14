export interface HourlyWeather {
  time: string;
  weatherCode: number;
  rainProbability: number;
  cloudCoverage: number;
}

export interface WeatherData {
  time: string;
  temperature: number;
  feelsLike: number;
  weatherCode: number;
  humidity: number;
  cloudCoverage: number;
  windSpeed: number;
  hourly: HourlyWeather[];
}

export interface WeatherProvider {
  getWeather(latitude: number, longitude: number): Promise<WeatherData>;
}
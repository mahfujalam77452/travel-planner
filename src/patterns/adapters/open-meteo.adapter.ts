import { AppError } from '../../utils/app-error';
import { WeatherData, WeatherProvider } from './weather-provider';
import { logger } from '../../utils/logger';

export class OpenMeteoAdapter implements WeatherProvider {
  private baseUrl = 'https://api.open-meteo.com/v1/forecast';

  async getWeather(latitude: number, longitude: number): Promise<WeatherData> {
    const params = new URLSearchParams({
      latitude: String(latitude),
      longitude: String(longitude),
      current: 'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,cloud_cover,wind_speed_10m',
      hourly: 'precipitation_probability,precipitation,rain,showers,weather_code,cloud_cover',
      forecast_hours: '12',
      timezone: 'Asia/Dhaka',
    });

    try {
      const response = await fetch(`${this.baseUrl}?${params}`, { signal: AbortSignal.timeout(8000) });
      if (!response.ok) throw new Error(`Open-Meteo status ${response.status}`);
      const { current, hourly } = (await response.json()) as any;

      return {
        time: current.time,
        temperature: current.temperature_2m,
        feelsLike: current.apparent_temperature,
        weatherCode: current.weather_code,
        humidity: current.relative_humidity_2m,
        cloudCoverage: current.cloud_cover,
        windSpeed: current.wind_speed_10m,
        hourly: hourly.time.map((time: string, i: number) => ({
          time,
          weatherCode: hourly.weather_code[i],
          rainProbability: hourly.precipitation_probability[i] ?? 0,
          cloudCoverage: hourly.cloud_cover[i],
        })),
      };
    } catch (error) {
      logger.error({ err: error });
      throw new AppError(502, 'Weather service is unavailable');
    }
  }
}
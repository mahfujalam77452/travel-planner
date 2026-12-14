import { DESTINATIONS, findDestination } from '../../config/destinations';
import { WeatherProvider } from '../../patterns/adapters/weather-provider';
import { AppError } from '../../utils/app-error';
import { describeCode } from './weather-codes';

const describeTemperature = (t: number) =>
  t < 15 ? 'Cold' : t < 20 ? 'Cool' : t <= 29 ? 'Comfortable' : t <= 34 ? 'Warm' : 'Very Hot';

const describeRain = (p: number) =>
  p >= 60 ? 'Rain is likely' : p >= 30 ? 'There is a chance of rain' : p > 0 ? 'Low chance of rain' : 'No rain expected';

export class WeatherService {
  constructor(private provider: WeatherProvider) {}

  async getByDestination(name: string) {
    const destination = findDestination(name);
    if (!destination) {
      const options = DESTINATIONS.map((d) => d.name).join(', ');
      throw new AppError(400, `Unknown destination. Choose one of: ${options}`);
    }

    const data = await this.provider.getWeather(destination.latitude, destination.longitude);
    const condition = describeCode(data.weatherCode);
    const feeling = describeTemperature(data.temperature);
    const maxRain = Math.max(0, ...data.hourly.map((h) => h.rainProbability));
    const rain = describeRain(maxRain);

    return {
      location: { name: destination.name, city: destination.city, country: destination.country },
      currentWeather: {
        dateTime: data.time,
        temperature: { value: data.temperature, unit: '°C', description: feeling },
        feelsLike: { value: data.feelsLike, unit: '°C' },
        condition,
        humidity: { value: data.humidity, unit: '%' },
        cloudCoverage: { value: data.cloudCoverage, unit: '%' },
        windSpeed: { value: data.windSpeed, unit: 'km/h' },
      },
      rainForecast: { period: 'Next 12 hours', maximumProbability: maxRain, unit: '%', summary: rain },
      hourlyForecast: data.hourly.map((h) => ({
        time: h.time,
        condition: describeCode(h.weatherCode).description,
        rainProbability: h.rainProbability,
        cloudCoverage: h.cloudCoverage,
      })),
      summary: {
        title: `${condition.description} and ${feeling} Weather`,
        description: `Current condition: ${condition.description.toLowerCase()}, with ${data.cloudCoverage}% cloud coverage. ${rain} in the next 12 hours.`,
      },
    };
  }
}
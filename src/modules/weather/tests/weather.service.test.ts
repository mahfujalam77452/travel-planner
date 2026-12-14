import { describe, expect, it, vi } from 'vitest';
import { WeatherData, WeatherProvider } from '../../../patterns/adapters/weather-provider';
import { WeatherService } from '../weather.service';

const makeWeather = (overrides: Partial<WeatherData> = {}): WeatherData => ({
  time: '2026-12-10T17:00',
  temperature: 20.6,
  feelsLike: 21.1,
  weatherCode: 0,
  humidity: 63,
  cloudCoverage: 9,
  windSpeed: 2.8,
  hourly: [
    { time: '2026-12-10T17:00', weatherCode: 0, rainProbability: 0, cloudCoverage: 9 },
    { time: '2026-12-10T18:00', weatherCode: 61, rainProbability: 40, cloudCoverage: 50 },
    { time: '2026-12-10T19:00', weatherCode: 0, rainProbability: 10, cloudCoverage: 20 },
  ],
  ...overrides,
});

function setup(weather = makeWeather()) {
  const provider = { getWeather: vi.fn().mockResolvedValue(weather) };
  return { provider, service: new WeatherService(provider as WeatherProvider) };
}

describe('WeatherService', () => {
  it('does not call the provider for an unknown destination', async () => {
    const { provider, service } = setup();

    await expect(service.getByDestination('Paris')).rejects.toMatchObject({ status: 400 });
    expect(provider.getWeather).not.toHaveBeenCalled();
  });

  it('calls the provider with the destination coordinates', async () => {
    const { provider, service } = setup();

    await service.getByDestination('Jaflong');

    expect(provider.getWeather).toHaveBeenCalledWith(25.1569, 91.9943);
  });

  it('builds a human readable response', async () => {
    const { service } = setup();

    const result = await service.getByDestination('Jaflong');

    expect(result.location).toEqual({ name: 'Jaflong', city: 'Sylhet', country: 'Bangladesh' });
    expect(result.currentWeather.temperature.description).toBe('Comfortable');
    expect(result.currentWeather.condition.description).toBe('Clear Sky');
    expect(result.currentWeather.condition.descriptionBn).toBeTruthy();
    expect(result.summary.title).toBe('Clear Sky and Comfortable Weather');
    expect(result.hourlyForecast).toHaveLength(3);
  });

  it('uses the highest hourly probability for the rain summary', async () => {
    const { service } = setup();

    const result = await service.getByDestination('Jaflong');

    expect(result.rainForecast.maximumProbability).toBe(40);
    expect(result.rainForecast.summary).toBe('There is a chance of rain');
  });

  it('reports "No rain expected" when every probability is zero', async () => {
    const hourly = [{ time: '2026-12-10T17:00', weatherCode: 0, rainProbability: 0, cloudCoverage: 5 }];
    const { service } = setup(makeWeather({ hourly }));

    const result = await service.getByDestination('Jaflong');

    expect(result.rainForecast.summary).toBe('No rain expected');
  });
});
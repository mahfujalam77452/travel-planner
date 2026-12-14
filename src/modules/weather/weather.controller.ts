import { RequestHandler } from 'express';
import { z } from 'zod';
import { WeatherService } from './weather.service';

const querySchema = z.object({ destination: z.string().trim().min(1) });

export class WeatherController {
  constructor(private service: WeatherService) {}

  get: RequestHandler = async (req, res) => {
    const { destination } = querySchema.parse(req.query);
    res.json(await this.service.getByDestination(destination));
  };
}
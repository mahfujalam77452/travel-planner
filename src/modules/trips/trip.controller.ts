import { RequestHandler } from 'express';
import { z } from 'zod';
import { TripService } from './trip.service';

const parseId = (id: unknown) => z.coerce.number().int().positive().parse(id);

export class TripController {
  constructor(private trips: TripService) {}

  create: RequestHandler = async (req, res) => {
    res.status(201).json(await this.trips.create(res.locals.userId, req.body));
  };
  list: RequestHandler = async (_req, res) => {
    res.json(await this.trips.list(res.locals.userId));
  };
  get: RequestHandler = async (req, res) => {
    res.json(await this.trips.getOwned(parseId(req.params.id), res.locals.userId));
  };
  update: RequestHandler = async (req, res) => {
    res.json(await this.trips.update(parseId(req.params.id), res.locals.userId, req.body));
  };
  delete: RequestHandler = async (req, res) => {
    await this.trips.delete(parseId(req.params.id), res.locals.userId);
    res.status(204).send();
  };
}
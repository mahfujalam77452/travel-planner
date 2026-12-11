import { RequestHandler } from 'express';
import { parseId } from '../../utils/parse-id';
import { DestinationService } from './destination.service';

export class DestinationController {
  constructor(private service: DestinationService) {}

  listAvailable: RequestHandler = (_req, res) => {
    res.json(this.service.listAvailable());
  };
  add: RequestHandler = async (req, res) => {
    res.status(201).json(await this.service.add(parseId(req.params.id), res.locals.userId, req.body.destination));
  };
  list: RequestHandler = async (req, res) => {
    res.json(await this.service.list(parseId(req.params.id), res.locals.userId));
  };
}
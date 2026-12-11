import { RequestHandler } from 'express';
import { parseId } from '../../utils/parse-id';
import { ExpenseService } from './expense.service';

export class ExpenseController {
  constructor(private service: ExpenseService) {}

  add: RequestHandler = async (req, res) => {
    res.status(201).json(await this.service.add(parseId(req.params.id), res.locals.userId, req.body));
  };
  list: RequestHandler = async (req, res) => {
    res.json(await this.service.list(parseId(req.params.id), res.locals.userId));
  };
}
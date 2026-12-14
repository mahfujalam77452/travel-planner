import { RequestHandler } from 'express';
import { parseId } from '../../utils/parse-id';
import { BudgetService } from './budget.service';

export class BudgetController {
  constructor(private service: BudgetService) {}

  getSummary: RequestHandler = async (req, res) => {
    res.json(await this.service.getSummary(parseId(req.params.id), res.locals.userId));
  };
}
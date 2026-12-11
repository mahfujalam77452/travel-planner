import { RequestHandler } from 'express';
import { UserService } from './user.service';

export class UserController {
  constructor(private users: UserService) {}

  getProfile: RequestHandler = async (_req, res) => {
    res.json(await this.users.getProfile(res.locals.userId));
  };
  updateProfile: RequestHandler = async (req, res) => {
    res.json(await this.users.updateProfile(res.locals.userId, req.body.name));
  };
}
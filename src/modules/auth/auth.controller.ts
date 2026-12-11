import { RequestHandler } from 'express';
import { AuthService } from './auth.service';

export class AuthController {
  constructor(private auth: AuthService) {}

  register: RequestHandler = async (req, res) => {
    const { name, email, password } = req.body;
    res.status(201).json(await this.auth.register(name, email, password));
  };
  login: RequestHandler = async (req, res) => {
    res.json(await this.auth.login(req.body.email, req.body.password));
  };
}
import { RequestHandler } from 'express';
import bcrypt from 'bcryptjs';
import jwt, { SignOptions } from 'jsonwebtoken';
import { env } from '../../config/environment';
import { User } from '../../models';
import { AppError } from '../../utils/app-error';

export const register: RequestHandler = async (req, res) => {
  const { name, email, password } = req.body;
  if (await User.findOne({ where: { email } })) throw new AppError(409, 'Email already registered');
  const user = await User.create({ name, email, passwordHash: await bcrypt.hash(password, 10) });
  res.status(201).json({ id: user.id, name: user.name, email: user.email });
};

export const login: RequestHandler = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ where: { email } });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    throw new AppError(401, 'Wrong email or password');
  }
  const options = { expiresIn: env.jwtExpiresIn } as SignOptions;
  res.json({ token: jwt.sign({ userId: user.id }, env.jwtSecret, options) });
};
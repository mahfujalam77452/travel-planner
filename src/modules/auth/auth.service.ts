import bcrypt from 'bcryptjs';
import jwt, { SignOptions } from 'jsonwebtoken';
import { env } from '../../config/environment';
import { AppError } from '../../utils/app-error';
import { IUserRepository } from './auth.repository';

export class AuthService {
  constructor(private users: IUserRepository) {}

  async register(name: string, email: string, password: string) {
    if (await this.users.findByEmail(email)) throw new AppError(409, 'Email already registered');
    const user = await this.users.create({ name, email, passwordHash: await bcrypt.hash(password, 10) });
    return { id: user.id, name: user.name, email: user.email };
  }

  async login(email: string, password: string) {
    const user = await this.users.findByEmail(email);
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      throw new AppError(401, 'Wrong email or password');
    }
    const options = { expiresIn: env.jwtExpiresIn } as SignOptions;
    return { token: jwt.sign({ userId: user.id }, env.jwtSecret, options) };
  }
}
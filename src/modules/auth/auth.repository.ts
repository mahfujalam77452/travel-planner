import { User } from '../../models';

export interface UserRecord { id: number; name: string; email: string; passwordHash: string }

export interface IUserRepository {
  findByEmail(email: string): Promise<UserRecord | null>;
  findById(id: number): Promise<UserRecord | null>;
  create(data: Omit<UserRecord, 'id'>): Promise<UserRecord>;
  updateName(id: number, name: string): Promise<UserRecord | null>;
}

export class UserRepository implements IUserRepository {
  async findByEmail(email: string) {
    return (await User.findOne({ where: { email } }))?.toJSON() ?? null;
  }
  async findById(id: number) {
    return (await User.findByPk(id))?.toJSON() ?? null;
  }
  async create(data: Omit<UserRecord, 'id'>) {
    return (await User.create(data)).toJSON();
  }
  async updateName(id: number, name: string) {
    const user = await User.findByPk(id);
    return user ? (await user.update({ name })).toJSON() : null;
  }
}
import { AppError } from '../../utils/app-error';
import { IUserRepository, UserRecord } from '../auth/auth.repository';

export class UserService {
  constructor(private users: IUserRepository) {}

  async getProfile(id: number) {
    return this.toProfile(await this.users.findById(id));
  }
  async updateProfile(id: number, name: string) {
    return this.toProfile(await this.users.updateName(id, name));
  }
  private toProfile(user: UserRecord | null) {
    if (!user) throw new AppError(404, 'User not found');
    return { id: user.id, name: user.name, email: user.email }; // passwordHash বাদ
  }
}
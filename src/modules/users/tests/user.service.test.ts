import { describe, expect, it, vi } from 'vitest';
import { IUserRepository } from '../../auth/auth.repository';
import { UserService } from '../user.service';

function setup() {
  const repo = { findByEmail: vi.fn(), findById: vi.fn(), create: vi.fn(), updateName: vi.fn() };
  return { repo, service: new UserService(repo as unknown as IUserRepository) };
}

describe('UserService', () => {
  it('throws 404 when the user does not exist', async () => {
    const { repo, service } = setup();
    repo.findById.mockResolvedValue(null);

    await expect(service.getProfile(1)).rejects.toMatchObject({ status: 404 });
  });

  it('removes passwordHash from the profile', async () => {
    const { repo, service } = setup();
    repo.findById.mockResolvedValue({ id: 1, name: 'Rahim', email: 'rahim@example.com', passwordHash: 'secret-hash' });

    expect(await service.getProfile(1)).toEqual({ id: 1, name: 'Rahim', email: 'rahim@example.com' });
  });

  it('updates the name', async () => {
    const { repo, service } = setup();
    repo.updateName.mockResolvedValue({ id: 1, name: 'Karim', email: 'rahim@example.com', passwordHash: 'h' });

    const result = await service.updateProfile(1, 'Karim');

    expect(repo.updateName).toHaveBeenCalledWith(1, 'Karim');
    expect(result.name).toBe('Karim');
  });
});
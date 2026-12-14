import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { describe, expect, it, vi } from 'vitest';
import { env } from '../../../config/environment';
import { IUserRepository } from '../auth.repository';
import { AuthService } from '../auth.service';

function setup() {
  const repo = { findByEmail: vi.fn(), findById: vi.fn(), create: vi.fn(), updateName: vi.fn() };
  const service = new AuthService(repo as unknown as IUserRepository);
  return { repo, service };
}

describe('AuthService', () => {
  it('throws 409 when the email is already registered', async () => {
    const { repo, service } = setup();
    repo.findByEmail.mockResolvedValue({ id: 1 });

    await expect(service.register('Rahim', 'rahim@example.com', 'secret123')).rejects.toMatchObject({ status: 409 });
    expect(repo.create).not.toHaveBeenCalled();
  });

  it('hashes the password and never returns the hash', async () => {
    const { repo, service } = setup();
    repo.findByEmail.mockResolvedValue(null);
    repo.create.mockImplementation(async (data) => ({ id: 1, ...data }));

    const result = await service.register('Rahim', 'rahim@example.com', 'secret123');

    const saved = repo.create.mock.calls[0][0];
    expect(saved.passwordHash).not.toBe('secret123');
    expect(await bcrypt.compare('secret123', saved.passwordHash)).toBe(true);
    expect(result).toEqual({ id: 1, name: 'Rahim', email: 'rahim@example.com' });
  });

  it('throws 401 on login when the user does not exist', async () => {
    const { repo, service } = setup();
    repo.findByEmail.mockResolvedValue(null);

    await expect(service.login('x@example.com', 'secret123')).rejects.toMatchObject({ status: 401 });
  });

  it('throws 401 on login with a wrong password', async () => {
    const { repo, service } = setup();
    repo.findByEmail.mockResolvedValue({ id: 1, passwordHash: await bcrypt.hash('correct-pass', 4) });

    await expect(service.login('rahim@example.com', 'wrong-pass')).rejects.toMatchObject({ status: 401 });
  });

  it('returns a JWT containing the userId for correct credentials', async () => {
    const { repo, service } = setup();
    repo.findByEmail.mockResolvedValue({ id: 7, passwordHash: await bcrypt.hash('secret123', 4) });

    const { token } = await service.login('rahim@example.com', 'secret123');

    expect(jwt.verify(token, env.jwtSecret)).toMatchObject({ userId: 7 });
  });
});
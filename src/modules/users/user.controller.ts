import { RequestHandler } from 'express';
import { User } from '../../models';
import { AppError } from '../../utils/app-error';

async function findUser(id: number) {
  const user = await User.findByPk(id, { attributes: ['id', 'name', 'email'] });
  if (!user) throw new AppError(404, 'User not found');
  return user;
}

export const getProfile: RequestHandler = async (_req, res) => {
  res.json(await findUser(res.locals.userId));
};

export const updateProfile: RequestHandler = async (req, res) => {
  const user = await findUser(res.locals.userId);
  res.json(await user.update({ name: req.body.name }));
};
import { RequestHandler } from 'express';
import { z } from 'zod';
import { Trip } from '../../models';
import { AppError } from '../../utils/app-error';

// userId সহ খোঁজা হচ্ছে, যাতে একজন অন্যজনের trip দেখতে না পারে
async function findOwnTrip(id: unknown, userId: number) {
  const tripId = z.coerce.number().int().positive().parse(id);
  const trip = await Trip.findOne({ where: { id: tripId, userId } });
  if (!trip) throw new AppError(404, 'Trip not found');
  return trip;
}

export const createTrip: RequestHandler = async (req, res) => {
  res.status(201).json(await Trip.create({ ...req.body, userId: res.locals.userId }));
};

export const listTrips: RequestHandler = async (_req, res) => {
  res.json(await Trip.findAll({ where: { userId: res.locals.userId }, order: [['startDate', 'ASC']] }));
};

export const getTrip: RequestHandler = async (req, res) => {
  res.json(await findOwnTrip(req.params.id, res.locals.userId));
};

export const updateTrip: RequestHandler = async (req, res) => {
  const trip = await findOwnTrip(req.params.id, res.locals.userId);
  const start = req.body.startDate ?? trip.startDate;
  const end = req.body.endDate ?? trip.endDate;
  if (end < start) throw new AppError(400, 'endDate cannot be before startDate');
  res.json(await trip.update(req.body));
};

export const deleteTrip: RequestHandler = async (req, res) => {
  const trip = await findOwnTrip(req.params.id, res.locals.userId);
  await trip.destroy();
  res.status(204).send();
};
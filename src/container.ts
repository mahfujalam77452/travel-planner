import { AuthController } from './modules/auth/auth.controller';
import { UserRepository } from './modules/auth/auth.repository';
import { AuthService } from './modules/auth/auth.service';
import { TripController } from './modules/trips/trip.controller';
import { TripRepository } from './modules/trips/trip.repository';
import { TripService } from './modules/trips/trip.service';
import { UserController } from './modules/users/user.controller';
import { UserService } from './modules/users/user.service';

const userRepository = new UserRepository();
const tripService = new TripService(new TripRepository());

export const authController = new AuthController(new AuthService(userRepository));
export const userController = new UserController(new UserService(userRepository));
export const tripController = new TripController(tripService);
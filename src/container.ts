import { AuthController } from './modules/auth/auth.controller';
import { UserRepository } from './modules/auth/auth.repository';
import { AuthService } from './modules/auth/auth.service';
import { TripController } from './modules/trips/trip.controller';
import { TripRepository } from './modules/trips/trip.repository';
import { TripService } from './modules/trips/trip.service';
import { UserController } from './modules/users/user.controller';
import { UserService } from './modules/users/user.service';
import { DestinationController } from './modules/destinations/destination.controller';
import { DestinationRepository } from './modules/destinations/destination.repository';
import { DestinationService } from './modules/destinations/destination.service';
import { ItineraryController } from './modules/itinerary/itinerary.controller';
import { ItineraryRepository } from './modules/itinerary/itinerary.repository';
import { ItineraryService } from './modules/itinerary/itinerary.service';
import { ExpenseController } from './modules/expenses/expense.controller';
import { ExpenseRepository } from './modules/expenses/expense.repository';
import { ExpenseService } from './modules/expenses/expense.service';
import { BudgetController } from './modules/trips/budget.controller';
import { BudgetService } from './modules/trips/budget.service';
import { OpenMeteoAdapter } from './patterns/adapters/open-meteo.adapter';
import { WeatherController } from './modules/weather/weather.controller';
import { WeatherService } from './modules/weather/weather.service';
import { ActivityLogRepository } from './modules/trips/activity-log.repository';
import { TripEventPublisher } from './patterns/observers/trip-events';
import { ActivityLogObserver, ConfirmationEmailObserver } from './patterns/observers/trip-observers';
import { SmtpEmailService } from './utils/email.service';




const userRepository = new UserRepository();
const tripEvents = new TripEventPublisher();
tripEvents.subscribe(new ActivityLogObserver(new ActivityLogRepository()));
tripEvents.subscribe(new ConfirmationEmailObserver(userRepository, new SmtpEmailService()));

const tripService = new TripService(new TripRepository(), tripEvents);

export const authController = new AuthController(new AuthService(userRepository));
export const userController = new UserController(new UserService(userRepository));
export const tripController = new TripController(tripService);

export const destinationController = new DestinationController(
  new DestinationService(new DestinationRepository(), tripService),
);
export const itineraryController = new ItineraryController(
  new ItineraryService(new ItineraryRepository(), tripService),
);
export const expenseController = new ExpenseController(
  new ExpenseService(new ExpenseRepository(), tripService),
);
export const budgetController = new BudgetController(
  new BudgetService(tripService, new ItineraryRepository(), new ExpenseRepository()),
);

export const weatherController = new WeatherController(new WeatherService(new OpenMeteoAdapter()));
import { IUserRepository } from '../../modules/auth/auth.repository';
import { ActivityLogRepository } from '../../modules/trips/activity-log.repository';
import { TripRecord } from '../../modules/trips/trip.repository';
import { EmailService } from '../../utils/email.service';
import { TripObserver } from './trip-events';

export class ActivityLogObserver implements TripObserver {
  constructor(private logs: ActivityLogRepository) {}

  async onTripCreated(trip: TripRecord) {
    await this.logs.create(trip.userId, trip.id, 'TRIP_CREATED');
  }
}

export class ConfirmationEmailObserver implements TripObserver {
  constructor(private users: IUserRepository, private email: EmailService) {}

  async onTripCreated(trip: TripRecord) {
    const user = await this.users.findById(trip.userId);
    if (!user) return;
    await this.email.send(
      user.email,
      `Trip created: ${trip.title}`,
      `Hi ${user.name},\n\nYour trip "${trip.title}" (${trip.startDate} to ${trip.endDate}) has been created.`,
    );
  }
}
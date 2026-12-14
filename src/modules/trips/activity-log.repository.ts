import { ActivityLog } from '../../models';

export class ActivityLogRepository {
  async create(userId: number, tripId: number, action: string) {
    console.log("Activity log :- ", "UserId : ",userId, " TripId : ",tripId, " Activity : " ,action)
    await ActivityLog.create({ userId, tripId, action });
  }
}
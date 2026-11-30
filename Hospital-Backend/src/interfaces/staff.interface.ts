export interface RecurringSchedule { day?: string; isFreeDay?: boolean; timeSlots?: { startTime: string; endTime: string }[]; recurrence?: string; startDate?: Date; endDate?: Date; }
export interface CustomSchedule { date?: Date; isFreeDay?: boolean; timeSlots?: { startTime: string; endTime: string }[]; }
export interface IStaff { name: string; email: string; password: string; role: string; contactInformation?: string; department?: string; schedule?: Record<string, unknown>; }

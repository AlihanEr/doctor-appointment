export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  image: string;
  availableDays: number[]; // 0 = Sunday, 1 = Monday, etc.
  timeSlots: string[];
}

export interface Appointment {
  doctorId: string;
  doctorName: string;
  date: Date;
  timeSlot: string;
  firstName: string;
  lastName: string;
  email: string;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

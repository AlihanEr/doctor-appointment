import { Doctor } from '../types';

export const doctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Sarah Johnson',
    specialty: 'General Practice',
    image: '/doctors/doctor1.jpg',
    availableDays: [1, 2, 3, 4, 5], // Monday to Friday
    timeSlots: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
  },
  {
    id: '2',
    name: 'Dr. Michael Chen',
    specialty: 'Cardiology',
    image: '/doctors/doctor2.jpg',
    availableDays: [1, 3, 5], // Monday, Wednesday, Friday
    timeSlots: ['10:00', '11:00', '14:00', '15:00'],
  },
  {
    id: '3',
    name: 'Dr. Emily Rodriguez',
    specialty: 'Pediatrics',
    image: '/doctors/doctor3.jpg',
    availableDays: [2, 4], // Tuesday, Thursday
    timeSlots: ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00'],
  },
];

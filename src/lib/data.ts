import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';
import { format, addDays, nextSaturday } from 'date-fns';

// TYPES
export type Consultant = {
  id: string;
  name: string;
  title: string;
  avatar: ImagePlaceholder | undefined;
};

export type Availability = {
  [date: string]: string[];
};

export type Booking = {
  id: string;
  customerName: string;
  date: string;
  time: string;
  service: string;
  status: 'Confirmed' | 'Pending' | 'Canceled';
  meetingType: 'Google Meet' | 'Zoom' | 'Phone Call' | 'In-person';
};

// MOCK DATA
export const consultants: { [id: string]: Consultant } = {
  'jane-doe': {
    id: 'jane-doe',
    name: 'Jane Doe',
    title: 'Growth Consultant',
    avatar: PlaceHolderImages.find((p) => p.id === 'avatar-jane-doe'),
  },
};

const today = new Date();
const tomorrow = addDays(today, 1);
const nextWeek = addDays(today, 7);
const dayAfterNextWeek = addDays(today, 8);
const floodedDay = nextSaturday(today);

// Function to generate time slots
const generateTimeSlots = (count: number, startHour: number = 9): string[] => {
  return Array.from({ length: count }, (_, i) => {
    const hour = startHour + i;
    return `${hour.toString().padStart(2, '0')}:00`;
  });
};

export const availability: Availability = {
  [format(tomorrow, 'yyyy-MM-dd')]: generateTimeSlots(8),
  [format(floodedDay, 'yyyy-MM-dd')]: generateTimeSlots(2, 14), // Flooded day
  [format(addDays(tomorrow, 1), 'yyyy-MM-dd')]: generateTimeSlots(5),
  [format(addDays(tomorrow, 2), 'yyyy-MM-dd')]: generateTimeSlots(7, 10),
  [format(nextWeek, 'yyyy-MM-dd')]: generateTimeSlots(8),
  [format(dayAfterNextWeek, 'yyyy-MM-dd')]: generateTimeSlots(6),
  [format(addDays(nextWeek, 2), 'yyyy-MM-dd')]: generateTimeSlots(4, 13),
  [format(addDays(nextWeek, 3), 'yyyy-MM-dd')]: generateTimeSlots(8),
};

export const bookings: Booking[] = [
  {
    id: '1',
    customerName: 'Alice Johnson',
    date: format(addDays(today, -2), 'yyyy-MM-dd'),
    time: '10:00',
    service: '30 Min Consultation',
    status: 'Confirmed',
    meetingType: 'Google Meet',
  },
  {
    id: '2',
    customerName: 'Bob Williams',
    date: format(addDays(today, -1), 'yyyy-MM-dd'),
    time: '14:00',
    service: '60 Min Strategy Session',
    status: 'Confirmed',
    meetingType: 'Zoom',
  },
  {
    id: '3',
    customerName: 'Charlie Brown',
    date: format(tomorrow, 'yyyy-MM-dd'),
    time: '11:00',
    service: '30 Min Consultation',
    status: 'Confirmed',
    meetingType: 'Phone Call',
  },
  {
    id: '4',
    customerName: 'Diana Prince',
    date: format(tomorrow, 'yyyy-MM-dd'),
    time: '15:00',
    service: '30 Min Consultation',
    status: 'Pending',
    meetingType: 'Google Meet',
  },
];

import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';
import { format, addDays, nextSaturday, subDays } from 'date-fns';

// TYPES
export type Consultant = {
  id: string;
  name: string;
  title: string;
  phone: string;
  address: string;
  avatar: ImagePlaceholder | undefined;
};

export type Availability = {
  [date: string]: string[];
};

export type Booking = {
  id: string;
  customerName: string;
  customerEmail: string;
  notes?: string;
  guests: string[];
  date: string;
  time: string;
  serviceId: string;
  serviceName: string;
  consultantId: string;
  status: 'Confirmed' | 'Pending' | 'Canceled';
  meetingType: 'Google Meet' | 'Zoom' | 'Phone Call' | 'In-person';
  createdAt: any; // serverTimestamp
};

export type Schedule = {
    id: string;
    userId: string;
    name: string;
    duration: number;
    price: number;
    url: string;
    description: string;
    availability: {
      weekly: Record<string, { from: string; to: string }>;
      overrides: string[];
    },
    createdAt: any; // serverTimestamp
}

// MOCK DATA - This will be replaced by Firestore data
export const consultants: { [id: string]: Consultant } = {
  'jane-doe': {
    id: 'jane-doe',
    name: 'Jane Doe',
    title: 'Growth Consultant',
    phone: '+1 (555) 123-4567',
    address: '123 Main St, Anytown, USA 12345',
    avatar: PlaceHolderImages.find((p) => p.id === 'avatar-jane-doe'),
  },
  'john-smith': {
    id: 'john-smith',
    name: 'John Smith',
    title: 'Marketing Expert',
    phone: '+1 (555) 987-6543',
    address: '456 Oak Ave, Anytown, USA 12345',
    avatar: PlaceHolderImages.find((p) => p.id === 'avatar-john-smith'),
  },
  'emily-jones': {
    id: 'emily-jones',
    name: 'Emily Jones',
    title: 'Financial Advisor',
    phone: '+1 (555) 555-5555',
    address: '789 Pine Ln, Anytown, USA 12345',
    avatar: PlaceHolderImages.find((p) => p.id === 'avatar-emily-jones'),
  },
};

const today = new Date();
const tomorrow = addDays(today, 1);
const busyDay = nextSaturday(today);

// Function to generate time slots
const generateTimeSlots = (count: number, startHour: number = 9): string[] => {
  return Array.from({ length: count }, (_, i) => {
    const hour = startHour + i;
    return `${hour.toString().padStart(2, '0')}:00`;
  });
};

export const availability: Availability = {
  [format(tomorrow, 'yyyy-MM-dd')]: generateTimeSlots(8),
  [format(busyDay, 'yyyy-MM-dd')]: generateTimeSlots(4, 14), // A busy day with few slots to trigger AI suggestions
  [format(addDays(tomorrow, 1), 'yyyy-MM-dd')]: generateTimeSlots(5),
  [format(addDays(tomorrow, 2), 'yyyy-MM-dd')]: generateTimeSlots(7, 10),
  [format(addDays(today, 7), 'yyyy-MM-dd')]: generateTimeSlots(8),
  [format(addDays(today, 8), 'yyyy-MM-dd')]: generateTimeSlots(6),
  [format(addDays(today, 9), 'yyyy-MM-dd')]: generateTimeSlots(4, 13),
  [format(addDays(today, 10), 'yyyy-MM-dd')]: generateTimeSlots(8),
};

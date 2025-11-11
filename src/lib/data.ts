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
  date: string;
  time: string;
  service: string;
  status: 'Confirmed' | 'Pending' | 'Canceled';
  meetingType: 'Google Meet' | 'Zoom' | 'Phone Call' | 'In-person';
};

export type Service = {
    id: string;
    name: string;
    duration: number;
    price: number;
    url: string;
    description: string;
}

// MOCK DATA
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

export const services: Service[] = [
    {
        id: '30-min',
        name: '30-Minute Consultation',
        duration: 30,
        price: 12,
        url: "/book/jane-doe?service=30-min",
        description: "A quick chat to assess your needs and see how I can help.",
    },
    {
        id: '60-min',
        name: '60-Minute Strategy Session',
        duration: 60,
        price: 24,
        url: "/book/jane-doe?service=60-min",
        description: "A deep dive into your business to create a growth strategy."
    },
    {
        id: 'marketing-audit',
        name: 'Marketing Audit',
        duration: 90,
        price: 75,
        url: '/book/john-smith?service=marketing-audit',
        description: 'Comprehensive review of your current marketing efforts with actionable recommendations.',
    },
    {
        id: 'financial-planning',
        name: 'Personal Financial Planning',
        duration: 60,
        price: 100,
        url: '/book/emily-jones?service=financial-planning',
        description: 'Create a roadmap for your financial future, from budgeting to investments.',
    }
];

const today = new Date();
const tomorrow = addDays(today, 1);
const nextWeek = addDays(today, 7);
const dayAfterNextWeek = addDays(today, 8);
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
  [format(nextWeek, 'yyyy-MM-dd')]: generateTimeSlots(8),
  [format(dayAfterNextWeek, 'yyyy-MM-dd')]: generateTimeSlots(6),
  [format(addDays(nextWeek, 2), 'yyyy-MM-dd')]: generateTimeSlots(4, 13),
  [format(addDays(nextWeek, 3), 'yyyy-MM-dd')]: generateTimeSlots(8),
};

export const bookings: Booking[] = [
    {
      id: '1',
      customerName: 'Alice Johnson',
      date: format(subDays(today, 5), 'yyyy-MM-dd'),
      time: '10:00',
      service: '30 Min Consultation',
      status: 'Confirmed',
      meetingType: 'Google Meet',
    },
    {
      id: '2',
      customerName: 'Bob Williams',
      date: format(subDays(today, 3), 'yyyy-MM-dd'),
      time: '14:00',
      service: '60 Min Strategy Session',
      status: 'Confirmed',
      meetingType: 'Zoom',
    },
    {
        id: '3',
        customerName: 'Charlie Brown',
        date: format(subDays(today, 10), 'yyyy-MM-dd'),
        time: '11:00',
        service: '30 Min Consultation',
        status: 'Canceled',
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
    {
        id: '5',
        customerName: 'Eve Adams',
        date: format(addDays(today, 3), 'yyyy-MM-dd'),
        time: '09:00',
        service: '60 Min Strategy Session',
        status: 'Confirmed',
        meetingType: 'In-person',
    },
    {
        id: '6',
        customerName: 'Frank Miller',
        date: format(addDays(today, 5), 'yyyy-MM-dd'),
        time: '16:00',
        service: '30 Min Consultation',
        status: 'Confirmed',
        meetingType: 'Zoom',
    },
  ];

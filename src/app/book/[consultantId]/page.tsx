
'use client';
import React, { useState, useEffect, Suspense } from 'react';
import { consultants, availability, Schedule } from '@/lib/data';
import { BookingScheduler } from '@/components/booking-scheduler';
import { notFound, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Logo } from '@/components/icons';
import { BackButton } from '@/components/back-button';
import { Loader } from 'lucide-react';

type PageProps = {
  params: {
    consultantId: string;
  };
};

// Mock schedule data for demonstration
const mockSchedules: { [id: string]: Schedule } = {
    'service-1': {
        id: 'service-1',
        userId: 'jane-doe',
        name: '30-Minute Intro Call',
        duration: 30,
        price: 0,
        url: '',
        description: 'A quick introduction call to discuss your needs.',
        availability: { weekly: {}, overrides: [] },
        createdAt: new Date(),
    },
    'service-2': {
        id: 'service-2',
        userId: 'jane-doe',
        name: '60-Minute Strategy Session',
        duration: 60,
        price: 25,
        url: '',
        description: 'A deep-dive session to map out your growth strategy.',
        availability: { weekly: {}, overrides: [] },
        createdAt: new Date(),
    },
};

function BookingPageContent({ params }: PageProps) {
  const searchParams = useSearchParams();
  const serviceId = searchParams.get('service');
  const consultant = consultants[params.consultantId];
  const [schedule, setSchedule] = useState<Schedule | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (serviceId) {
      const foundSchedule = mockSchedules[serviceId];
      setSchedule(foundSchedule || null);
    }
    setIsLoading(false);
  }, [serviceId]);

  if (!consultant || (!isLoading && !schedule)) {
    notFound();
  }

  if (isLoading) {
    return <div className="flex h-screen items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-background">
       <header className="border-b">
        <div className="container flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
                <Logo />
            </Link>
            <BackButton />
        </div>
      </header>
      <main className="container mx-auto py-8">
        <div className="lg:col-span-2">
            {schedule && <BookingScheduler service={schedule} consultant={consultant} availability={availability} />}
        </div>
      </main>
    </div>
  );
}


export default function BookingPage({ params }: PageProps) {
  return (
    <Suspense fallback={<div className="flex h-screen items-center justify-center"><Loader className="animate-spin" /></div>}>
      <BookingPageContent params={params} />
    </Suspense>
  )
}

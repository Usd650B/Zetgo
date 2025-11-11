
'use client';
import React from 'react';
import { consultants, availability } from '@/lib/data';
import { BookingScheduler } from '@/components/booking-scheduler';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Logo } from '@/components/icons';
import { BackButton } from '@/components/back-button';
import { useDoc } from '@/firebase';
import { doc } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { Schedule } from '@/lib/data';

type PageProps = {
  params: {
    consultantId: string;
  };
  searchParams: { [key: string]: string | string[] | undefined };
};

export default function BookingPage({ params, searchParams }: PageProps) {
  const firestore = useFirestore();
  const serviceId = searchParams?.service as string;
  
  const consultant = consultants[params.consultantId];
  
  const scheduleRef = serviceId ? doc(firestore, 'schedules', serviceId) : null;
  const { data: schedule, isLoading } = useDoc<Schedule>(scheduleRef);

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

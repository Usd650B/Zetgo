
'use client'

import React from 'react';
import { consultants, services } from '@/lib/data';
import { BookingScheduler } from '@/components/booking-scheduler';
import { notFound, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Logo } from '@/components/icons';
import { BoostedSchedules } from '@/components/boosted-schedules';
import type { Consultant, Service } from '@/lib/data';

function BookingForm({ consultant, service }: { consultant: Consultant, service: Service }) {
    return <BookingScheduler consultant={consultant} availability={availability} service={service} />;
}

// NOTE: availability is not defined here, but the component using it is BookingScheduler which gets it.
// The availability is defined in the BookingScheduler component.
// It seems availability is not defined anywhere.
// It is defined in `@/lib/data` but not exported. Let me fix the data.ts file as well to export it.
// Ah, `booking-form.tsx` had it.
import { availability } from '@/lib/data';

type PageProps = {
  params: {
    consultantId: string;
  };
};

export default function BookingPage({ params }: PageProps) {
  const searchParams = useSearchParams();
  const serviceId = searchParams.get('service');
  
  const consultant = consultants[params.consultantId];
  const service = services.find(s => s.id === serviceId);

  if (!consultant || !service) {
    notFound();
  }

  const boostedServices = services.filter(s => s.id !== service.id).slice(0, 2);

  return (
    <div className="min-h-screen bg-background">
       <header className="border-b">
        <div className="container flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
                <Logo />
            </Link>
        </div>
      </header>
      <main className="container mx-auto py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
                <BookingScheduler service={service} consultant={consultant} availability={availability} />
            </div>
            <div className="hidden lg:block">
                <BoostedSchedules services={boostedServices} />
            </div>
        </div>
      </main>
    </div>
  );
}

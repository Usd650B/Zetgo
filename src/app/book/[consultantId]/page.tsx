import { consultants, availability, services } from '@/lib/data';
import { BookingScheduler } from '@/components/booking-scheduler';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Logo } from '@/components/icons';
import React from 'react';

type PageProps = {
  params: {
    consultantId: string;
  };
  searchParams: {
    service?: string;
  }
};

export default function BookingPage({ params, searchParams }: PageProps) {
  const consultant = consultants[params.consultantId];
  const service = services.find(s => s.id === searchParams.service);

  if (!consultant || !service) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
       <header className="border-b">
        <div className="container flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
                <Logo />
            </Link>
        </div>
      </header>
      <main>
        <BookingScheduler consultant={consultant} availability={availability} service={service} />
      </main>
    </div>
  );
}

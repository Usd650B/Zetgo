import { consultants, services } from '@/lib/data';
import { BookingForm } from '@/app/book/[consultantId]/booking-form';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Logo } from '@/components/icons';
import React from 'react';
import { BoostedSchedules } from '@/components/boosted-schedules';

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
                <BookingForm service={service} consultant={consultant} />
            </div>
            <div className="hidden lg:block">
                <BoostedSchedules services={boostedServices} />
            </div>
        </div>
      </main>
    </div>
  );
}

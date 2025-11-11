
import React from 'react';
import { consultants, services } from '@/lib/data';
import { BookingScheduler } from '@/components/booking-scheduler';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Logo } from '@/components/icons';
import { availability } from '@/lib/data';
import { BackButton } from '@/components/back-button';

type PageProps = {
  params: {
    consultantId: string;
  };
  searchParams: { [key: string]: string | string[] | undefined };
};

export default function BookingPage({ params, searchParams }: PageProps) {
  const serviceId = searchParams?.service;
  
  const consultant = consultants[params.consultantId];
  const service = services.find(s => s.id === serviceId);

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
            <BackButton />
        </div>
      </header>
      <main className="container mx-auto py-8">
        <div className="lg:col-span-2">
            <BookingScheduler service={service} consultant={consultant} availability={availability} />
        </div>
      </main>
    </div>
  );
}

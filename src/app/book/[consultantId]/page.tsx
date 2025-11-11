import { consultants, availability } from '@/lib/data';
import { BookingScheduler } from '@/components/booking-scheduler';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Logo } from '@/components/icons';

type PageProps = {
  params: {
    consultantId: string;
  };
};

export default function BookingPage({ params }: PageProps) {
  const consultant = consultants[params.consultantId];

  if (!consultant) {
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
        <BookingScheduler consultant={consultant} availability={availability} />
      </main>
    </div>
  );
}

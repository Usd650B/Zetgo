
'use client';
import Link from 'next/link';
import { Suspense, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Loader } from 'lucide-react';

function SuccessContent() {
  const searchParams = useSearchParams();

  useEffect(() => {
    // This is where you would typically save booking details to your database.
    // For this mock version, we just remove the details from session storage.
    const scheduleId = searchParams.get('scheduleId');
    const consultantId = searchParams.get('consultantId');
    const bookingDetails = JSON.parse(sessionStorage.getItem('bookingDetails') || '{}');

    if (scheduleId && consultantId && bookingDetails.date) {
      console.log('Booking successful for:', { scheduleId, consultantId, ...bookingDetails });
      sessionStorage.removeItem('bookingDetails');
    }
  }, [searchParams]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="text-center items-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <CardTitle className="mt-4 text-3xl font-bold">Booking Confirmed!</CardTitle>
          <CardDescription className="text-base">
            Your payment was successful and your meeting is scheduled. A confirmation email and calendar invite are on their way to you.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Button asChild className="w-full" size="lg">
            <Link href="/dashboard/bookings">View My Bookings</Link>
          </Button>
          <Button variant="outline" asChild className="w-full" size="lg">
            <Link href="/">Back to Homepage</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

export default function BookingSuccessPage() {
    return (
      <Suspense fallback={<div className="flex h-screen items-center justify-center"><Loader className="animate-spin" /></div>}>
        <SuccessContent />
      </Suspense>
    )
}

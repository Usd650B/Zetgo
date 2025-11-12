'use client';

import { useMemo, useState, useEffect } from "react";
import { DashboardHeader } from "@/components/dashboard-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Booking } from "@/lib/data";
import { cn } from "@/lib/utils";
import { isPast, format } from "date-fns";
import { useUser } from "@/supabase";
import { Loader } from "lucide-react";

// Mock Data for demonstration
const mockBookings: Booking[] = [
    {
      id: '1',
      customerName: 'Alice Johnson',
      serviceName: '60-Minute Strategy Session',
      date: '2024-07-15',
      time: '10:00',
      status: 'Confirmed',
      customerEmail: 'alice@example.com',
      notes: 'Looking forward to it!',
      guests: [],
      serviceId: 'service-2',
      consultantId: 'jane-doe',
      meetingType: 'Google Meet',
      createdAt: new Date(),
    },
    {
      id: '4',
      customerName: 'David Lee',
      serviceName: '30-Minute Intro Call',
      date: '2024-07-10',
      time: '09:00',
      status: 'Confirmed',
      customerEmail: 'david@example.com',
      notes: '',
      guests: [],
      serviceId: 'service-1',
      consultantId: 'jane-doe',
      meetingType: 'Phone Call',
      createdAt: new Date(),
    }
  ];

const BookingsTable = ({ bookings, isLoading }: { bookings: Booking[], isLoading: boolean }) => {
    if (isLoading) {
        return <div className="flex justify-center items-center py-8"><Loader className="animate-spin" /></div>;
    }
    if (bookings.length === 0) {
        return <div className="text-center text-muted-foreground py-8">No meetings to display.</div>
    }

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Customer</TableHead>
                    <TableHead>Service</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Time</TableHead>
                    <TableHead>Status</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {bookings.map((booking) => (
                    <TableRow key={booking.id}>
                        <TableCell className="font-medium">{booking.customerName}</TableCell>
                        <TableCell>{booking.serviceName}</TableCell>
                        <TableCell>{format(new Date(booking.date), 'PPP')}</TableCell>
                        <TableCell>{booking.time}</TableCell>
                        <TableCell>
                            <Badge variant={booking.status === 'Confirmed' ? 'default' : 'secondary'}
                            className={cn(
                                'bg-green-100 text-green-800',
                                booking.status === 'Pending' && 'bg-yellow-100 text-yellow-800',
                                booking.status === 'Canceled' && 'bg-red-100 text-red-800'
                            )}>
                                {booking.status}
                            </Badge>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
};


export default function MeetingsPage() {
    const { user } = useUser();
    const [isLoading, setIsLoading] = useState(true);
    const [bookings, setBookings] = useState<Booking[]>([]);

    useEffect(() => {
        if (user) {
            setBookings(mockBookings.filter(b => b.consultantId === 'jane-doe'));
        }
        setIsLoading(false);
    }, [user]);

    const pastBookings = useMemo(() => {
        return bookings?.filter(b => (b.status === 'Confirmed' || b.status === 'Pending') && isPast(new Date(`${b.date}T${b.time}`))) || [];
    }, [bookings]);

    return (
        <div className="flex min-h-screen w-full flex-col">
            <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
                <DashboardHeader title="Meetings" />
                <div className="grid gap-4 md:grid-cols-1">
                <Card>
                    <CardHeader>
                        <CardTitle>Completed Meetings</CardTitle>
                        <CardDescription>
                            Here is a list of all your past meetings.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <BookingsTable bookings={pastBookings} isLoading={isLoading} />
                    </CardContent>
                </Card>
                </div>
            </main>
        </div>
    );
}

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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { isPast, format } from "date-fns";
import { useUser } from "@/firebase";
import { Loader } from "lucide-react";

// Mock Data for demonstration
const mockBookings: Booking[] = [
    {
      id: '1',
      customerName: 'Alice Johnson',
      serviceName: '60-Minute Strategy Session',
      date: '2024-08-15',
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
      id: '2',
      customerName: 'Bob Williams',
      serviceName: '30-Minute Intro Call',
      date: '2024-08-16',
      time: '14:30',
      status: 'Confirmed',
      customerEmail: 'bob@example.com',
      notes: '',
      guests: [],
      serviceId: 'service-1',
      consultantId: 'jane-doe',
      meetingType: 'Zoom',
      createdAt: new Date(),
    },
    {
      id: '3',
      customerName: 'Charlie Brown',
      serviceName: '60-Minute Strategy Session',
      date: '2024-07-20',
      time: '11:00',
      status: 'Canceled',
      customerEmail: 'charlie@example.com',
      notes: 'Had to reschedule.',
      guests: [],
      serviceId: 'service-2',
      consultantId: 'jane-doe',
      meetingType: 'Google Meet',
      createdAt: new Date(),
    },
  ];

const BookingsTable = ({ bookings, isLoading }: { bookings: Booking[], isLoading: boolean }) => {
    if (isLoading) {
        return <div className="flex justify-center items-center py-8"><Loader className="animate-spin" /></div>;
    }
    if (bookings.length === 0) {
        return <div className="text-center text-muted-foreground py-8">No bookings to display.</div>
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


export default function BookingsPage() {
    const { user } = useUser();
    const [isLoading, setIsLoading] = useState(true);
    const [bookings, setBookings] = useState<Booking[]>([]);

    useEffect(() => {
        // Simulate fetching data
        if (user) {
            setBookings(mockBookings.filter(b => b.consultantId === 'jane-doe')); // using mock consultant for demo
        }
        setIsLoading(false);
    }, [user]);

    const upcomingBookings = useMemo(() => {
        return bookings?.filter(b => (b.status === 'Confirmed' || b.status === 'Pending') && !isPast(new Date(`${b.date}T${b.time}`))) || [];
    }, [bookings]);
    
    const canceledBookings = useMemo(() => {
        return bookings?.filter(b => b.status === 'Canceled') || [];
    }, [bookings]);

    return (
        <div className="flex min-h-screen w-full flex-col">
            <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
                <DashboardHeader title="Bookings" />
                <div className="grid gap-4 md:grid-cols-1">
                <Card>
                    <CardHeader>
                        <CardTitle>All Bookings</CardTitle>
                        <CardDescription>
                            Here is a list of all your bookings.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Tabs defaultValue="upcoming" className="w-full">
                            <TabsList className="grid w-full grid-cols-2">
                                <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
                                <TabsTrigger value="canceled">Canceled</TabsTrigger>
                            </TabsList>
                            <TabsContent value="upcoming">
                                <BookingsTable bookings={upcomingBookings} isLoading={isLoading} />
                            </TabsContent>
                             <TabsContent value="canceled">
                                <BookingsTable bookings={canceledBookings} isLoading={isLoading} />
                            </TabsContent>
                        </Tabs>
                    </CardContent>
                </Card>
                </div>
            </main>
        </div>
    );
}

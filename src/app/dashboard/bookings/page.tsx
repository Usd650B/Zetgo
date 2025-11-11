
'use client';

import { useState } from "react";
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
import { bookings, Booking } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { isPast } from "date-fns";

type BookingStatus = 'Confirmed' | 'Pending' | 'Canceled';

const getFilteredBookings = (bookings: Booking[], status: BookingStatus, filter: 'upcoming' | 'past') => {
    return bookings.filter(booking => {
        const bookingDate = new Date(`${booking.date}T${booking.time}`);
        const isPastBooking = isPast(bookingDate);
        const statusMatch = booking.status === status;
        if (filter === 'upcoming') {
            return statusMatch && !isPastBooking;
        }
        if (filter === 'past') {
            return statusMatch && isPastBooking;
        }
        return false;
    });
};

const CanceledBookings = ({ bookings }: { bookings: Booking[] }) => {
    const canceledBookings = bookings.filter(b => b.status === 'Canceled');
    return <BookingsTable bookings={canceledBookings} />;
}

const UpcomingBookings = ({ bookings }: { bookings: Booking[] }) => {
    const upcomingBookings = bookings.filter(b => (b.status === 'Confirmed' || b.status === 'Pending') && !isPast(new Date(`${b.date}T${b.time}`)));
    return <BookingsTable bookings={upcomingBookings} />;
}

const PastBookings = ({ bookings }: { bookings: Booking[] }) => {
    const pastBookings = bookings.filter(b => (b.status === 'Confirmed' || b.status === 'Pending') && isPast(new Date(`${b.date}T${b.time}`)));
    return <BookingsTable bookings={pastBookings} />;
};


const BookingsTable = ({ bookings }: { bookings: Booking[] }) => {
    if (bookings.length === 0) {
        return <div className="text-center text-muted-foreground py-8">No bookings to display.</div>
    }

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Customer</TableHead>
                    <TableHead>Service</TableHead>
                    <TableHead>Meeting Type</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Time</TableHead>
                    <TableHead>Status</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {bookings.map((booking) => (
                    <TableRow key={booking.id}>
                        <TableCell className="font-medium">{booking.customerName}</TableCell>
                        <TableCell>{booking.service}</TableCell>
                        <TableCell>{booking.meetingType}</TableCell>
                        <TableCell>{booking.date}</TableCell>
                        <TableCell>{booking.time}</TableCell>
                        <TableCell>
                            <Badge variant={booking.status === 'Confirmed' ? 'default' : 'secondary'}
                            className={cn(
                                booking.status === 'Confirmed' && 'bg-accent text-accent-foreground',
                                booking.status === 'Pending' && 'bg-yellow-200 text-yellow-800',
                                booking.status === 'Canceled' && 'bg-destructive/20 text-destructive'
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
    return (
        <div className="flex min-h-screen w-full flex-col">
            <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
                <DashboardHeader title="Bookings" />
                <Card>
                    <CardHeader>
                        <CardTitle>All Bookings</CardTitle>
                        <CardDescription>
                            Here is a list of all your bookings.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Tabs defaultValue="upcoming" className="w-full">
                            <TabsList className="grid w-full grid-cols-3">
                                <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
                                <TabsTrigger value="past">Past</TabsTrigger>
                                <TabsTrigger value="canceled">Canceled</TabsTrigger>
                            </TabsList>
                            <TabsContent value="upcoming">
                                <UpcomingBookings bookings={bookings} />
                            </TabsContent>
                            <TabsContent value="past">
                                <PastBookings bookings={bookings} />
                            </TabsContent>
                             <TabsContent value="canceled">
                                <CanceledBookings bookings={bookings} />
                            </TabsContent>
                        </Tabs>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}

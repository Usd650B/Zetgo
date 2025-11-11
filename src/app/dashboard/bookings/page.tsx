'use client';

import { useMemo } from "react";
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
import { useUser, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, where } from "firebase/firestore";
import { useFirestore } from "@/firebase";
import { Loader } from "lucide-react";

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
    const { user } = useUser();
    const firestore = useFirestore();

    const bookingsQuery = useMemoFirebase(() => 
        user ? query(collection(firestore, "bookings"), where("consultantId", "==", user.uid)) : null,
    [firestore, user]);

    const { data: bookings, isLoading } = useCollection<Booking>(bookingsQuery);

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
            </main>
        </div>
    );
}


'use client';
import { useState, useEffect } from "react";
import { DashboardHeader } from "@/components/dashboard-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Schedule } from "@/lib/data";
import { Copy, Link as LinkIcon, PlusCircle, Eye, Loader } from "lucide-react";
import Link from "next/link";
import { useUser } from "@/firebase";

const mockSchedules: Schedule[] = [
    {
        id: 'service-1',
        userId: 'jane-doe',
        name: '30-Minute Intro Call',
        description: 'A quick introduction call to discuss your needs.',
        price: 0,
        duration: 30,
        url: '',
        availability: { weekly: {}, overrides: [] },
        createdAt: new Date(),
    },
    {
        id: 'service-2',
        userId: 'jane-doe',
        name: '60-Minute Strategy Session',
        description: 'A deep-dive session to map out your growth strategy.',
        price: 25,
        duration: 60,
        url: '',
        availability: { weekly: {}, overrides: [] },
        createdAt: new Date(),
    },
];

export default function SchedulesPage() {
    const { toast } = useToast();
    const { user } = useUser();
    const [schedules, setSchedules] = useState<Schedule[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate fetching data
        if (user) {
            // In a real app, you'd filter by user.uid
            setSchedules(mockSchedules);
        }
        setIsLoading(false);
    }, [user]);

    const copyToClipboard = (schedule: Schedule) => {
        if (!user) return;
        // The user ID here is mocked for demo purposes.
        const url = `${window.location.origin}/book/jane-doe?service=${schedule.id}`;
        navigator.clipboard.writeText(url);
        toast({
            title: "Copied to clipboard!",
            description: "The schedule link is ready to be shared.",
        });
    }

    const getScheduleUrl = (schedule: Schedule) => {
        if (!user) return '';
         // The user ID here is mocked for demo purposes.
        return `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:9002'}/book/jane-doe?service=${schedule.id}`;
    }

    return (
        <div className="flex min-h-screen w-full flex-col">
            <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
                <DashboardHeader title="Schedules">
                    <Button size="sm" className="gap-1" asChild>
                        <Link href="/dashboard/schedules/create">
                            <PlusCircle className="h-3.5 w-3.5" />
                            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                                Create Schedule
                            </span>
                        </Link>
                    </Button>
                </DashboardHeader>
                {isLoading ? (
                    <div className="flex justify-center items-center py-8"><Loader className="animate-spin" /></div>
                ) : !schedules || schedules.length === 0 ? (
                    <div className="text-center text-muted-foreground py-8">
                        You haven't created any schedules yet.
                    </div>
                ) : (
                    <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-2">
                        {schedules.map(schedule => (
                            <Card key={schedule.id}>
                                <CardHeader>
                                    <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
                                        <div className="flex-1">
                                            <CardTitle>{schedule.name}</CardTitle>
                                            <CardDescription>{schedule.description}</CardDescription>
                                        </div>
                                        <div className="text-lg font-semibold">${schedule.price}</div>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                <div className="flex w-full flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:gap-4">
                                    <div className="flex flex-1 items-center gap-2">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                                            <LinkIcon className="h-5 w-5"/>
                                        </div>
                                        <Input value={getScheduleUrl(schedule)} readOnly className="flex-1"/>
                                    </div>
                                    <div className="flex shrink-0 items-center gap-2">
                                        <Button size="sm" variant="outline" onClick={() => copyToClipboard(schedule)} className="w-full sm:w-auto">
                                            <Copy className="mr-2 h-4 w-4"/>
                                            Copy Link
                                        </Button>
                                        <Button size="sm" asChild className="w-full sm:w-auto" variant="secondary">
                                            <Link href={getScheduleUrl(schedule)} target="_blank">
                                                <Eye className="mr-2 h-4 w-4"/>
                                                Preview
                                            </Link>
                                        </Button>
                                    </div>
                                </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}

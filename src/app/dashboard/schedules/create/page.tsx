
'use client';

import { useState } from "react";
import { DashboardHeader } from "@/components/dashboard-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Checkbox } from "@/components/ui/checkbox";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import { useUser, useFirestore, addDocumentNonBlocking } from "@/firebase";
import { collection, serverTimestamp } from "firebase/firestore";
import { Loader } from "lucide-react";

const weekdays = [
    { id: 'sunday', label: 'Sunday' },
    { id: 'monday', label: 'Monday' },
    { id: 'tuesday', label: 'Tuesday' },
    { id: 'wednesday', label: 'Wednesday' },
    { id: 'thursday', label: 'Thursday' },
    { id: 'friday', label: 'Friday' },
    { id: 'saturday', label: 'Saturday' },
]

export default function CreateSchedulePage() {
    const router = useRouter();
    const { toast } = useToast();
    const { user } = useUser();
    const firestore = useFirestore();
    const [isLoading, setIsLoading] = useState(false);
    
    const [serviceName, setServiceName] = useState('');
    const [description, setDescription] = useState('');
    const [duration, setDuration] = useState('');
    const [price, setPrice] = useState('');
    const [days, setDays] = useState<Date[] | undefined>();
    const [availableWeekdays, setAvailableWeekdays] = useState<Record<string, {from: string, to: string}>>({
        monday: { from: '09:00', to: '17:00' },
        tuesday: { from: '09:00', to: '17:00' },
        wednesday: { from: '09:00', to: '17:00' },
        thursday: { from: '09:00', to: '17:00' },
        friday: { from: '09:00', to: '17:00' },
    });

    const handleWeekdayCheckedChange = (checked: boolean | 'indeterminate', dayId: string) => {
        const newAvailableWeekdays = {...availableWeekdays};
        if (checked) {
            newAvailableWeekdays[dayId] = { from: '09:00', to: '17:00' };
        } else {
            delete newAvailableWeekdays[dayId];
        }
        setAvailableWeekdays(newAvailableWeekdays);
    }
    
    const handleTimeChange = (dayId: string, field: 'from' | 'to', value: string) => {
        const newAvailableWeekdays = {...availableWeekdays};
        if(newAvailableWeekdays[dayId]) {
            newAvailableWeekdays[dayId][field] = value;
            setAvailableWeekdays(newAvailableWeekdays);
        }
    }

    const handleSaveSchedule = async () => {
        if (!user) {
            toast({
                variant: 'destructive',
                title: 'Authentication Error',
                description: 'You must be logged in to create a schedule.',
            });
            return;
        }

        setIsLoading(true);
        
        const newSchedule = {
            userId: user.uid,
            name: serviceName,
            description,
            duration: parseInt(duration, 10),
            price: parseFloat(price),
            availability: {
                weekly: availableWeekdays,
                overrides: days?.map(d => format(d, 'yyyy-MM-dd')) || [],
            },
            createdAt: serverTimestamp(),
        };

        try {
            const schedulesCol = collection(firestore, 'schedules');
            await addDocumentNonBlocking(schedulesCol, newSchedule);

            toast({
                title: 'Schedule Saved!',
                description: `The "${serviceName}" schedule has been created.`,
            });
            
            router.push('/dashboard/schedules');
        } catch(e: any) {
            toast({
                variant: 'destructive',
                title: 'Error saving schedule',
                description: e.message,
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen w-full flex-col">
            <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
                <DashboardHeader title="Create a New Schedule" />
                <div className="grid gap-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Schedule Details</CardTitle>
                            <CardDescription>
                                Fill out the form below to create a new service schedule that clients can book.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="grid gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="service-name">Service Name</Label>
                                <Input 
                                    id="service-name" 
                                    placeholder="e.g., 60-Minute Strategy Session" 
                                    value={serviceName}
                                    onChange={(e) => setServiceName(e.target.value)}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="description">Description</Label>
                                <Textarea 
                                    id="description" 
                                    placeholder="Describe the service you are offering."
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="duration">Duration (in minutes)</Label>
                                    <Input 
                                        id="duration" 
                                        type="number" 
                                        placeholder="e.g., 60" 
                                        value={duration}
                                        onChange={(e) => setDuration(e.target.value)}
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="price">Price ($)</Label>
                                    <Input 
                                        id="price" 
                                        type="number" 
                                        placeholder="e.g., 25" 
                                        value={price}
                                        onChange={(e) => setPrice(e.target.value)}
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Set Your Availability</CardTitle>
                            <CardDescription>
                                Define when you are available for this service. Start with your recurring weekly hours, then override specific dates as needed.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="grid gap-6">
                            <div>
                                <h3 className="text-lg font-medium mb-4">Recurring Weekly Hours</h3>
                                <div className="space-y-4">
                                {weekdays.map(day => (
                                    <div key={day.id} className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                                        <div className="flex items-center gap-2 w-full sm:w-40">
                                            <Checkbox 
                                                id={day.id} 
                                                onCheckedChange={(checked) => handleWeekdayCheckedChange(checked, day.id)}
                                                checked={!!availableWeekdays[day.id]}
                                            />
                                            <Label htmlFor={day.id} className="capitalize">{day.label}</Label>
                                        </div>
                                        {availableWeekdays[day.id] ? (
                                            <div className="flex items-center gap-2">
                                                <Input 
                                                    type="time" 
                                                    value={availableWeekdays[day.id].from}
                                                    onChange={(e) => handleTimeChange(day.id, 'from', e.target.value)}
                                                />
                                                <span>-</span>
                                                <Input 
                                                    type="time" 
                                                    value={availableWeekdays[day.id].to}
                                                    onChange={(e) => handleTimeChange(day.id, 'to', e.target.value)}
                                                />
                                            </div>
                                        ) : (
                                            <div className="text-sm text-muted-foreground">Unavailable</div>
                                        )}
                                    </div>
                                ))}
                                </div>
                            </div>
                            <div>
                                <h3 className="text-lg font-medium mb-2">Override specific dates</h3>
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-muted-foreground mb-4">
                                            Select dates on the calendar to add or remove them from your availability.
                                        </p>
                                        <Calendar
                                            mode="multiple"
                                            selected={days}
                                            onSelect={setDays}
                                            className="rounded-md border"
                                            fromDate={new Date()}
                                        />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium mb-2">Selected override dates:</p>
                                        {days && days.length > 0 ? (
                                            <ul className="space-y-1 text-sm text-muted-foreground">
                                                {days.map(day => <li key={day.toISOString()}>{format(day, 'PPP')}</li>)}
                                            </ul>
                                        ) : (
                                            <p className="text-sm text-muted-foreground">No dates selected.</p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <CardFooter className="justify-end gap-2">
                        <Button variant="outline" onClick={() => router.back()}>Cancel</Button>
                        <Button onClick={handleSaveSchedule} disabled={isLoading}>
                            {isLoading && <Loader className="mr-2 h-4 w-4 animate-spin" />}
                            Save Schedule
                        </Button>
                    </CardFooter>
                </div>
            </main>
        </div>
    );
}

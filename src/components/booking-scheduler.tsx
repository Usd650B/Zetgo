'use client';

import { useState } from 'react';
import Image from 'next/image';
import { format, isBefore, startOfToday } from 'date-fns';
import {
  BrainCircuit,
  Calendar as CalendarIcon,
  Clock,
  Info,
  Loader,
  MapPin,
  Phone,
  Video,
} from 'lucide-react';

import type { Consultant, Availability, Service } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Calendar } from '@/components/ui/calendar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
} from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { getAiSuggestions } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

type BookingSchedulerProps = {
  consultant: Consultant;
  availability: Availability;
  service: Service;
};

const meetingOptions = [
  { id: 'google-meet', label: 'Google Meet', icon: Video, detail: 'Web conferencing details provided upon confirmation.' },
  { id: 'zoom', label: 'Zoom', icon: Video, detail: 'Web conferencing details provided upon confirmation.' },
  { id: 'phone', label: 'Phone Call', icon: Phone, detail: 'Consultant will call you at the scheduled time.' },
  { id: 'in-person', label: 'In-person', icon: MapPin, detail: 'Meeting will be at the consultant\'s office.' },
];

export function BookingScheduler({ consultant, availability, service }: BookingSchedulerProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [meetingType, setMeetingType] = useState(meetingOptions[0].id);
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [suggestedDates, setSuggestedDates] = useState<string[]>([]);
  const { toast } = useToast();

  const availableSlots = selectedDate
    ? availability[format(selectedDate, 'yyyy-MM-dd')] || []
    : [];
  const isDayBusy = selectedDate && availableSlots.length > 0 && availableSlots.length <= 4;

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date);
    setSelectedTime(null);
    setSuggestedDates([]);
  };

  const handleGetAiSuggestions = async () => {
    if (!selectedDate) return;
    setIsLoadingAi(true);
    const suggestions = await getAiSuggestions(format(selectedDate, 'yyyy-MM-dd'));
    setSuggestedDates(suggestions);
    setIsLoadingAi(false);
  };

  const handleBookAndPay = () => {
    if (!selectedDate || !selectedTime) {
        toast({
            variant: "destructive",
            title: "Incomplete Selection",
            description: "Please select a date and time to book.",
        });
        return;
    }

    let confirmationDetails = '';
    const selectedMeeting = meetingOptions.find(opt => opt.id === meetingType);

    switch(meetingType) {
        case 'google-meet':
        case 'zoom':
            confirmationDetails = 'Web conferencing details will be sent to your email.';
            break;
        case 'phone':
            confirmationDetails = `The consultant will call you. Their number is ${consultant.phone}.`;
            break;
        case 'in-person':
            confirmationDetails = `The meeting will be at: ${consultant.address}.`;
            break;
    }

    toast({
        title: "Booking Confirmed!",
        description: `Your ${service.duration}-minute meeting with ${consultant.name} on ${format(selectedDate, 'PPP')} at ${selectedTime} is confirmed. ${confirmationDetails}`,
        className: "bg-accent text-accent-foreground",
        duration: 10000,
    });
  }

  return (
    <div className="container mx-auto max-w-4xl py-8">
      <Card className="overflow-hidden">
        <div className="grid md:grid-cols-3">
          <div className="border-b md:border-b-0 md:border-r p-6 flex flex-col items-center text-center">
            {consultant.avatar && (
              <Image
                src={consultant.avatar.imageUrl}
                alt={consultant.avatar.description}
                data-ai-hint={consultant.avatar.imageHint}
                width={96}
                height={96}
                className="rounded-full"
              />
            )}
            <h2 className="mt-4 text-xl font-semibold">{consultant.name}</h2>
            <p className="text-muted-foreground">{consultant.title}</p>
            <Separator className="my-4" />
            <div className="space-y-2 text-left">
                <div className="flex items-start gap-2 font-semibold text-lg">
                    <p>{service.name}</p>
                </div>
                <div className="flex items-start gap-2">
                    <Clock className="h-4 w-4 mt-1 text-muted-foreground shrink-0"/>
                    <p className="text-sm">{service.duration} min</p>
                </div>
                 <div className="flex items-start gap-2">
                    <Info className="h-4 w-4 mt-1 text-muted-foreground shrink-0"/>
                    <p className="text-sm">Web conferencing details provided upon confirmation.</p>
                </div>
            </div>
          </div>
          <div className="md:col-span-2 p-6">
            <h3 className="text-lg font-semibold">Select a Date &amp; Time</h3>
            <div className="mt-4 grid gap-8 md:grid-cols-2">
              <div>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={handleDateSelect}
                  disabled={(date) =>
                    isBefore(date, startOfToday()) || !availability[format(date, 'yyyy-MM-dd')]
                  }
                  className="rounded-md border"
                />
                 {isDayBusy && (
                  <Button onClick={handleGetAiSuggestions} disabled={isLoadingAi} className="mt-4 w-full">
                    {isLoadingAi ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : <BrainCircuit className="mr-2 h-4 w-4" />}
                    Suggest other dates
                  </Button>
                )}
                {suggestedDates.length > 0 && (
                    <div className="mt-4 space-y-2">
                        <p className="text-sm font-medium">Suggested dates:</p>
                        <div className="flex flex-wrap gap-2">
                        {suggestedDates.map(dateStr => (
                             <Button key={dateStr} variant="outline" size="sm" onClick={() => handleDateSelect(new Date(dateStr))}>
                                {format(new Date(dateStr), 'MMM d')}
                             </Button>
                        ))}
                        </div>
                    </div>
                )}
              </div>
              {selectedDate && (
                <div className="max-h-96 overflow-y-auto pr-2 space-y-2">
                  <p className="text-center font-medium">{format(selectedDate, 'cccc, LLLL d')}</p>
                  {availableSlots.length > 0 ? (
                    availableSlots.map((time) => (
                      <Button
                        key={time}
                        variant={selectedTime === time ? 'default' : 'outline'}
                        className="w-full justify-center"
                        onClick={() => setSelectedTime(time)}
                      >
                        {time}
                      </Button>
                    ))
                  ) : (
                    <p className="text-center text-sm text-muted-foreground">
                      No available slots for this day.
                    </p>
                  )}
                </div>
              )}
            </div>

            {selectedTime && (
                <>
                    <Separator className="my-6" />
                    <div>
                        <h3 className="text-lg font-semibold">Choose Meeting Location</h3>
                        <RadioGroup defaultValue={meetingType} onValueChange={setMeetingType} className="mt-4 grid grid-cols-2 gap-4">
                            {meetingOptions.map(option => (
                                <Label key={option.id} htmlFor={option.id} className="flex items-center gap-3 rounded-md border p-4 hover:bg-accent hover:text-accent-foreground [&:has([data-state=checked])]:border-primary">
                                    <RadioGroupItem value={option.id} id={option.id} />
                                    <option.icon className="h-5 w-5"/>
                                    <span>{option.label}</span>
                                 </Label>
                            ))}
                        </RadioGroup>
                    </div>
                    <Button onClick={handleBookAndPay} size="lg" className="mt-6 w-full">
                        Book & Pay ${service.price}
                    </Button>
                </>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
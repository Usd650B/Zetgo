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
  ArrowLeft,
  X,
  UserPlus
} from 'lucide-react';

import type { Consultant, Availability, Schedule } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Calendar } from '@/components/ui/calendar';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { getAiSuggestions, createCheckoutSession } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { useUser } from '@/firebase';

type BookingSchedulerProps = {
  consultant: Consultant;
  availability: Availability;
  service: Schedule;
};

type Step = 'selectSlot' | 'enterDetails';

const meetingOptions = [
  { id: 'google-meet', label: 'Google Meet', icon: Video, detail: 'Web conferencing details provided upon confirmation.' },
  { id: 'zoom', label: 'Zoom', icon: Video, detail: 'Web conferencing details provided upon confirmation.' },
  { id: 'phone', label: 'Phone Call', icon: Phone, detail: 'Consultant will call you at the scheduled time.' },
  { id: 'in-person', label: 'In-person', icon: MapPin, detail: 'Meeting will be at the consultant\'s office.' },
];

export function BookingScheduler({ consultant, availability, service }: BookingSchedulerProps) {
  const { user } = useUser();
  const [step, setStep] = useState<Step>('selectSlot');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [meetingType, setMeetingType] = useState(meetingOptions[0].id);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [suggestedDates, setSuggestedDates] = useState<string[]>([]);
  
  // Details form state
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState(user?.email || '');
  const [notes, setNotes] = useState('');
  const [guestEmails, setGuestEmails] = useState<string[]>([]);
  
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

  const handleAddGuest = () => {
    setGuestEmails([...guestEmails, '']);
  };

  const handleGuestEmailChange = (index: number, email: string) => {
    const newGuestEmails = [...guestEmails];
    newGuestEmails[index] = email;
    setGuestEmails(newGuestEmails);
  };

  const handleRemoveGuest = (index: number) => {
    const newGuestEmails = guestEmails.filter((_, i) => i !== index);
    setGuestEmails(newGuestEmails);
  };

  const handleScheduleEvent = async () => {
    if (!selectedDate || !selectedTime || !customerName || !customerEmail) {
      toast({
        variant: 'destructive',
        title: 'Incomplete Information',
        description: 'Please fill out all required fields.',
      });
      return;
    }
    
    // Save booking details to session storage to retrieve on success page
    const bookingDetails = {
      customerName,
      customerEmail,
      notes,
      guests: guestEmails.filter(e => e), // remove empty strings
      date: format(selectedDate, 'yyyy-MM-dd'),
      time: selectedTime,
      serviceId: service.id,
      serviceName: service.name,
      meetingType,
    };
    sessionStorage.setItem('bookingDetails', JSON.stringify(bookingDetails));

    setIsLoading(true);
    try {
      const checkoutUrl = await createCheckoutSession(service, consultant.id);
      if (checkoutUrl) {
        window.location.href = checkoutUrl;
      } else {
        throw new Error('Could not create Stripe Checkout session.');
      }
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: 'There was a problem with our payment provider. Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const DetailsView = () => (
    <div className='p-6'>
        <div className="flex items-center gap-4 mb-6">
            <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => setStep('selectSlot')}>
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Back</span>
            </Button>
            <h3 className="text-lg font-semibold">Enter Details</h3>
        </div>
        <div className="space-y-4">
            <div className="grid gap-2">
                <Label htmlFor="name">Name *</Label>
                <Input id="name" required value={customerName} onChange={(e) => setCustomerName(e.target.value)} />
            </div>
            <div className="grid gap-2">
                <Label htmlFor="email">Email *</Label>
                <Input id="email" type="email" required value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} />
            </div>
            
            {guestEmails.map((email, index) => (
                <div key={index} className="grid gap-2">
                    <Label htmlFor={`guest-email-${index}`}>Guest Email {index + 1}</Label>
                    <div className="flex items-center gap-2">
                        <Input
                            id={`guest-email-${index}`}
                            type="email"
                            value={email}
                            onChange={(e) => handleGuestEmailChange(index, e.target.value)}
                            placeholder="m@example.com"
                        />
                        <Button variant="ghost" size="icon" onClick={() => handleRemoveGuest(index)} aria-label="Remove guest">
                            <X className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            ))}

            <Button variant="outline" size="sm" onClick={handleAddGuest}>
                <UserPlus className="mr-2 h-4 w-4" />
                Add Guests {guestEmails.length > 0 && `(${guestEmails.length})`}
            </Button>

            <div className="grid gap-2">
                <Label htmlFor="notes">Please share anything that will help prepare for our meeting.</Label>
                <Textarea id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
            </div>
             <div>
                <h3 className="text-lg font-semibold">Choose Meeting Location</h3>
                <RadioGroup defaultValue={meetingType} onValueChange={setMeetingType} className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {meetingOptions.map(option => (
                        <Label key={option.id} htmlFor={option.id} className="flex items-center gap-3 rounded-md border p-4 hover:bg-accent hover:text-accent-foreground [&:has([data-state=checked])]:border-primary">
                            <RadioGroupItem value={option.id} id={option.id} />
                            <option.icon className="h-5 w-5"/>
                            <span>{option.label}</span>
                         </Label>
                    ))}
                </RadioGroup>
            </div>
            <p className="text-xs text-muted-foreground">
                By proceeding, you confirm that you have read and agree to our Terms of Use and Privacy Notice.
            </p>
            <Button onClick={handleScheduleEvent} size="lg" className="w-full" disabled={isLoading}>
                {isLoading && <Loader className="mr-2 h-4 w-4 animate-spin" />}
                Schedule Event & Pay ${service.price}
            </Button>
        </div>
    </div>
  );

  const SelectSlotView = () => (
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
              <Button onClick={() => setStep('enterDetails')} size="lg" className="mt-6 w-full">
                  Next
              </Button>
          </>
      )}
    </div>
  );


  return (
    <div className="container mx-auto max-w-4xl py-8">
      <Card className="overflow-hidden shadow-lg">
        <div className="grid md:grid-cols-3">
          <div className="border-b md:border-b-0 md:border-r p-6 flex flex-col bg-muted/30">
            {consultant.avatar && (
              <Image
                src={consultant.avatar.imageUrl}
                alt={consultant.avatar.description}
                data-ai-hint={consultant.avatar.imageHint}
                width={64}
                height={64}
                className="rounded-full mb-4 self-center"
              />
            )}
            <p className="font-semibold text-center text-muted-foreground">{consultant.name}</p>
            <h2 className="text-2xl font-bold text-center mt-2">{service.name}</h2>
            
            <Separator className="my-4" />

            <div className="space-y-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 shrink-0"/>
                    <span>{service.duration} min</span>
                </div>
                {step === 'enterDetails' && selectedDate && selectedTime && (
                    <div className="flex items-center gap-2 font-semibold text-foreground">
                        <CalendarIcon className="h-4 w-4 shrink-0 text-muted-foreground"/>
                        <span>{selectedTime}, {format(selectedDate, 'PPPP')}</span>
                    </div>
                )}
                <div className="flex items-start gap-2">
                    <Info className="h-4 w-4 shrink-0 mt-0.5"/>
                    <span>Web conferencing details provided upon confirmation.</span>
                </div>
            </div>
          </div>

          {step === 'selectSlot' ? <SelectSlotView /> : <DetailsView />}

        </div>
      </Card>
    </div>
  );
}

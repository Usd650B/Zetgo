'use client';
import { notFound, useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { DashboardHeader } from "@/components/dashboard-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { services } from "@/lib/data";
import { Separator } from "@/components/ui/separator";

const boostTiers = [
    { id: 'tier-1', clicks: 100, price: 2 },
    { id: 'tier-2', clicks: 500, price: 5 },
    { id: 'tier-3', clicks: 1000, price: 10 },
];

type BoostFormData = {
    tier: string;
    location: string;
    customerProfile: string;
}

export default function BoostSchedulePage({ params }: { params: { serviceId: string } }) {
    const router = useRouter();
    const { toast } = useToast();
    const { control, handleSubmit, watch } = useForm<BoostFormData>({
        defaultValues: {
            tier: 'tier-2',
            location: '',
            customerProfile: ''
        }
    });

    const service = services.find(s => s.id === params.serviceId);

    if (!service) {
        notFound();
    }

    const selectedTierId = watch('tier');
    const selectedTier = boostTiers.find(t => t.id === selectedTierId);

    const onSubmit = (data: BoostFormData) => {
        toast({
            title: "Promotion Started!",
            description: `Your campaign for ${service.name} is now active. You'll be charged $${selectedTier?.price}.`,
            className: "bg-accent text-accent-foreground",
        });
        router.push('/dashboard/schedules');
    };

    return (
        <div className="flex min-h-screen w-full flex-col">
            <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
                <DashboardHeader title={`Boost: ${service.name}`} />
                <form onSubmit={handleSubmit(onSubmit)} className="grid gap-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Choose Your Boost</CardTitle>
                            <CardDescription>Select a tier to promote your schedule. More clicks mean more potential clients.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Controller
                                name="tier"
                                control={control}
                                render={({ field }) => (
                                    <RadioGroup
                                        value={field.value}
                                        onValueChange={field.onChange}
                                        className="grid gap-4 md:grid-cols-3"
                                    >
                                        {boostTiers.map(tier => (
                                            <Label key={tier.id} htmlFor={tier.id} className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground [&:has([data-state=checked])]:border-primary">
                                                <RadioGroupItem value={tier.id} id={tier.id} className="sr-only" />
                                                <span className="text-2xl font-bold">{tier.clicks} clicks</span>
                                                <span className="font-semibold">${tier.price}</span>
                                            </Label>
                                        ))}
                                    </RadioGroup>
                                )}
                            />
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Target Your Audience</CardTitle>
                            <CardDescription>Define who you want to reach with your promotion.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="location">Geographical Area</Label>
                                <Controller
                                    name="location"
                                    control={control}
                                    render={({ field }) => (
                                        <Input id="location" placeholder="e.g., San Francisco Bay Area, Global" {...field} />
                                    )}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="customer-profile">Ideal Customer Profile</Label>
                                 <Controller
                                    name="customerProfile"
                                    control={control}
                                    render={({ field }) => (
                                        <Textarea id="customer-profile" placeholder="e.g., Early-stage startup founders, small business owners, marketing professionals..." {...field}/>
                                    )}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Order Summary</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex justify-between">
                                <span>{service.name} - Boost</span>
                                <span>{selectedTier?.clicks} clicks</span>
                            </div>
                            <Separator />
                            <div className="flex justify-between font-bold text-lg">
                                <span>Total</span>
                                <span>${selectedTier?.price}</span>
                            </div>
                            <Button size="lg" className="w-full" type="submit">
                                Start Promotion & Pay ${selectedTier?.price}
                            </Button>
                        </CardContent>
                    </Card>
                </form>
            </main>
        </div>
    );
}

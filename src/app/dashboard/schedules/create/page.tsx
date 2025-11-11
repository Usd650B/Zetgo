'use client';

import { DashboardHeader } from "@/components/dashboard-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CreateSchedulePage() {
    const router = useRouter();

    return (
        <div className="flex min-h-screen w-full flex-col">
            <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
                <DashboardHeader title="Create a New Schedule" />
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
                            <Input id="service-name" placeholder="e.g., 60-Minute Strategy Session" />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="description">Description</Label>
                            <Textarea id="description" placeholder="Describe the service you are offering."/>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="duration">Duration (in minutes)</Label>
                                <Input id="duration" type="number" placeholder="e.g., 60" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="price">Price ($)</Label>
                                <Input id="price" type="number" placeholder="e.g., 25" />
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="justify-end gap-2">
                        <Button variant="outline" onClick={() => router.back()}>Cancel</Button>
                        <Button>Save Schedule</Button>
                    </CardFooter>
                </Card>
            </main>
        </div>
    );
}

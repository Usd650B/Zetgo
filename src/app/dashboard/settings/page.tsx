'use client';

import { DashboardHeader } from "@/components/dashboard-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { LogOut } from "lucide-react";

const userAvatar = PlaceHolderImages.find((p) => p.id === 'avatar-jane-doe');

export default function SettingsPage() {
    return (
        <div className="flex min-h-screen w-full flex-col">
            <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
                <DashboardHeader title="Settings" />
                <div className="grid gap-8">
                    <Tabs defaultValue="profile" className="w-full">
                        <TabsList className="grid w-full max-w-md grid-cols-3">
                            <TabsTrigger value="profile">Profile</TabsTrigger>
                            <TabsTrigger value="calendar">Calendar</TabsTrigger>
                            <TabsTrigger value="payments">Payments</TabsTrigger>
                        </TabsList>
                        <TabsContent value="profile">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Profile</CardTitle>
                                    <CardDescription>
                                        This is how others will see you on the site.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="space-y-2">
                                        <Label>Avatar</Label>
                                        <div className="flex items-center gap-4">
                                            {userAvatar && (
                                                <Image
                                                    src={userAvatar.imageUrl}
                                                    alt={userAvatar.description}
                                                    data-ai-hint={userAvatar.imageHint}
                                                    width={64}
                                                    height={64}
                                                    className="rounded-full"
                                                />
                                            )}
                                            <Button variant="outline">Change Avatar</Button>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="name">Name</Label>
                                        <Input id="name" defaultValue="Jane Doe" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email</Label>
                                        <Input id="email" type="email" defaultValue="jane.doe@example.com" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="title">Professional Title</Label>
                                        <Input id="title" defaultValue="Growth Consultant" />
                                    </div>
                                </CardContent>
                                <CardFooter>
                                    <Button>Save Changes</Button>
                                </CardFooter>
                            </Card>
                        </TabsContent>
                        <TabsContent value="calendar">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Calendar Sync</CardTitle>
                                    <CardDescription>
                                        Connect your calendar to automatically manage your availability.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="flex items-center gap-4">
                                <Image src="/google-calendar.svg" alt="Google Calendar" width={40} height={40} />
                                <div>
                                        <p className="font-medium">Google Calendar</p>
                                        <p className="text-sm text-muted-foreground">Connected as jane.doe@example.com</p>
                                </div>
                                <Button variant="outline" className="ml-auto">Disconnect</Button>
                                </CardContent>
                            </Card>
                        </TabsContent>
                        <TabsContent value="payments">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Payments</CardTitle>
                                    <CardDescription>
                                        Connect a payment provider to accept payments for your services.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <Button>Connect with Stripe</Button>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>

                    <Card>
                        <CardHeader>
                            <CardTitle>Log out</CardTitle>
                            <CardDescription>
                                Log out of your account. You will be redirected to the home page.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                        <Button
                            variant="outline"
                            onClick={() => (window.location.href = '/')}
                        >
                            <LogOut className="mr-2 h-4 w-4" />
                            Log Out
                        </Button>
                        </CardContent>
                    </Card>
                </div>
            </main>
        </div>
    );
}

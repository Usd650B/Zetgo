'use client';
import { DashboardHeader } from "@/components/dashboard-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { services } from "@/lib/data";
import { Copy, Link as LinkIcon, PlusCircle, Eye, Rocket } from "lucide-react";
import Link from "next/link";

export default function SchedulesPage() {
    const { toast } = useToast();

    const copyToClipboard = (url: string) => {
        const fullUrl = `${window.location.origin}${url}`;
        navigator.clipboard.writeText(fullUrl);
        toast({
            title: "Copied to clipboard!",
            description: "The schedule link is ready to be shared.",
        });
    }

    return (
        <div className="flex min-h-screen w-full flex-col">
            <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
                <DashboardHeader title="Schedules">
                    <Button size="sm" className="gap-1">
                        <PlusCircle className="h-3.5 w-3.5" />
                        <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                            Create Schedule
                        </span>
                    </Button>
                </DashboardHeader>

                <div className="grid gap-4 md:gap-8">
                    {services.slice(0, 2).map(service => ( // only show jane doe's services for now
                         <Card key={service.id}>
                         <CardHeader>
                             <div className="flex items-center justify-between">
                                <CardTitle>{service.name}</CardTitle>
                                <div className="text-lg font-semibold">${service.price}</div>
                             </div>
                             <CardDescription>Share this link with your clients to book this service.</CardDescription>
                         </CardHeader>
                         <CardContent>
                            <div className="flex flex-col space-y-4">
                                <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-2">
                                    <div className="flex w-full sm:w-auto items-center space-x-2">
                                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                                            <LinkIcon className="h-5 w-5"/>
                                        </div>
                                        <Input value={`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:9002'}${service.url}`} readOnly className="flex-1"/>
                                    </div>
                                    <div className="flex w-full sm:w-auto gap-2">
                                        <Button size="sm" variant="outline" onClick={() => copyToClipboard(service.url)} className="flex-1 sm:flex-grow-0">
                                            <Copy className="h-4 w-4 mr-2"/>
                                            Copy Link
                                        </Button>
                                        <Button size="sm" asChild className="flex-1 sm:flex-grow-0" variant="secondary">
                                            <Link href={service.url} target="_blank">
                                                <Eye className="h-4 w-4 mr-2"/>
                                                Preview
                                            </Link>
                                        </Button>
                                    </div>
                                </div>
                                <div className="border-t pt-4">
                                    <Button asChild>
                                        <Link href={`/dashboard/schedules/boost/${service.id}`}>
                                            <Rocket className="mr-2 h-4 w-4" />
                                            Boost Schedule
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                         </CardContent>
                     </Card>
                    ))}
                </div>
            </main>
        </div>
    );
}

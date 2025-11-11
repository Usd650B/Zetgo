'use client';

import { Service, consultants } from "@/lib/data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";

type BoostedSchedulesProps = {
    services: Service[];
};

export function BoostedSchedules({ services }: BoostedSchedulesProps) {

    const getConsultantByServiceUrl = (url: string) => {
        const consultantId = url.split('/')[2];
        return consultants[consultantId];
    }

    return (
        <aside className="space-y-6">
            <h2 className="text-xl font-bold">Discover More Schedules</h2>
            <div className="space-y-4">
                {services.map(service => {
                    const consultant = getConsultantByServiceUrl(service.url);
                    if (!consultant) return null;
                    return (
                        <Card key={service.id}>
                            <CardHeader className="flex flex-row items-start gap-4 space-y-0">
                                {consultant.avatar && (
                                     <Image
                                        src={consultant.avatar.imageUrl}
                                        alt={consultant.avatar.description}
                                        data-ai-hint={consultant.avatar.imageHint}
                                        width={48}
                                        height={48}
                                        className="rounded-full"
                                    />
                                )}
                                <div>
                                    <CardTitle className="text-base">{service.name}</CardTitle>
                                    <CardDescription>{consultant.name}</CardDescription>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground mb-4">{service.description}</p>
                                <div className="flex justify-between items-center">
                                    <div className="font-bold text-lg">${service.price}</div>
                                    <Button variant="outline" asChild>
                                        <Link href={service.url}>
                                            Book Now <ArrowRight className="ml-2 h-4 w-4" />
                                        </Link>
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    )
                })}
            </div>
        </aside>
    );
}

'use client'

import Image from "next/image"
import { DashboardHeader } from "@/components/dashboard-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { StripeIcon } from "@/components/icons"

const integrations = [
    {
        name: "Google Calendar",
        description: "Sync your calendar to manage availability.",
        icon: "/google-calendar.svg",
        connected: true,
    },
    {
        name: "Google Meet",
        description: "Create and manage Google Meet links.",
        icon: "/google-meet.svg",
        connected: false,
    },
    {
        name: "Zoom",
        description: "Create and manage Zoom meeting links.",
        icon: "/zoom.svg",
        connected: false,
    },
    {
        name: "Stripe",
        description: "Accept payments for your services.",
        icon: StripeIcon,
        connected: true,
    }
]


export default function IntegrationsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
            <DashboardHeader title="Integrations & Apps" />
            <div className="grid gap-4 md:grid-cols-2">
                {integrations.map((integration) => (
                     <Card key={integration.name}>
                        <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
                            {typeof integration.icon === 'string' ? (
                                <Image src={integration.icon} alt={`${integration.name} logo`} width={40} height={40} />
                            ) : (
                                <integration.icon className="h-10 w-10" />
                            )}
                            <div className="flex-1">
                                <CardTitle>{integration.name}</CardTitle>
                                <CardDescription>{integration.description}</CardDescription>
                            </div>
                        </CardHeader>
                        <CardContent className="flex justify-end">
                            <Button variant={integration.connected ? 'outline' : 'default'}>
                                {integration.connected ? 'Disconnect' : 'Connect'}
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </main>
    </div>
  )
}

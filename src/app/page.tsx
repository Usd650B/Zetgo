import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BrainCircuit,
  CalendarDays,
  Link2,
  Wallet,
} from "lucide-react";
import { Logo } from "@/components/icons";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const featureImages = {
  calendar: PlaceHolderImages.find((img) => img.id === "feature-calendar"),
  ai: PlaceHolderImages.find((img) => img.id === "feature-ai"),
  payment: PlaceHolderImages.find((img) => img.id === "feature-payment"),
};

const LandingHeader = () => (
  <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
    <div className="container flex h-14 items-center">
      <div className="mr-4 flex">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Logo className="h-6 w-6" />
          <span className="font-bold">Zetgo</span>
        </Link>
      </div>
      <div className="flex flex-1 items-center justify-end space-x-2">
        <Button variant="ghost" asChild>
          <Link href="/login">Log In</Link>
        </Button>
        <Button asChild>
          <Link href="/signup">Sign Up</Link>
        </Button>
      </div>
    </div>
  </header>
);

const LandingFooter = () => (
    <footer className="border-t">
        <div className="container flex flex-col items-center justify-center gap-4 py-10 md:h-24 md:flex-row md:py-0">
            <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
                <Logo className="h-6 w-6" />
                <p className="text-center text-sm leading-loose md:text-left">
                    Built by you. The source code is available on GitHub.
                </p>
            </div>
        </div>
    </footer>
);


export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <LandingHeader />
      <main className="flex-1">
        <section className="space-y-6 py-12 sm:py-20 lg:py-24">
          <div className="container flex max-w-5xl flex-col items-center gap-4 text-center">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
              Effortless Scheduling for Professionals
            </h1>
            <p className="max-w-2xl text-lg text-muted-foreground sm:text-xl">
              Sync your calendar, create booking links, and get paid. Zetgo simplifies your scheduling so you can focus on what you do best.
            </p>
            <div className="flex gap-4">
              <Button asChild size="lg">
                <Link href="/signup">Get Started for Free</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/dashboard">View Demo</Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="features" className="container space-y-12 bg-slate-50/50 dark:bg-slate-900/50 py-12 lg:py-24 rounded-lg">
          <div className="mx-auto flex max-w-5xl flex-col items-center space-y-4 text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Features</h2>
            <p className="max-w-2xl text-muted-foreground md:text-xl">
              Everything you need to manage your client meetings and get paid.
            </p>
          </div>
          <div className="mx-auto grid justify-center gap-8 sm:grid-cols-2 md:grid-cols-3 lg:max-w-5xl">
            <Card>
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <CalendarDays className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Calendar Sync</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Connect your Google Calendar to automatically block off busy times and avoid double bookings.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Link2 className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Shareable Links</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Create custom booking links for different services and share them anywhere - on your website, social media, or in emails.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <BrainCircuit className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>AI-Powered Suggestions</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  If a customer's chosen day is busy, our AI will intelligently suggest the best alternative dates.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Wallet className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Integrated Payments</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Securely accept payments for your services at the time of booking. No more chasing invoices.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-primary"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m22 17-2-2-2 2"/><path d="m18 15-2 2 2 2"/></svg>
                </div>
                <CardTitle>Multiple Locations</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Let clients choose how to meet: Google Meet, Zoom, a phone call, or in-person.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-primary"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>
                </div>
                <CardTitle>Dashboard & Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Track your bookings, revenue, and client activity with a powerful and intuitive dashboard.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="container flex flex-col items-center gap-4 py-12 text-center md:py-24">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Ready to take control of your schedule?
            </h2>
            <p className="max-w-xl text-muted-foreground md:text-xl">
                Join hundreds of professionals who trust Zetgo to streamline their business.
            </p>
            <Button size="lg" asChild>
                <Link href="/signup">Sign Up Now</Link>
            </Button>
        </section>

      </main>
      <LandingFooter />
    </div>
  );
}

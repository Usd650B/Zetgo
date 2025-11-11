'use client';

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BrainCircuit,
  CalendarDays,
  ChevronDown,
  Link2,
  Wallet,
  Users,
  BarChart,
  Loader,
} from "lucide-react";
import { Logo } from "@/components/icons";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useAuth, useUser, useFirestore } from "@/firebase";
import { useRouter } from "next/navigation";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const featureImages = {
  calendar: PlaceHolderImages.find((img) => img.id === "feature-calendar"),
  ai: PlaceHolderImages.find((img) => img.id === "feature-ai"),
  payment: PlaceHolderImages.find((img) => img.id === "feature-payment"),
  hero: PlaceHolderImages.find((img) => img.id === "hero-calendar-view"),
};

const navLinks = [
    { href: "#features", label: "Features" },
    { href: "#pricing", label: "Pricing" },
];

const LandingHeader = () => {
    const { user, isUserLoading } = useUser();
    
    return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Logo />
          </Link>
        </div>
        <nav className="hidden flex-1 items-center justify-center space-x-6 text-sm font-medium md:flex">
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 outline-none">
                Features <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem asChild><Link href="#features">All Features</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link href="#features">Calendar Sync</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link href="#features">Payments</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link href="#features">AI Suggestions</Link></DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Link href="#pricing">Pricing</Link>
          </nav>
        <div className="flex items-center justify-end space-x-2 md:flex-1">
          {isUserLoading ? null : user ? (
            <Button asChild>
                <Link href="/dashboard">Dashboard</Link>
            </Button>
          ) : (
            <>
                <Button variant="ghost" asChild>
                    <Link href="/login">Log In</Link>
                </Button>
                <Button asChild>
                    <Link href="/signup">Sign Up</Link>
                </Button>
            </>
          )}
        </div>
      </div>
    </header>
  )};

const LandingFooter = () => (
    <footer className="border-t">
        <div className="container flex flex-col items-center justify-center gap-4 py-10 md:h-24 md:flex-row md:py-0">
            <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
                <Logo />
                <p className="text-center text-sm leading-loose md:text-left">
                    Built by you. The source code is available on GitHub.
                </p>
            </div>
        </div>
    </footer>
);


export default function Home() {
  const router = useRouter();
  const auth = useAuth();
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isDemoLoading, setIsDemoLoading] = useState(false);

  const handleDemoLogin = async () => {
    setIsDemoLoading(true);
    const demoEmail = 'demo@example.com';
    const demoPassword = 'password123';

    try {
      // First, try to sign in
      await signInWithEmailAndPassword(auth, demoEmail, demoPassword);
      router.push('/dashboard');
    } catch (signInError: any) {
      // If sign-in fails because the user doesn't exist, create the account
      if (signInError.code === 'auth/user-not-found' || signInError.code === 'auth/invalid-credential') {
        try {
          const userCredential = await createUserWithEmailAndPassword(auth, demoEmail, demoPassword);
          const user = userCredential.user;

          // Save user data to Firestore
          await setDoc(doc(firestore, "users", user.uid), {
            id: user.uid,
            firstName: 'Demo',
            lastName: 'User',
            email: user.email,
            userType: 'consultant',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          
          router.push('/dashboard');

        } catch (signUpError: any) {
          toast({
            variant: "destructive",
            title: "Demo Account Error",
            description: signUpError.message || "Could not create demo account.",
          });
        }
      } else {
        // Handle other sign-in errors
        toast({
          variant: "destructive",
          title: "Demo Login Failed",
          description: signInError.message || "An unexpected error occurred.",
        });
      }
    } finally {
      setIsDemoLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <LandingHeader />
      <main className="flex-1">
        <section className="py-20 sm:py-28 lg:py-32">
          <div className="container">
            <div className="space-y-6 text-center">
                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
                    Effortless Scheduling for Professionals
                </h1>
                <p className="max-w-2xl mx-auto text-lg text-muted-foreground sm:text-xl">
                    Sync your calendar, create booking links, and get paid. Zetgo simplifies your scheduling so you can focus on what you do best.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Button asChild size="lg">
                        <Link href="/signup">Get Started for Free</Link>
                    </Button>
                    <Button onClick={handleDemoLogin} size="lg" variant="outline" disabled={isDemoLoading}>
                       {isDemoLoading ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : null}
                        View Demo
                    </Button>
                </div>
            </div>
          </div>
        </section>

        <section id="features" className="container space-y-16 py-12 lg:py-24">
          <div className="mx-auto flex max-w-5xl flex-col items-center space-y-4 text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Features</h2>
            <p className="max-w-2xl text-muted-foreground md:text-xl">
              Everything you need to manage your client meetings and get paid.
            </p>
          </div>
          <div className="mx-auto grid justify-center gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <Card className="shadow-md">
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
            <Card className="shadow-md">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Link2 className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Shareable Links</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Create custom booking links for different services and share them anywhere.
                </p>
              </CardContent>
            </Card>
            <Card className="shadow-md">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Wallet className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Integrated Payments</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Securely accept payments for your services at the time of booking with Stripe.
                </p>
              </CardContent>
            </Card>
            <Card className="shadow-md">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Multiple Locations</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Let clients choose how to meet: Google Meet, Zoom, a phone call, or in-person.
                </p>
              </CardContent>
            </Card>
            <Card className="shadow-md">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <BarChart className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Dashboard & Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Track your bookings, revenue, and client activity with a powerful dashboard.
                </p>
              </CardContent>
            </Card>
            <Card className="shadow-md">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <BrainCircuit className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>AI-Powered Suggestions</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  If a customer's chosen day is busy, our AI will intelligently suggest alternative dates.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="pricing" className="container space-y-12 py-12 lg:py-24">
            <div className="mx-auto flex max-w-5xl flex-col items-center space-y-4 text-center">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Simple, transparent pricing</h2>
                <p className="max-w-2xl text-muted-foreground md:text-xl">
                    Focus on your meetings, not on subscriptions. Get all features, pay only for what you use.
                </p>
            </div>
            <div className="flex justify-center">
                <Card className="w-full max-w-md shadow-lg">
                    <CardHeader className="text-center">
                        <CardTitle className="text-2xl">Pay-per-meeting</CardTitle>
                    </CardHeader>
                    <CardContent className="text-center">
                        <div className="mb-4">
                            <span className="text-5xl font-bold">$3.99</span>
                            <span className="text-muted-foreground">/ meeting booked</span>
                        </div>
                        <p className="text-muted-foreground mb-6">
                            All features are included. You are only charged when a client books a paid meeting through your link.
                        </p>
                        <Button size="lg" className="w-full" asChild>
                            <Link href="/signup">Get Started</Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </section>

        <section className="container flex flex-col items-center gap-4 py-12 text-center md:py-24">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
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

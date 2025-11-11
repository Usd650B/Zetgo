'use server';

import { suggestAlternativeDates } from '@/ai/flows/suggest-alternative-dates';
import { availability, type Schedule } from '@/lib/data';
import type { SuggestAlternativeDatesInput } from '@/ai/flows/suggest-alternative-dates';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string);


export async function getAiSuggestions(
  preferredDate: string
): Promise<string[]> {
  const availabilityForAI = Object.entries(availability).map(([date, slots]) => ({
    date,
    slots: slots.length,
  }));

  const input: SuggestAlternativeDatesInput = {
    preferredDate,
    availability: availabilityForAI,
  };

  try {
    const result = await suggestAlternativeDates(input);
    return result.suggestedDates;
  } catch (error) {
    console.error('AI suggestion failed:', error);
    return [];
  }
}

export async function createCheckoutSession(schedule: Schedule, consultantId: string) {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

    if (!baseUrl) {
        throw new Error('NEXT_PUBLIC_BASE_URL is not set in the environment variables.');
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: schedule.name,
              description: schedule.description,
            },
            unit_amount: schedule.price * 100, // Amount in cents
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${baseUrl}/book/success?scheduleId=${schedule.id}&consultantId=${consultantId}`,
      cancel_url: `${baseUrl}/book/${consultantId}?service=${schedule.id}`,
    });
  
    return session.url;
}

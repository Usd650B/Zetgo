'use server';

import { suggestAlternativeDates } from '@/ai/flows/suggest-alternative-dates';
import { availability } from '@/lib/data';
import type { SuggestAlternativeDatesInput } from '@/ai/flows/suggest-alternative-dates';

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

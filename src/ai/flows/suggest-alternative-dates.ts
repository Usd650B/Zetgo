'use server';

/**
 * @fileOverview AI-powered function to suggest alternative dates for meetings when the preferred date is fully booked.
 *
 * - suggestAlternativeDates - A function that suggests alternative dates based on the preferred date and availability.
 * - SuggestAlternativeDatesInput - The input type for the suggestAlternativeDates function.
 * - SuggestAlternativeDatesOutput - The return type for the suggestAlternativeDates function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestAlternativeDatesInputSchema = z.object({
  preferredDate: z.string().describe('The preferred date for the meeting in ISO format (YYYY-MM-DD).'),
  availability: z.array(z.object({
    date: z.string().describe('Available date in ISO format (YYYY-MM-DD).'),
    slots: z.number().describe('Number of available time slots on that date.'),
  })).describe('An array of available dates and the number of available time slots.'),
});
export type SuggestAlternativeDatesInput = z.infer<typeof SuggestAlternativeDatesInputSchema>;

const SuggestAlternativeDatesOutputSchema = z.object({
  suggestedDates: z.array(z.string()).describe('An array of suggested alternative dates in ISO format (YYYY-MM-DD).'),
});
export type SuggestAlternativeDatesOutput = z.infer<typeof SuggestAlternativeDatesOutputSchema>;

export async function suggestAlternativeDates(input: SuggestAlternativeDatesInput): Promise<SuggestAlternativeDatesOutput> {
  return suggestAlternativeDatesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestAlternativeDatesPrompt',
  input: {schema: SuggestAlternativeDatesInputSchema},
  output: {schema: SuggestAlternativeDatesOutputSchema},
  prompt: `You are a helpful AI assistant that suggests alternative dates for meetings.

The customer wants to book a meeting on {{preferredDate}}, but this date is fully booked.

Given the following availability, suggest up to 3 alternative dates:

{{#each availability}}
- {{date}} ({{slots}} slots available)
{{/each}}

Return the suggested dates in an array.
Only return available dates from the list of available dates provided.
Do not suggest any unavailable dates.
Suggest dates closest to the preferred date, if available.
`,
});

const suggestAlternativeDatesFlow = ai.defineFlow(
  {
    name: 'suggestAlternativeDatesFlow',
    inputSchema: SuggestAlternativeDatesInputSchema,
    outputSchema: SuggestAlternativeDatesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

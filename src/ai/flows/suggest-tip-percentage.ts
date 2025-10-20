'use server';

/**
 * @fileOverview An AI agent that suggests a tip percentage based on the bill amount and service quality.
 *
 * - suggestTipPercentage - A function that suggests a tip percentage.
 * - SuggestTipPercentageInput - The input type for the suggestTipPercentage function.
 * - SuggestTipPercentageOutput - The return type for the suggestTipPercentage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestTipPercentageInputSchema = z.object({
  billAmount: z.number().describe('The total amount of the bill.'),
  serviceQuality: z
    .string()
    .describe(
      'A description of the service quality. The more detailed, the better.'
    ),
});
export type SuggestTipPercentageInput = z.infer<
  typeof SuggestTipPercentageInputSchema
>;

const SuggestTipPercentageOutputSchema = z.object({
  suggestedTipPercentage: z
    .number()
    .describe('The suggested tip percentage to leave, as a number.'),
  reason: z.string().describe('The reasoning behind the suggested tip.'),
});
export type SuggestTipPercentageOutput = z.infer<
  typeof SuggestTipPercentageOutputSchema
>;

export async function suggestTipPercentage(
  input: SuggestTipPercentageInput
): Promise<SuggestTipPercentageOutput> {
  return suggestTipPercentageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestTipPercentagePrompt',
  input: {schema: SuggestTipPercentageInputSchema},
  output: {schema: SuggestTipPercentageOutputSchema},
  prompt: `You are a helpful AI that suggests a tip percentage to leave at a restaurant or other service.

  Given the bill amount and a description of the service quality, suggest a tip percentage to leave.

  Bill Amount: {{billAmount}}
  Service Quality: {{serviceQuality}}

  Consider the service quality when suggesting the tip percentage. If the service was excellent, suggest a higher tip percentage. If the service was poor, suggest a lower tip percentage.  The tip should not be less than 10%.

  Respond with a suggested tip percentage and a brief explanation of why you are suggesting that amount.

  Make sure to output a valid JSON conforming to the schema.`,
});

const suggestTipPercentageFlow = ai.defineFlow(
  {
    name: 'suggestTipPercentageFlow',
    inputSchema: SuggestTipPercentageInputSchema,
    outputSchema: SuggestTipPercentageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

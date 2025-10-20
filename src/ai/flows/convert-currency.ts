'use server';

/**
 * @fileOverview An AI agent that converts currency.
 *
 * - convertCurrency - A function that converts an amount from one currency to another.
 * - ConvertCurrencyInput - The input type for the convertCurrency function.
 * - ConvertCurrencyOutput - The return type for the convertCurrency function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ConvertCurrencyInputSchema = z.object({
  amount: z.number().describe('The amount to convert.'),
  fromCurrency: z
    .string()
    .describe('The source currency code (e.g., USD, EUR).'),
  toCurrency: z
    .string()
    .describe('The target currency code (e.g., USD, EUR).'),
});
export type ConvertCurrencyInput = z.infer<typeof ConvertCurrencyInputSchema>;

const ConvertCurrencyOutputSchema = z.object({
  convertedAmount: z.number().describe('The converted amount.'),
});
export type ConvertCurrencyOutput = z.infer<typeof ConvertCurrencyOutputSchema>;

export async function convertCurrency(
  input: ConvertCurrencyInput
): Promise<ConvertCurrencyOutput> {
  return convertCurrencyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'convertCurrencyPrompt',
  input: {schema: ConvertCurrencyInputSchema},
  output: {schema: ConvertCurrencyOutputSchema},
  prompt: `You are an expert currency converter. Convert the given amount from the source currency to the target currency based on the latest exchange rates.

  Amount: {{amount}}
  From: {{fromCurrency}}
  To: {{toCurrency}}

  Only respond with the converted amount.
  
  Make sure to output a valid JSON conforming to the schema.`,
});

const convertCurrencyFlow = ai.defineFlow(
  {
    name: 'convertCurrencyFlow',
    inputSchema: ConvertCurrencyInputSchema,
    outputSchema: ConvertCurrencyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

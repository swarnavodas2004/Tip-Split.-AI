'use server';

/**
 * @fileOverview An AI agent that suggests a background based on a mood.
 *
 * - suggestBackground - A function that suggests a background.
 * - SuggestBackgroundInput - The input type for the suggestBackground function.
 * - SuggestBackgroundOutput - The return type for the suggestBackground function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { backgrounds } from '@/context/background-provider';

const SuggestBackgroundInputSchema = z.object({
  mood: z.string().describe('The mood or vibe the user wants for the background.'),
  availableBackgrounds: z.array(z.string()).describe('The list of available background CSS classes.'),
});
export type SuggestBackgroundInput = z.infer<
  typeof SuggestBackgroundInputSchema
>;

const SuggestBackgroundOutputSchema = z.object({
  suggestedBackground: z
    .string()
    .describe('The suggested background CSS class from the available options.'),
  reason: z.string().describe('The reasoning behind the suggested background.'),
});
export type SuggestBackgroundOutput = z.infer<
  typeof SuggestBackgroundOutputSchema
>;

export async function suggestBackground(
  input: SuggestBackgroundInput
): Promise<SuggestBackgroundOutput> {
  return suggestBackgroundFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestBackgroundPrompt',
  input: {schema: SuggestBackgroundInputSchema},
  output: {schema: SuggestBackgroundOutputSchema},
  prompt: `You are a helpful AI that suggests a background theme for an application based on a user's mood.

  Given the user's mood and a list of available background CSS classes, select the best background that matches the mood.

  User's Mood: {{mood}}
  Available Backgrounds: {{json availableBackgrounds}}

  Analyze the CSS classes to understand the visual pattern they create (e.g., gradients, dots, lines).
  
  Select one background from the list that best fits the user's mood. Your response must be one of the exact strings from the 'Available Backgrounds' list.

  Respond with the suggested background class and a brief explanation for your choice.

  Make sure to output a valid JSON conforming to the schema.`,
});

const suggestBackgroundFlow = ai.defineFlow(
  {
    name: 'suggestBackgroundFlow',
    inputSchema: SuggestBackgroundInputSchema,
    outputSchema: SuggestBackgroundOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    // Ensure the suggested background is one of the available options
    if (output && !backgrounds.includes(output.suggestedBackground)) {
        // If the model hallucinates a class, pick a random one as a fallback.
        const fallback = backgrounds[Math.floor(Math.random() * backgrounds.length)];
        return {
            suggestedBackground: fallback,
            reason: "The AI's suggestion was creative! Here's a cool one we picked for you instead."
        }
    }
    return output!;
  }
);

"use server";

import {
  suggestTipPercentage,
  type SuggestTipPercentageInput,
  type SuggestTipPercentageOutput,
} from "@/ai/flows/suggest-tip-percentage";

export async function getAISuggestion(
  input: SuggestTipPercentageInput
): Promise<SuggestTipPercentageOutput> {
  try {
    // Here you could add extra validation, logging, or error handling
    const suggestion = await suggestTipPercentage(input);
    return suggestion;
  } catch (error) {
    console.error("Error getting AI suggestion:", error);
    // You might want to return a more user-friendly error message
    throw new Error("Failed to get an AI suggestion. The model may be unavailable. Please try again later.");
  }
}

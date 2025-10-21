"use server";

import {
  suggestTipPercentage,
  type SuggestTipPercentageInput,
  type SuggestTipPercentageOutput,
} from "@/ai/flows/suggest-tip-percentage";
import {
  convertCurrency,
  type ConvertCurrencyInput,
  type ConvertCurrencyOutput,
} from "@/ai/flows/convert-currency";
import {
  suggestBackground,
  type SuggestBackgroundInput,
  type SuggestBackgroundOutput,
} from "@/ai/flows/suggest-background";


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

export async function getCurrencyConversion(
  input: ConvertCurrencyInput
): Promise<ConvertCurrencyOutput> {
  try {
    const result = await convertCurrency(input);
    return result;
  } catch (error) {
    console.error("Error converting currency:", error);
    throw new Error("Failed to convert currency. The model may be unavailable. Please try again later.");
  }
}

export async function getAIBgSuggestion(
  input: SuggestBackgroundInput
): Promise<SuggestBackgroundOutput> {
  try {
    const result = await suggestBackground(input);
    return result;
  } catch (error) {
    console.error("Error getting AI background suggestion:", error);
    throw new Error("Failed to get an AI background suggestion. Please try again later.");
  }
}

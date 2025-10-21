"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import React, { useMemo, useState, useTransition } from "react";
import { DollarSign, Users, Percent, Sparkles, Loader2, Landmark, Repeat } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Textarea } from "@/components/ui/textarea";
import { getAISuggestion, getCurrencyConversion } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Separator } from "./ui/separator";
import { Combobox } from "./ui/combobox";
import { currencies } from "@/lib/currencies";

const formSchema = z.object({
  billAmount: z.string().refine((val) => !isNaN(parseFloat(val)) && parseFloat(val) > 0, {
    message: "Please enter a valid amount.",
  }),
  numberOfPeople: z.string().refine((val) => !isNaN(parseInt(val)) && parseInt(val) >= 1, {
    message: "At least 1 person.",
  }),
  tipPercentage: z.string().refine((val) => !isNaN(parseFloat(val)) && parseFloat(val) >= 0, {
    message: "Enter a valid percentage.",
  }),
  serviceQuality: z.string().optional(),
  currency: z.string(),
  targetCurrency: z.string(),
});

type FormValues = z.infer<typeof formSchema>;

const tipPresets = [15, 18, 20, 25];

const currencySymbols: { [key: string]: React.ReactNode } = {
  USD: <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />,
  EUR: "€",
  GBP: "£",
  JPY: "¥",
  CAD: <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />,
  AUD: <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />,
  INR: "₹",
};


export default function TipCalculator() {
  const [isPending, startTransition] = useTransition();
  const [isConverting, startConversionTransition] = useTransition();
  const [aiSuggestion, setAiSuggestion] = useState<{ reason: string; suggestedTipPercentage: number } | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      billAmount: "",
      numberOfPeople: "1",
      tipPercentage: "18",
      serviceQuality: "",
      currency: "usd",
      targetCurrency: "eur",
    },
  });

  const { billAmount, numberOfPeople, tipPercentage, currency, targetCurrency } = form.watch();

  const { totalPerPerson, tipPerPerson, totalTip, totalWithTip } = useMemo(() => {
    const bill = parseFloat(billAmount);
    const people = parseInt(numberOfPeople);
    const tip = parseFloat(tipPercentage);

    if (isNaN(bill) || bill <= 0 || isNaN(people) || people <= 0 || isNaN(tip) || tip < 0) {
      return {
        totalPerPerson: 0,
        tipPerPerson: 0,
        totalTip: 0,
        totalWithTip: 0,
      };
    }

    const totalTipAmount = bill * (tip / 100);
    const finalTotal = bill + totalTipAmount;
    const tipPerPersonAmount = totalTipAmount / people;
    const totalPerPersonAmount = finalTotal / people;

    return {
      totalPerPerson: totalPerPersonAmount,
      tipPerPerson: tipPerPersonAmount,
      totalTip: totalTipAmount,
      totalWithTip: finalTotal,
    };
  }, [billAmount, numberOfPeople, tipPercentage]);

  const handleAiSuggestion = async () => {
    const { billAmount, serviceQuality } = form.getValues();
    const bill = parseFloat(billAmount);

    if (isNaN(bill) || bill <= 0) {
      form.setError("billAmount", { message: "Please enter a valid bill amount first." });
      return;
    }
    if (!serviceQuality || serviceQuality.trim().length < 10) {
      form.setError("serviceQuality", { message: "Please describe the service in more detail." });
      return;
    }
    form.clearErrors("serviceQuality");

    startTransition(async () => {
      setAiSuggestion(null);
      try {
        const result = await getAISuggestion({
          billAmount: bill,
          serviceQuality: serviceQuality,
        });
        setAiSuggestion(result);
        form.setValue("tipPercentage", result.suggestedTipPercentage.toString());
        toast({
          title: "AI Suggestion Applied!",
          description: `We've set the tip to ${result.suggestedTipPercentage}%.`,
        });
      } catch (error) {
        toast({
          variant: "destructive",
          title: "AI Error",
          description: (error as Error).message,
        });
      }
    });
  };

  const handleCurrencyConversion = async () => {
    const { billAmount, currency, targetCurrency } = form.getValues();
    const amount = parseFloat(billAmount);

    if (isNaN(amount) || amount <= 0) {
      form.setError("billAmount", { message: "Please enter a valid bill amount to convert." });
      return;
    }

    if(currency === targetCurrency) {
        toast({
            variant: "destructive",
            title: "Conversion Error",
            description: "Source and target currencies cannot be the same.",
        });
        return;
    }

    startConversionTransition(async () => {
      try {
        const result = await getCurrencyConversion({
          amount: amount,
          fromCurrency: currency,
          toCurrency: targetCurrency,
        });
        form.setValue("billAmount", result.convertedAmount.toFixed(2));
        form.setValue("currency", targetCurrency);
        toast({
          title: "Currency Converted!",
          description: `${amount} ${currency.toUpperCase()} is now ${result.convertedAmount.toFixed(2)} ${targetCurrency.toUpperCase()}.`,
        });
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Conversion Error",
          description: (error as Error).message,
        });
      }
    });
  };
  
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency.toUpperCase(),
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  }

  const CurrencyIcon = () => {
    const icon = currencySymbols[currency.toUpperCase()];
    if(typeof icon === 'string') {
      return <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-muted-foreground">{icon}</span>
    }
    return icon || <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />;
  }
  
  const currencyOptions = useMemo(() => {
    return Object.entries(currencies).map(([code, name]) => ({
      value: code.toLowerCase(),
      label: `${code} - ${name}`,
    }));
  }, []);

  return (
    <Card className="w-full bg-card/60 backdrop-blur-xl border-border/20">
      <CardHeader>
        <CardTitle>Calculate Your Tip</CardTitle>
        <CardDescription>
          Enter your bill details and let us handle the math.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={(e) => e.preventDefault()}>
          <CardContent className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="billAmount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Bill Amount ({currency.toUpperCase()})</FormLabel>
                    <div className="relative">
                      <CurrencyIcon />
                      <FormControl>
                        <Input type="number" placeholder="0.00" className="pl-10" {...field} />
                      </FormControl>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="numberOfPeople"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Split By</FormLabel>
                     <div className="relative">
                      <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                      <FormControl>
                        <Input type="number" placeholder="1" className="pl-10" {...field} />
                      </FormControl>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <FormItem>
              <FormLabel>Select Tip %</FormLabel>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {tipPresets.map((preset) => (
                  <Button
                    key={preset}
                    type="button"
                    size="lg"
                    variant={parseFloat(tipPercentage) === preset ? "default" : "secondary"}
                    onClick={() => form.setValue("tipPercentage", preset.toString())}
                    className="font-semibold rounded-lg"
                  >
                    {preset}%
                  </Button>
                ))}
                 <FormField
                  control={form.control}
                  name="tipPercentage"
                  render={({ field }) => (
                    <FormItem className="relative">
                       <Percent className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <FormControl>
                            <Input type="number" placeholder="Custom" className="pl-10 text-center rounded-lg" {...field} />
                        </FormControl>
                    </FormItem>
                  )}
                />
              </div>
            </FormItem>
            
            <Accordion type="single" collapsible className="w-full">
               <AccordionItem value="currency-conversion">
                <AccordionTrigger className="text-sm font-semibold text-primary hover:no-underline">
                  <div className="flex items-center gap-2">
                    <Landmark className="h-4 w-4" />
                    <span>Convert Currency</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                  <div className="flex flex-col gap-4">
                    <FormField
                      control={form.control}
                      name="currency"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>From</FormLabel>
                          <Combobox
                            options={currencyOptions}
                            value={field.value}
                            onChange={field.onChange}
                            placeholder="Select currency"
                            searchPlaceholder="Search currency..."
                            emptyText="No currency found."
                          />
                        </FormItem>
                      )}
                    />
                    <div className="flex justify-center">
                      <Repeat className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <FormField
                      control={form.control}
                      name="targetCurrency"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>To</FormLabel>
                          <Combobox
                            options={currencyOptions}
                            value={field.value}
                            onChange={field.onChange}
                            placeholder="Select currency"
                            searchPlaceholder="Search currency..."
                            emptyText="No currency found."
                           />
                        </FormItem>
                      )}
                    />
                  </div>
                  <Button type="button" onClick={handleCurrencyConversion} disabled={isConverting} className="w-full">
                    {isConverting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Landmark className="mr-2 h-4 w-4" />}
                    Convert with AI
                  </Button>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="ai-suggestion">
                <AccordionTrigger className="text-sm font-semibold text-primary hover:no-underline">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4" />
                    <span>Get an AI Tip Suggestion</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                   <FormField
                    control={form.control}
                    name="serviceQuality"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Service Quality</FormLabel>
                        <FormControl>
                          <Textarea placeholder="e.g., The waiter was very attentive and the food was amazing..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="button" onClick={handleAiSuggestion} disabled={isPending} className="w-full">
                    {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                    Suggest Tip with AI
                  </Button>
                  {aiSuggestion && (
                     <Alert>
                      <Sparkles className="h-4 w-4" />
                      <AlertTitle>AI Suggestion: {aiSuggestion.suggestedTipPercentage}%</AlertTitle>
                      <AlertDescription>{aiSuggestion.reason}</AlertDescription>
                    </Alert>
                  )}
                </AccordionContent>
              </AccordionItem>
            </Accordion>

          </CardContent>
          <Separator className="my-4" />
          <CardFooter>
            <div className="w-full grid grid-cols-2 gap-x-6 gap-y-4">
                <div className="text-center sm:text-left">
                    <p className="text-sm text-muted-foreground">Tip Per Person</p>
                    <p className="text-2xl font-bold text-primary">{formatCurrency(tipPerPerson)}</p>
                </div>
                <div className="text-center sm:text-right">
                    <p className="text-sm text-muted-foreground">Total Per Person</p>
                    <p className="text-2xl font-bold text-primary">{formatCurrency(totalPerPerson)}</p>
                </div>
                <div className="text-center sm:text-left">
                    <p className="text-sm text-muted-foreground">Total Tip</p>
                    <p className="text-lg font-semibold">{formatCurrency(totalTip)}</p>
                </div>
                <div className="text-center sm:text-right">
                    <p className="text-sm text-muted-foreground">Total with Tip</p>
                    <p className="text-lg font-semibold">{formatCurrency(totalWithTip)}</p>
                </div>
            </div>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}

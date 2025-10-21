"use client";

import { Paintbrush, Sparkles, Loader2 } from "lucide-react";
import React, { useState, useTransition } from "react";
import { Button } from "./ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { useBackground, backgrounds } from "@/context/background-provider";
import { cn } from "@/lib/utils";
import { Input } from "./ui/input";
import { getAIBgSuggestion } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "./ui/separator";

export function BackgroundCustomizer() {
  const { background, setBackground } = useBackground();
  const [mood, setMood] = useState("");
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleAiSuggestion = () => {
    if (!mood.trim()) return;

    startTransition(async () => {
      try {
        const result = await getAIBgSuggestion({ mood, availableBackgrounds: backgrounds });
        setBackground(result.suggestedBackground);
        toast({
          title: "AI Suggestion Applied!",
          description: result.reason,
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

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="icon">
          <Paintbrush className="h-[1.2rem] w-[1.2rem]" />
          <span className="sr-only">Change Background</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="font-medium leading-none">Background</h4>
            <p className="text-sm text-muted-foreground">
              Select a background or let AI choose for you.
            </p>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center gap-2">
                <Input 
                    placeholder="Describe a mood (e.g., 'focused')"
                    value={mood}
                    onChange={(e) => setMood(e.target.value)}
                />
                <Button variant="ghost" size="icon" onClick={handleAiSuggestion} disabled={isPending}>
                    {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4 text-primary" />}
                </Button>
            </div>
          </div>
          
          <Separator />

          <div className="grid grid-cols-3 gap-2">
            {backgrounds.map((bg) => (
              <button
                key={bg}
                className={cn(
                  "h-12 w-full rounded-md border-2 transition-all",
                  bg,
                  background === bg ? "border-primary" : "border-muted"
                )}
                onClick={() => setBackground(bg)}
              />
            ))}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}

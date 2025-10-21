"use client";

import { Paintbrush } from "lucide-react";
import { Button } from "./ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { useBackground, backgrounds } from "@/context/background-provider";
import { cn } from "@/lib/utils";

export function BackgroundCustomizer() {
  const { background, setBackground } = useBackground();

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="icon">
          <Paintbrush className="h-[1.2rem] w-[1.2rem]" />
          <span className="sr-only">Change Background</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-64">
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="font-medium leading-none">Background</h4>
            <p className="text-sm text-muted-foreground">
              Select a background gradient.
            </p>
          </div>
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

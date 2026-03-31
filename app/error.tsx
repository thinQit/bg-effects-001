"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-screen bg-background text-foreground flex items-center justify-center px-6">
      <div className="max-w-xl text-center space-y-6">
        <h1 className="text-4xl md:text-5xl font-[var(--font-heading)]">Something went wrong</h1>
        <p className="text-muted-foreground">
          We couldn&apos;t complete that request. Please try again.
        </p>
        <Button
          onClick={reset}
          className="bg-primary text-primary-foreground transition-all duration-200 hover:scale-105"
        >
          Try again
        </Button>
      </div>
    </main>
  );
}

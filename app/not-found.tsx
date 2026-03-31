import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-background text-foreground flex items-center justify-center px-6">
      <div className="max-w-xl text-center space-y-6">
        <h1 className="text-5xl md:text-6xl font-[var(--font-heading)]">404</h1>
        <p className="text-muted-foreground">This page faded into the night.</p>
        <Button asChild className="bg-primary text-primary-foreground transition-all duration-200 hover:scale-105">
          <Link href="/">Return Home</Link>
        </Button>
      </div>
    </main>
  );
}

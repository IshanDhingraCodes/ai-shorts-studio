import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { auth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight } from "lucide-react";

export default async function HomePage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session) {
    redirect("/dashboard");
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-background px-4 text-center relative overflow-hidden">
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-150 h-75 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-2xl mx-auto space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
          <Sparkles className="size-4" />
          <span>Faceless Shorts Automation Pipeline</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground">
          AI Shorts Studio
        </h1>

        <p className="text-lg text-muted-foreground max-w-lg mx-auto">
          Automated content research, script generation, Edge-TTS voiceovers,
          and YouTube publishing.
        </p>

        <div className="pt-4 flex justify-center">
          <Link href="/login">
            <Button size="lg" className="gap-2 px-6 h-12 text-base shadow-lg">
              <span>Go to Sign In</span>
              <ArrowRight className="size-4" />
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}

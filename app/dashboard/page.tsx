import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { SignOutButton } from "@/components/auth/sign-out-button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { User, Video, Film, Layers } from "lucide-react";

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="size-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold">
            AI
          </div>
          <div>
            <h1 className="font-bold text-lg leading-none">AI Shorts Studio</h1>
            <p className="text-xs text-muted-foreground">Dashboard</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground bg-muted/50 px-3 py-1.5 rounded-full border border-border">
            <User className="size-4 text-primary" />
            <span className="font-medium text-foreground">{session.user.name || session.user.email}</span>
          </div>
          <SignOutButton />
        </div>
      </header>

      {/* Empty Dashboard Content Placeholder */}
      <main className="flex-1 p-6 max-w-7xl mx-auto w-full space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Active Channels</CardTitle>
              <Film className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <CardDescription className="text-xs mt-1">No channels connected yet</CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Queued Topics</CardTitle>
              <Layers className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <CardDescription className="text-xs mt-1">Ready for script generation</CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Rendered Videos</CardTitle>
              <Video className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <CardDescription className="text-xs mt-1">Videos generated</CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* Workspace Canvas Placeholder */}
        <Card className="min-h-75 flex flex-col items-center justify-center text-center p-8 border-dashed">
          <div className="size-12 rounded-full bg-muted flex items-center justify-center mb-4">
            <Video className="size-6 text-muted-foreground" />
          </div>
          <h3 className="font-semibold text-lg">Dashboard Workspace Ready</h3>
          <p className="text-sm text-muted-foreground max-w-sm mt-1">
            Authentication setup complete. Content pipeline modules will load here in upcoming phases.
          </p>
        </Card>
      </main>
    </div>
  );
}

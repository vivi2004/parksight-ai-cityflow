import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { Bell, Search } from "lucide-react";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <p className="mt-2 text-sm text-muted-foreground">Page not found.</p>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold">Something went wrong</h1>
        <button
          onClick={() => { router.invalidate(); reset(); }}
          className="mt-4 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
        >
          Try again
        </button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: " TrafficLens AI — Smart City Parking Intelligence" },
      { name: "description", content: "AI-driven parking enforcement intelligence: hotspot detection, future risk prediction, and deployment recommendations for smart cities." },
      { property: "og:title", content: "Traffic AI — Smart City Parking Intelligence" },
      { property: "og:description", content: "AI-driven parking enforcement intelligence for smart cities." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset className="bg-background">
          <header className="sticky top-0 z-30 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border-b border-border/60 bg-background/85 px-4 py-3 backdrop-blur-md sm:px-6">
            <SidebarTrigger className="text-foreground" />
            {/* <div className="hidden min-w-0 items-center gap-2 rounded-xl border border-border/80 bg-card px-3 py-2 text-sm text-muted-foreground sm:flex">
              <Search className="h-4 w-4 shrink-0" />
              <span className="truncate">Search zones, stations, or violation IDs…</span>
              <kbd className="ml-auto shrink-0 rounded border bg-muted px-1.5 py-0.5 text-[10px] font-semibold">⌘K</kbd>
            </div> */}
            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              {/* <button className="relative grid h-9 w-9 place-items-center rounded-xl border bg-card text-muted-foreground transition hover:text-foreground">
                <Bell className="h-4 w-4" />
                <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-danger" />
              </button> */}
              {/* <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-cyan-brand text-xs font-bold text-primary-foreground">
                BC
              </div> */}
            </div>
          </header>
          <main className="min-h-[calc(100svh-3.5rem)]">
            <Outlet />
          </main>
          <footer className="border-t border-border/60 bg-card px-6 py-5 text-xs text-muted-foreground">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
              <div className="min-w-0">
                <div className="truncate font-semibold text-foreground">TrafficLens AI</div>
                <div className="truncate">AI-Powered Parking Intelligence for Smarter Cities</div>
              </div>
              <div className="shrink-0">© 2026 Traffic AI</div>
            </div>
          </footer>
        </SidebarInset>
      </SidebarProvider>
    </QueryClientProvider>
  );
}

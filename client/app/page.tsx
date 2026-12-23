import {
  ArrowRight,
  Check,
  ChevronRight,
  FileCode2,
  FolderGit2,
  GitBranch,
  LockKeyhole,
  MessageSquareCode,
  ScanSearch,
  Sparkles,
} from "lucide-react";

import { RepoLensIcon } from "@/components/icons/repolens-icon";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { cn } from "@/lib/utils";
import { getGithubLoginUrl } from "@/lib/api";

export default function HomePage() {
  return (
    <div className="relative min-h-svh overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[38rem] bg-[radial-gradient(ellipse_at_top,oklch(from_var(--primary)_l_c_h/0.12),transparent_65%)]" />
      <header className="relative z-10 mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 lg:px-8">
        <div className="flex items-center gap-2.5 font-semibold tracking-tight">
          <RepoLensIcon className="size-8 rounded-[10px]" />
          <span className="font-heading text-[1.05rem] leading-none">
            RepoLens
          </span>
        </div>
        <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
          <a className="transition-colors hover:text-foreground" href="#workflow">
            How it works
          </a>
          <a className="transition-colors hover:text-foreground" href="#features">
            Features
          </a>
        </nav>
        <ModeToggle />
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-20 px-5 pb-16 pt-12 md:pt-20 lg:px-8">
        <section className="grid items-center gap-12 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
          <div className="space-y-7">
            <Badge variant="outline" className="gap-1.5 rounded-full px-3 py-1">
              <Sparkles className="size-3.5 text-primary" />
              A clearer view of your codebase
            </Badge>
            <div className="space-y-5">
              <h1 className="max-w-2xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
                Make sense of{" "}
                <span className="text-primary">every repository.</span>
              </h1>
              <p className="max-w-xl text-lg leading-8 text-muted-foreground">
                Connect GitHub, explore your code, and get answers that point
                straight to the source.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={getGithubLoginUrl()}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "gap-2 rounded-xl px-5 shadow-md shadow-primary/15"
                )}
              >
                <FolderGit2 className="size-4" />
                Connect with GitHub
                <ArrowRight className="size-4" />
              </a>
              <a
                href="#workflow"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "gap-1.5 rounded-xl"
                )}
              >
                Explore RepoLens
                <ChevronRight className="size-4" />
              </a>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <Check className="size-4 text-primary" />
                Private and public repos
              </span>
              <span className="inline-flex items-center gap-2">
                <Check className="size-4 text-primary" />
                Answers with citations
              </span>
            </div>
          </div>

          <Card className="relative overflow-hidden rounded-2xl border-border/70 bg-card/90 shadow-2xl shadow-foreground/10">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary/30 via-primary to-primary/30" />
            <CardHeader className="border-b bg-muted/35 px-5 py-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <RepoLensIcon className="size-9 rounded-xl" />
                  <div className="min-w-0">
                    <CardTitle className="truncate text-sm">acme / storefront</CardTitle>
                    <CardDescription className="mt-0.5 flex items-center gap-1.5 text-xs">
                      <GitBranch className="size-3" />
                      main
                    </CardDescription>
                  </div>
                </div>
                <Badge variant="secondary" className="shrink-0 gap-1.5 rounded-full">
                  <span className="size-1.5 rounded-full bg-emerald-500" />
                  Indexed
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-5 p-5">
              <div className="rounded-xl border bg-background p-3.5 shadow-xs">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <ScanSearch className="size-4 text-primary" />
                  <span>Where is the checkout flow handled?</span>
                </div>
              </div>
              <div className="space-y-3 px-1">
                <div className="flex items-center gap-2 text-xs font-medium text-primary">
                  <MessageSquareCode className="size-4" />
                  RepoLens found an answer
                </div>
                <p className="text-sm leading-6 text-foreground/85">
                  Checkout starts in the cart page and hands off payment
                  processing to the checkout service.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border bg-muted/50 px-2.5 py-1.5 text-xs text-muted-foreground">
                    <FileCode2 className="size-3.5 text-primary" />
                    app/cart/page.tsx
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border bg-muted/50 px-2.5 py-1.5 text-xs text-muted-foreground">
                    <FileCode2 className="size-3.5 text-primary" />
                    lib/checkout.ts
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2 border-t pt-4 text-xs text-muted-foreground">
                <LockKeyhole className="size-3.5" />
                Grounded in your indexed repository
              </div>
            </CardContent>
          </Card>
        </section>

        <section id="workflow" className="space-y-7">
          <div className="max-w-xl space-y-2">
            <p className="text-sm font-medium text-primary">From repo to answer</p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Your code, in context.
            </h2>
            <p className="text-muted-foreground">
              Skip the scavenger hunt. Get a useful starting point and follow
              every answer back to the files behind it.
            </p>
          </div>
          <div id="features" className="grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Bring your repos",
                body: "Connect GitHub and choose the repositories you want to explore.",
                icon: FolderGit2,
              },
              {
                title: "Build code context",
                body: "RepoLens indexes source files so your questions can be answered in context.",
                icon: ScanSearch,
              },
              {
                title: "Follow the evidence",
                body: "Get concise explanations with source citations you can inspect.",
                icon: MessageSquareCode,
              },
            ].map((feature, index) => (
              <Card key={feature.title} className="rounded-2xl bg-card/75">
                <CardHeader className="gap-4">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <feature.icon className="size-5" />
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
                      0{index + 1}
                    </p>
                    <CardTitle>{feature.title}</CardTitle>
                    <CardDescription className="leading-6">
                      {feature.body}
                    </CardDescription>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

        <section className="flex flex-col items-start justify-between gap-6 rounded-2xl border bg-muted/40 p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight">
              Start with the repository you already know.
            </h2>
            <p className="text-sm text-muted-foreground">
              Sign in with GitHub and get a clearer picture of your code.
            </p>
          </div>
          <a
            href={getGithubLoginUrl()}
            className={cn(
              buttonVariants({ size: "lg" }),
              "shrink-0 gap-2 rounded-xl"
            )}
          >
            Get started
            <ArrowRight className="size-4" />
          </a>
        </section>
      </main>
    </div>
  );
}

"use client";

import { Suspense, use } from "react";

import { ChatView } from "@/components/chat/chat-view";
import { RequireAuth } from "@/components/providers/require-auth";
import { Skeleton } from "@/components/ui/skeleton";

export default function ChatPage({
  params,
}: {
  params: Promise<{ repoId: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-svh items-center justify-center p-4">
          <Skeleton className="h-96 w-full max-w-5xl rounded-2xl" />
        </div>
      }
    >
      <ChatContent params={params} />
    </Suspense>
  );
}

function ChatContent({ params }: { params: Promise<{ repoId: string }> }) {
  const { repoId } = use(params);

  return (
    <RequireAuth>
      <ChatView repoId={repoId} />
    </RequireAuth>
  );
}

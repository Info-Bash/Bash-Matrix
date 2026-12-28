"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main id="main" className="flex flex-1 flex-col items-center justify-center gap-4 p-6">
      <h1 className="text-2xl font-semibold">This page failed to load</h1>
      <button type="button" onClick={reset} className="bg-accent text-on-accent cursor-pointer rounded-full px-6 py-3">
        Try again
      </button>
    </main>
  );
}

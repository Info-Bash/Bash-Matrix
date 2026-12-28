import { Logo } from "@/components/brand/logo";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata();

// Temporary holding page: replace when the homepage sections are built
export default function Home() {
  return (
    <main id="main" className="flex flex-1 flex-col items-center justify-center gap-6 p-6 text-center">
      <h1><Logo /></h1>
      <p className="text-muted">Website in progress.</p>
      <ThemeToggle />
    </main>
  );
}

"use client";

import { AIGeneratedSummary } from "@/components/AIGeneratedSummary";
import { ChartPanel } from "@/components/ChartPanel";
import { ReviewTable } from "@/components/ReviewTable";
import { SidebarFilters } from "@/components/SidebarFilters";
import { useStore } from "@/context/store";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function DashboardPage() {
  const { data, fileName } = useStore();
  const router = useRouter();

  /**
   * This useEffect hook protects the dashboard page from being accessed
   * without any data loaded. If the data is empty, it redirects the user
   * back to the upload page.
   */
  useEffect(() => {
    if (data.length === 0) {
      router.push('/');
    }
  }, [data, router]);

  // Render a loading state while redirecting
  if (data.length === 0) {
    return (
        <div className="flex h-screen items-center justify-center">
            <p>No data loaded. Redirecting to upload page...</p>
        </div>
    );
  }

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-muted/40 md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => router.push('/')}>
              <ArrowLeft className="h-4 w-4" />
              <span className="sr-only">Back to Upload</span>
            </Button>
            <h1 className="ml-2 font-semibold">Dashboard</h1>
          </div>
          <div className="flex-1">
            <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
              <SidebarFilters />
            </nav>
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
          <div className="w-full flex-1">
            <h1 className="text-lg font-semibold md:text-2xl">Analysis for {fileName}</h1>
          </div>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
          <AIGeneratedSummary />
          <ChartPanel />
          <ReviewTable />
        </main>
      </div>
    </div>
  );
}

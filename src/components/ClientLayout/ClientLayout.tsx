"use client";

import { MouseEyes } from "@/components/MouseEyes/MouseEyes";
import { Navigation } from "@/components/Navigation/Navigation";
import { useState } from "react";

export function ClientLayout({ children }: { children: React.ReactNode }) {
  const [sidebarExpanded, setSidebarExpanded] = useState(false);

  return (
    <>
      <Navigation
        onExpandChange={setSidebarExpanded}
        isExpanded={sidebarExpanded}
      />
      <MouseEyes />
      <main
        className="app-scroll fixed right-0 top-0 z-10 h-screen overflow-y-auto transition-[left] duration-500"
        style={{ left: sidebarExpanded ? 240 : 60 }}
      >
        {children}
        <footer className="border-t border-[var(--bg-tertiary)] px-8 py-6">
          <p className="text-center text-sm text-[var(--text-muted)]">
            Layout thrashing guide · by Koka
            {process.env.NEXT_PUBLIC_FULL_PIPELINE_URL ? (
              <>
                {" "}
                ·{" "}
                <a
                  href={process.env.NEXT_PUBLIC_FULL_PIPELINE_URL}
                  className="text-[var(--accent-cyan)] underline-offset-2 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Full browser pipeline (external)
                </a>
              </>
            ) : null}
          </p>
        </footer>
      </main>
    </>
  );
}

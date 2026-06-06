"use client";

import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

interface QueryProviderProps {
  children: React.ReactNode;
}

export default function QueryProvider({ children }: QueryProviderProps) {
  // Instantiating queryClient inside useState ensures that data is not shared 
  // between different users and requests while keeping the cache stable during CSR routing.
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000, // 1 minute fresh windows to optimize network telemetry loops
            refetchOnWindowFocus: false, // Suppress redundant multi-tab queries during focus switching
            retry: 1, // Restrict sliding automatic retries to safeguard background budget caps
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}

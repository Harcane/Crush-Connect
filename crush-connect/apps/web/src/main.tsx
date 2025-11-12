import React from "react";
import ReactDOM from "react-dom/client";
import { ThemeProvider } from "@crush/ui";
import { RouterProvider } from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { httpBatchLink } from "@trpc/client";
import { trpc, trpcClientOptions } from "./utils/trpc";
import { router } from "./routes/router";

const queryClient = new QueryClient();
const trpcClient = trpc.createClient({
  links: [
    httpBatchLink({
      url: trpcClientOptions.url,
      headers: () => ({ Authorization: "Bearer user_1" })
    })
  ]
});

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Element #root introuvable");

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <trpc.Provider client={trpcClient} queryClient={queryClient}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <RouterProvider router={router} />
        </ThemeProvider>
      </QueryClientProvider>
    </trpc.Provider>
  </React.StrictMode>
);

import { createTRPCReact } from "@trpc/react-query";
import type { AppRouter } from "../../api/src/router";

export const trpc = createTRPCReact<AppRouter>();

export const trpcClientOptions = {
  url: import.meta.env.VITE_API_URL ?? "http://localhost:4000/trpc"
};

import { createTRPCReact } from "@trpc/react-query";
import type { AppRouter } from "../../api/src/router";

export const trpc = createTRPCReact<AppRouter>();

export const trpcClientOptions = {
  url: process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:4000/trpc"
};

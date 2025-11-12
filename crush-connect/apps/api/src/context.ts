import { FastifyRequest } from "fastify";

export async function createContext({ req }: { req: FastifyRequest }) {
  const authHeader = req.headers.authorization;
  const userId = authHeader?.replace("Bearer ", "") || undefined;
  return { userId };
}

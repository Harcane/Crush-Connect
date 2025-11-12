import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { trpc } from "../utils/trpc";
import { Card, Button } from "@crush/ui";

export function GamesScreen() {
  const [sessionId, setSessionId] = useState<string | null>(null);
  const catalogQuery = useQuery({
    queryKey: ["games", "catalog"],
    queryFn: () => trpc.games.catalog.query()
  });

  const startMutation = useMutation({
    mutationFn: (gameId: string) => trpc.games.createSession.mutate({ gameId }),
    onSuccess: (payload) => setSessionId(payload.sessionId)
  });

  return (
    <div style={{ padding: "2rem", display: "grid", gap: "1.5rem" }}>
      <h1>Jeux en duo</h1>
      <Card>
        <p>Sélectionnez un mini-jeu à lancer avec votre partenaire.</p>
        <div style={{ display: "grid", gap: "1rem" }}>
          {catalogQuery.data?.map((game) => (
            <Card key={game.id}>
              <strong>{game.title}</strong>
              <span>Difficulté : {game.difficulty}</span>
              <Button onClick={() => startMutation.mutate(game.id)}>Lancer</Button>
            </Card>
          )) ?? <p>Chargement du catalogue…</p>}
        </div>
      </Card>
      {sessionId && (
        <Card>
          <h2>Session active</h2>
          <p>ID session : {sessionId}</p>
          <p>Étendez cette zone avec un moteur de jeu (Phaser, etc.).</p>
        </Card>
      )}
    </div>
  );
}

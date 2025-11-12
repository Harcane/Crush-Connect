import { useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { useQuery, useMutation } from "@tanstack/react-query";
import { trpc } from "../utils/trpc";

export default function GamesScreen() {
  const [sessionId, setSessionId] = useState<string | null>(null);
  const { data } = useQuery({
    queryKey: ["games", "catalog"],
    queryFn: () => trpc.games.catalog.query()
  });

  const mutation = useMutation({
    mutationFn: (gameId: string) => trpc.games.createSession.mutate({ gameId }),
    onSuccess: (payload) => setSessionId(payload.sessionId)
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lancez un jeu en duo</Text>
      {data?.map((game) => (
        <View key={game.id} style={styles.card}>
          <Text style={styles.gameTitle}>{game.title}</Text>
          <Text>Difficulté : {game.difficulty}</Text>
          <Button title="Jouer" onPress={() => mutation.mutate(game.id)} />
        </View>
      )) ?? <Text>Chargement du catalogue…</Text>}
      {sessionId && (
        <View style={styles.session}>
          <Text>Session active : {sessionId}</Text>
          <Text>Intégrez ici Phaser ou un moteur de mini-jeux.</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 16,
    backgroundColor: "#f4f3ff"
  },
  title: {
    fontSize: 24,
    fontWeight: "700"
  },
  card: {
    padding: 16,
    backgroundColor: "#fff",
    borderRadius: 16,
    gap: 8
  },
  gameTitle: {
    fontSize: 18,
    fontWeight: "600"
  },
  session: {
    padding: 16,
    backgroundColor: "#fff1f2",
    borderRadius: 16,
    gap: 6
  }
});

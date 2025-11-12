import { View, Text, StyleSheet, FlatList } from "react-native";
import { useQuery } from "@tanstack/react-query";
import { trpc } from "../utils/trpc";

export default function DashboardScreen() {
  const { data } = useQuery({
    queryKey: ["wellness", "analytics"],
    queryFn: () => trpc.wellness.analytics.query()
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tendances bien-être</Text>
      <FlatList
        data={data?.trend ?? []}
        keyExtractor={(item) => item.date}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.date}>{new Date(item.date).toLocaleDateString()}</Text>
            <Text>Humeur : {item.mood}</Text>
            <Text>Stress : {item.stress}</Text>
            <Text>Énergie : {item.energy}</Text>
          </View>
        )}
        ListEmptyComponent={<Text>Aucune donnée pour le moment.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f4f3ff"
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 16
  },
  item: {
    padding: 16,
    backgroundColor: "#fff",
    borderRadius: 16,
    marginBottom: 12,
    gap: 4
  },
  date: {
    fontWeight: "600"
  }
});

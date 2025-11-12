import { Link } from "expo-router";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import designConfig from "@crush/design-config";

export default function HomeScreen() {
  const hero = designConfig.layouts.home.blocks.find((block) => block.type === "hero");

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{hero?.props?.heading ?? "Bienvenue"}</Text>
        <Text style={styles.subtitle}>{hero?.props?.subheading ?? "Configurez ce contenu dans le studio."}</Text>
        <Link href="/dashboard" style={styles.link}>
          Découvrir le tableau de bord
        </Link>
        <Link href="/chat" style={styles.link}>
          Ouvrir la messagerie
        </Link>
        <Link href="/games" style={styles.link}>
          Lancer un jeu en duo
        </Link>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    gap: 16
  },
  card: {
    backgroundColor: "#fff",
    padding: 24,
    borderRadius: 20,
    gap: 12,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 2
  },
  title: {
    fontSize: 28,
    fontWeight: "700"
  },
  subtitle: {
    fontSize: 16,
    color: "#666"
  },
  link: {
    color: designConfig.theme.colors.primary,
    fontWeight: "600",
    fontSize: 16
  }
});

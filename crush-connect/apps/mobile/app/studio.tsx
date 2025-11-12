import { useState } from "react";
import { View, Text, StyleSheet, Button } from "react-native";
import designConfig from "@crush/design-config";

export default function StudioScreen() {
  const [color, setColor] = useState(designConfig.theme.colors.primary);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Aperçu du Design Studio</Text>
      <Text>Couleur actuelle : {color}</Text>
      <Button title="Simuler la mise à jour" onPress={() => setColor((prev) => (prev === "#7D5CF5" ? "#FF7B9C" : "#7D5CF5"))} />
      <Text style={styles.note}>
        Dans la version finale, cet écran sera synchronisé avec le studio web pour prévisualiser les publications.
      </Text>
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
  note: {
    color: "#666"
  }
});

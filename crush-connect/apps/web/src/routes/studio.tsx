import { useState } from "react";
import { Card, Button } from "@crush/ui";
import designConfig from "@crush/design-config";

export function StudioScreen() {
  const [color, setColor] = useState(designConfig.theme.colors.primary);
  const [draft, setDraft] = useState(designConfig.theme);

  return (
    <div style={{ padding: "2.5rem", display: "grid", gap: "1.5rem" }}>
      <h1>Design Studio (MVP)</h1>
      <Card>
        <label style={{ display: "grid", gap: "0.75rem" }}>
          <span>Couleur primaire</span>
          <input
            type="color"
            value={color}
            onChange={(event) => {
              const next = event.target.value;
              setColor(next);
              setDraft((prev) => ({ ...prev, colors: { ...prev.colors, primary: next } }));
            }}
          />
        </label>
        <Button onClick={() => console.log("TODO: envoyer vers l’API", draft)}>Enregistrer le brouillon</Button>
      </Card>
      <Card>
        <p>Étendez cet écran pour ajouter le drag-and-drop de blocs et la publication multi-cibles.</p>
      </Card>
    </div>
  );
}

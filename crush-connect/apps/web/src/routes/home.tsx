import { Card, Button } from "@crush/ui";
import designConfig from "@crush/design-config";

export function HomeScreen() {
  const hero = designConfig.layouts.home.blocks.find((block) => block.type === "hero");
  if (!hero || typeof hero.props !== "object") {
    return <p>Personnalisez ce bloc dans le Design Studio.</p>;
  }

  return (
    <div style={{ display: "grid", gap: "2rem", padding: "4rem", background: designConfig.theme.colors.background }}>
      <Card>
        <h1 style={{ fontFamily: designConfig.theme.fonts.heading, fontSize: "2.5rem" }}>{hero.props.heading}</h1>
        <p style={{ fontFamily: designConfig.theme.fonts.body, fontSize: "1.125rem", color: designConfig.theme.colors.muted }}>
          {hero.props.subheading}
        </p>
        <div>
          <Button>{hero.props.ctaLabel ?? "Configurer"}</Button>
        </div>
      </Card>
    </div>
  );
}

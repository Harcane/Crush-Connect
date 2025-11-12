import { Card, Metric } from "@crush/ui";
import { useQuery } from "@tanstack/react-query";
import { trpc } from "../utils/trpc";

export function DashboardScreen() {
  const wellnessQuery = useQuery({
    queryKey: ["wellness", "analytics"],
    queryFn: () => trpc.wellness.analytics.query()
  });

  return (
    <div style={{ display: "grid", gap: "1.5rem", padding: "2.5rem" }}>
      <h1>Tableau de bord bien-être</h1>
      <Card>
        <Metric label="Moyenne humeur" value={wellnessQuery.data?.trend?.[0]?.mood ?? "-"} />
        <Metric label="Moyenne stress" value={wellnessQuery.data?.trend?.[0]?.stress ?? "-"} />
        <Metric label="Moyenne énergie" value={wellnessQuery.data?.trend?.[0]?.energy ?? "-"} />
      </Card>
      <Card>
        <p>Graphiques et insights arriveront ici. Configurez-les via le Design Studio.</p>
      </Card>
    </div>
  );
}

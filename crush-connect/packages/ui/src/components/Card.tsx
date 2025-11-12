import { PropsWithChildren } from "react";
import styled from "@emotion/styled";

const Wrapper = styled.div(({ theme }) => ({
  backgroundColor: theme.colors.surface,
  color: theme.colors.onSurface,
  borderRadius: theme.radii.lg,
  padding: "1.25rem",
  boxShadow: "0 12px 24px rgba(15, 15, 40, 0.08)",
  display: "flex",
  flexDirection: "column",
  gap: "0.75rem"
}));

export function Card({ children }: PropsWithChildren) {
  return <Wrapper>{children}</Wrapper>;
}

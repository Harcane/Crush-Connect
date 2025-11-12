import { ButtonHTMLAttributes } from "react";
import styled from "@emotion/styled";
import { useTheme } from "../theme";

type Variant = "primary" | "secondary" | "ghost";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
};

const Base = styled.button<{ variant: Variant }>((props) => {
  const { colors, radii } = props.theme;
  const variants = {
    primary: {
      background: colors.primary,
      color: colors.onPrimary
    },
    secondary: {
      background: colors.secondary,
      color: colors.onSecondary
    },
    ghost: {
      background: "transparent",
      color: colors.primary
    }
  } as const;

  const current = variants[props.variant];

  return {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "0.75rem 1.5rem",
    fontWeight: 600,
    borderRadius: radii.md,
    border: props.variant === "ghost" ? `1px solid ${colors.primary}` : "none",
    cursor: "pointer",
    transition: "all 0.2s ease",
    ...current,
    ":hover": {
      opacity: 0.9
    }
  };
});

export function Button({ variant = "primary", ...rest }: Props) {
  useTheme();
  return <Base variant={variant} {...rest} />;
}

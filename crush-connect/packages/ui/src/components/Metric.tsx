import styled from "@emotion/styled";

const Wrapper = styled.div(({ theme }) => ({
  display: "grid",
  gap: "0.25rem"
}));

const Label = styled.span(({ theme }) => ({
  fontSize: "0.875rem",
  color: theme.colors.muted
}));

const Value = styled.span(({ theme }) => ({
  fontSize: "1.75rem",
  fontWeight: 700,
  color: theme.colors.primary
}));

interface MetricProps {
  label: string;
  value: string | number;
}

export function Metric({ label, value }: MetricProps) {
  return (
    <Wrapper>
      <Label>{label}</Label>
      <Value>{value}</Value>
    </Wrapper>
  );
}

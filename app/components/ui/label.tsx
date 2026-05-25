import type { LabelHTMLAttributes, CSSProperties } from "react";

const baseStyle: CSSProperties = {
  display: "inline-block",
  fontSize: "0.875rem",
  fontWeight: 500,
  lineHeight: 1,
  color: "var(--foreground)",
};

export function Label({
  style,
  ...props
}: LabelHTMLAttributes<HTMLLabelElement>) {
  return <label style={{ ...baseStyle, ...style }} {...props} />;
}

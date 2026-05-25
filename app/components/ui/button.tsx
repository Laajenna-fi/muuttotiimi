import type { ButtonHTMLAttributes, CSSProperties } from "react";

const baseStyle: CSSProperties = {
  display: "inline-flex",
  height: "2.5rem",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "0.5rem",
  border: "none",
  background: "var(--primary)",
  color: "var(--primary-foreground)",
  padding: "0 1rem",
  fontSize: "0.875rem",
  fontWeight: 500,
  cursor: "pointer",
  transition: "background-color 0.2s ease",
};

export function Button({
  type = "button",
  style,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} style={{ ...baseStyle, ...style }} {...props} />;
}

import type { InputHTMLAttributes, CSSProperties } from "react";

const baseStyle: CSSProperties = {
  width: "100%",
  height: "2.5rem",
  borderRadius: "0.5rem",
  border: "1px solid var(--border)",
  background: "var(--background)",
  color: "var(--foreground)",
  padding: "0.5rem 0.75rem",
  fontSize: "0.875rem",
  outline: "none",
};

export function Input({
  style,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return <input style={{ ...baseStyle, ...style }} {...props} />;
}

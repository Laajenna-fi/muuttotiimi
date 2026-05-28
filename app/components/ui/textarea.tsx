import type { TextareaHTMLAttributes, CSSProperties } from "react";

const baseStyle: CSSProperties = {
  width: "100%",
  height: "45px",
  minHeight: "1rem",
  borderRadius: "0.5rem",
  border: "1px solid var(--border)",
  background: "var(--background)",
  color: "var(--foreground)",
  padding: "0.5rem 0.75rem",
  fontSize: "0.875rem",
  outline: "none",
  resize: "vertical",
};

export function Textarea({
  style,
  ...props
}: Readonly<TextareaHTMLAttributes<HTMLTextAreaElement>>) {
  return (
    <textarea
      style={{
        ...baseStyle,
        ...style,
        height: baseStyle.height,
        resize: "none",
      }}
      {...props}
    />
  );
}

"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
  useRef,
  useEffect,
} from "react";
import type { CSSProperties } from "react";

type AccordionContextValue = {
  value?: string;
  collapsible?: boolean;
  toggle: (nextValue: string) => void;
};

const AccordionContext = createContext<AccordionContextValue | null>(null);
const AccordionItemContext = createContext<string | null>(null);

type AccordionProps = {
  type?: "single";
  collapsible?: boolean;
  className?: string;
  children: ReactNode;
};

export function Accordion({
  type = "single",
  collapsible = false,
  className = "",
  children,
}: AccordionProps) {
  const [value, setValue] = useState<string | undefined>();

  const toggle = (nextValue: string) => {
    setValue((currentValue) => {
      if (currentValue === nextValue) {
        return collapsible ? undefined : currentValue;
      }

      return type === "single" ? nextValue : nextValue;
    });
  };

  return (
    <AccordionContext.Provider value={{ value, collapsible, toggle }}>
      <div style={{ width: "100%" }} className={className}>
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

type AccordionItemProps = {
  value: string;
  className?: string;
  children: ReactNode;
};

export function AccordionItem({
  value,
  className = "",
  children,
}: AccordionItemProps) {
  const context = useContext(AccordionContext);

  if (!context) {
    throw new Error("AccordionItem must be used within Accordion");
  }

  const open = context.value === value;

  return (
    <AccordionItemContext.Provider value={value}>
      <div
        style={{ borderBottom: "1px solid var(--border)" }}
        className={className}
        data-state={open ? "open" : "closed"}
      >
        {children}
      </div>
    </AccordionItemContext.Provider>
  );
}

type AccordionTriggerProps = {
  className?: string;
  children: ReactNode;
};

export function AccordionTrigger({
  className = "",
  children,
}: AccordionTriggerProps) {
  const context = useContext(AccordionContext);
  const itemValue = useContext(AccordionItemContext);

  if (!context || !itemValue) {
    throw new Error("AccordionTrigger must be used within AccordionItem");
  }

  const open = context.value === itemValue;

  return (
    <button
      type="button"
      aria-expanded={open}
      onClick={() => context.toggle(itemValue)}
      style={{
        width: "100%",
        padding: "1rem 0",
        border: "none",
        background: "transparent",
        color: "var(--foreground)",
        font: "inherit",
        textAlign: "left",
        cursor: "pointer",
        fontWeight: 500,
      }}
      className={className}
    >
      {children}
    </button>
  );
}

type AccordionContentProps = {
  className?: string;
  children: ReactNode;
};

export function AccordionContent({
  className = "",
  children,
}: AccordionContentProps) {
  const context = useContext(AccordionContext);
  const itemValue = useContext(AccordionItemContext);

  if (!context || !itemValue) {
    throw new Error("AccordionContent must be used within AccordionItem");
  }

  const open = context.value === itemValue;

  return (
    <div
      aria-hidden={!open}
      style={{
        display: "grid",
        gridTemplateRows: open ? "1fr" : "0fr",
        transition: "grid-template-rows 220ms ease",
      }}
      className={className}
    >
      <div
        style={{
          overflow: "hidden",
          paddingBottom: open ? "1rem" : "0",
          color: "var(--muted-foreground)",
          fontSize: "0.875rem",
          lineHeight: 1.6,
          opacity: open ? 1 : 0,
          transition: "opacity 180ms ease, padding-bottom 220ms ease",
        }}
      >
        {children}
      </div>
    </div>
  );
}

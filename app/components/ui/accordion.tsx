"use client";

import { createContext, useContext, useState, type ReactNode, useRef, useEffect } from "react";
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
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Ensure a stable starting height
    if (open) {
      // From 0 -> measured height -> auto
      el.style.display = "block";
      const full = el.scrollHeight;
      el.style.height = "0px";
      // trigger layout
      // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      el.getBoundingClientRect();
      el.style.transition = "height 240ms ease";
      el.style.height = `${full}px`;
      const onEnd = () => {
        el.style.height = "auto";
        el.removeEventListener("transitionend", onEnd);
      };
      el.addEventListener("transitionend", onEnd);
    } else {
      // From current (auto) -> measured -> 0
      const full = el.scrollHeight;
      el.style.height = `${full}px`;
      // trigger layout
      // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      el.getBoundingClientRect();
      el.style.transition = "height 240ms ease";
      el.style.height = `0px`;
      const onEnd = () => {
        el.style.display = "none";
        el.removeEventListener("transitionend", onEnd);
      };
      el.addEventListener("transitionend", onEnd);
    }
  }, [open]);

  return (
    <div
      ref={ref}
      aria-hidden={!open}
      style={{
        overflow: "hidden",
        height: open ? "auto" : "0px",
        paddingBottom: open ? "1rem" : "0",
        color: "var(--muted-foreground)",
        fontSize: "0.875rem",
      }}
      className={className}
    >
      {children}
    </div>
  );
}

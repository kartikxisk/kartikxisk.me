"use client";
import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  label: string;
  value: string;
  options: { id: string; label: string }[];
  onChange: (id: string) => void;
}

/** A lit window inside the sentence. Opens a list, works by mouse, touch and keyboard. */
export const Picker = ({ label, value, options, onChange }: Props) => {
  const id = useId();
  const rootRef = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const selected = Math.max(0, options.findIndex((o) => o.id === value));
  const single = options.length < 2;

  useEffect(() => {
    if (!open) return;
    const close = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  const show = () => {
    setActive(selected);
    setOpen(true);
  };
  const pick = (index: number) => {
    setOpen(false);
    if (index !== selected) onChange(options[index].id);
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const { key } = event;
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(key)) {
        event.preventDefault();
        show();
      }
      return;
    }
    if (key === "Tab") return setOpen(false);
    const last = options.length - 1;
    const moves: Record<string, () => void> = {
      ArrowDown: () => setActive((i) => Math.min(last, i + 1)),
      ArrowUp: () => setActive((i) => Math.max(0, i - 1)),
      Home: () => setActive(0),
      End: () => setActive(last),
      Enter: () => pick(active),
      " ": () => pick(active),
      Escape: () => setOpen(false),
    };
    if (moves[key]) {
      event.preventDefault();
      moves[key]();
    }
  };

  const chip = "inline-flex items-center gap-[0.22em] rounded-lg bg-lamp px-[0.24em] pb-[0.05em] text-left leading-[1.12] text-lamp-ink";

  // One answer only, so there is nothing to open.
  if (single) return <span className={chip}>{options[0].label}</span>;

  return (
    <span ref={rootRef} className="relative inline-block">
      <button
        type="button"
        role="combobox"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        className={cn(chip, "transition-colors duration-150 ease-settle hover:bg-[#f7c47d] focus-visible:outline-chalk")}
      >
        {options[selected].label}
        <ChevronDown aria-hidden strokeWidth={2} className="mt-[0.1em] size-[0.42em] min-w-4 shrink-0" />
      </button>

      <ul
        id={`${id}-list`}
        role="listbox"
        aria-label={label}
        hidden={!open}
        className="rise absolute left-0 top-full z-30 mt-2 w-max min-w-full max-w-[calc(100vw-40px)] rounded-xl border border-chalk/10 bg-night-2 p-1 font-sans text-base tracking-normal text-chalk shadow-[0_16px_48px_rgb(0_0_0/0.5)]"
      >
        {options.map((option, i) => (
          <li
            key={option.id}
            id={`${id}-${i}`}
            role="option"
            aria-selected={i === selected}
            onPointerMove={() => setActive(i)}
            onClick={() => pick(i)}
            className={cn(
              "flex h-11 cursor-pointer items-center justify-between gap-8 rounded-lg px-3 font-normal",
              i === active && "bg-night-3"
            )}
          >
            {option.label}
            <Check aria-hidden strokeWidth={1.5} className={cn("size-4 text-lamp", i !== selected && "invisible")} />
          </li>
        ))}
      </ul>
    </span>
  );
};

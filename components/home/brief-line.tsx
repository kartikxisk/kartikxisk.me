"use client";
import { kinds } from "@/lib/data/brief";
import { useBrief } from "./brief-context";
import { Picker } from "./picker";

/** "I need a [wholesale store] that [takes bulk quotes]" */
export const BriefLine = ({ className }: { className?: string }) => {
  const { kind, need, chooseKind, chooseNeed } = useBrief();
  return (
    <div role="group" aria-label="Your brief" className={className}>
      <span className="block">
        I need {kind.article} <Picker label="What you need" value={kind.id} options={kinds} onChange={chooseKind} />
      </span>
      <span className="block">
        that <Picker key={kind.id} label="What it should do" value={need.id} options={kind.needs} onChange={chooseNeed} />
      </span>
    </div>
  );
};

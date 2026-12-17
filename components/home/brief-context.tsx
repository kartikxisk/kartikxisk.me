"use client";
import { createContext, useContext, useMemo, useState } from "react";
import { briefSentence, kinds, type Kind, type Need } from "@/lib/data/brief";
import { projectById, type Project } from "@/lib/data/projects";

interface Brief {
  kind: Kind;
  need: Need;
  project: Project;
  sentence: string;
  chooseKind: (id: string) => void;
  chooseNeed: (id: string) => void;
}

const BriefContext = createContext<Brief | null>(null);

/** One brief, shared by the sentence at the top and the form at the bottom. */
export const BriefProvider = ({ children }: { children: React.ReactNode }) => {
  const [choice, setChoice] = useState({ kind: kinds[0].id, need: kinds[0].needs[0].id });

  const value = useMemo(() => {
    const kind = kinds.find((k) => k.id === choice.kind) ?? kinds[0];
    const need = kind.needs.find((n) => n.id === choice.need) ?? kind.needs[0];
    return {
      kind,
      need,
      project: projectById[need.project],
      sentence: briefSentence(kind, need),
      chooseKind: (id: string) => setChoice({ kind: id, need: "" }),
      chooseNeed: (id: string) => setChoice({ kind: kind.id, need: id }),
    };
  }, [choice]);

  return <BriefContext.Provider value={value}>{children}</BriefContext.Provider>;
};

export const useBrief = () => {
  const brief = useContext(BriefContext);
  if (!brief) throw new Error("useBrief needs a BriefProvider above it");
  return brief;
};

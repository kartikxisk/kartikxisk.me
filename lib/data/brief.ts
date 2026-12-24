/** The sentence on the home page: "I need a [kind] that [need]". Each need points at real work. */
export interface Need {
  id: string;
  label: string;
  project: string;
}

export interface Kind {
  id: string;
  article: "a" | "an";
  label: string;
  needs: Need[];
}

export const kinds: Kind[] = [
  {
    id: "store",
    article: "a",
    label: "wholesale store",
    needs: [
      { id: "quotes", label: "takes bulk quotes", project: "crysta" },
      { id: "payments", label: "takes online payments", project: "crysta" },
    ],
  },
  {
    id: "website",
    article: "a",
    label: "business website",
    needs: [
      { id: "enquiries", label: "brings in enquiries", project: "vmd" },
      { id: "languages", label: "works in two languages", project: "vedang" },
      { id: "video", label: "shows work in video", project: "lastclicks" },
      { id: "bookings", label: "takes booking requests", project: "sudoedits" },
    ],
  },
  {
    id: "dashboard",
    article: "an",
    label: "internal dashboard",
    needs: [
      { id: "roles", label: "limits who sees what", project: "evaluation" },
      { id: "reports", label: "exports clean reports", project: "console" },
      { id: "costs", label: "compares running costs", project: "tkexcel" },
    ],
  },
  {
    id: "learning",
    article: "a",
    label: "learning platform",
    needs: [
      { id: "progress", label: "tracks every learner", project: "lms" },
      { id: "exams", label: "runs supervised exams", project: "exams" },
      { id: "shape", label: "adapts to each client", project: "lmsv2" },
      { id: "security", label: "trains staff on security", project: "alerisk" },
      { id: "sell", label: "sells courses to learners", project: "cyberyami" },
    ],
  },
  {
    id: "directory",
    article: "a",
    label: "public directory",
    needs: [{ id: "search", label: "people can search", project: "groupsgyani" }],
  },
  {
    id: "map",
    article: "a",
    label: "3D map",
    needs: [{ id: "browser", label: "runs in a browser", project: "delhiverse" }],
  },
];

export const briefSentence = (kind: Kind, need: Need) => `I need ${kind.article} ${kind.label} that ${need.label}`;

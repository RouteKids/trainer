export type CalloutTone = "important" | "warning" | "remember" | "wow";

export type Block =
  | { kind: "text"; text: string; title?: string }
  | { kind: "list"; items: string[]; ordered?: boolean; title?: string }
  | { kind: "steps"; items: { title: string; text: string }[]; title?: string }
  | { kind: "prompt"; title?: string; text: string }
  | { kind: "callout"; tone: CalloutTone; title?: string; text: string }
  | { kind: "compare"; title?: string; good: string; bad: string }
  | { kind: "table"; title?: string; head: string[]; rows: string[][] }
  | { kind: "code"; title?: string; text: string }
  | { kind: "img"; src: string; alt: string; caption?: string }
  | { kind: "os"; mac: Block[]; win: Block[] };

export type QuizQuestion = {
  q: string;
  options: string[];
  answer: number;
  explain: string;
};

export type Lesson = {
  id: string;
  title: string;
  goal: string;
  minutes: number;
  gekkom?: string;
  blocks: Block[];
  practice: string[];
  quiz?: QuizQuestion[];
  trouble?: string[];
};

export type Module = {
  id: string;
  title: string;
  summary: string;
  gekkom: string;
  lessons: Lesson[];
};

import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  Check,
  ClipboardCheck,
  RotateCcw,
  Share2,
  Sparkles,
  Trophy,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

type ExamScope = "central" | "state";
type Answer = "A" | "B" | "C" | "D" | "E";
type Step = 1 | 2 | 3;

type ExamConfig = {
  id: string;
  name: string;
  shortName: string;
  questions: number;
  marksPerQuestion: number;
  negativeMarks: number;
  threshold: number;
  shifts: string[];
  description: string;
};

const CENTRAL_EXAMS: ExamConfig[] = [
  {
    id: "ssc-cgl",
    name: "SSC CGL",
    shortName: "SSC CGL",
    questions: 100,
    marksPerQuestion: 2,
    negativeMarks: 0.5,
    threshold: 35,
    shifts: ["Shift 1", "Shift 2", "Shift 3"],
    description: "Combined Graduate Level",
  },
  {
    id: "ssc-chsl",
    name: "SSC CHSL",
    shortName: "SSC CHSL",
    questions: 100,
    marksPerQuestion: 2,
    negativeMarks: 0.5,
    threshold: 35,
    shifts: ["Shift 1", "Shift 2"],
    description: "Combined Higher Secondary Level",
  },
  {
    id: "rrb-ntpc",
    name: "RRB NTPC",
    shortName: "RRB NTPC",
    questions: 100,
    marksPerQuestion: 1,
    negativeMarks: 0.33,
    threshold: 40,
    shifts: ["Shift 1", "Shift 2", "Shift 3"],
    description: "Railway recruitment examination",
  },
  {
    id: "upsc-cse",
    name: "UPSC Civil Services Prelims",
    shortName: "UPSC Prelims",
    questions: 100,
    marksPerQuestion: 2,
    negativeMarks: 0.66,
    threshold: 33,
    shifts: ["Single shift"],
    description: "General Studies Paper I",
  },
];

const STATE_EXAMS: Record<string, ExamConfig[]> = {
  Rajasthan: [
    {
      id: "rajasthan-cet",
      name: "Rajasthan CET (Senior Secondary)",
      shortName: "Rajasthan CET",
      questions: 120,
      marksPerQuestion: 2,
      negativeMarks: 0.67,
      threshold: 40,
      shifts: ["Shift 1", "Shift 2", "Shift 3", "Shift 4"],
      description: "Common Eligibility Test",
    },
    {
      id: "reet",
      name: "REET",
      shortName: "REET",
      questions: 150,
      marksPerQuestion: 1,
      negativeMarks: 0,
      threshold: 60,
      shifts: ["Shift 1", "Shift 2"],
      description: "Teacher eligibility examination",
    },
  ],
  Maharashtra: [
    {
      id: "mpsc-state-services",
      name: "MPSC State Services",
      shortName: "MPSC State Services",
      questions: 100,
      marksPerQuestion: 2,
      negativeMarks: 0.5,
      threshold: 40,
      shifts: ["Single shift"],
      description: "Maharashtra Public Service Commission",
    },
  ],
  UttarPradesh: [
    {
      id: "uppsc-pcs",
      name: "UPPSC PCS Prelims",
      shortName: "UPPSC PCS",
      questions: 150,
      marksPerQuestion: 1,
      negativeMarks: 0.33,
      threshold: 40,
      shifts: ["Single shift"],
      description: "Provincial Civil Services",
    },
  ],
  Bihar: [
    {
      id: "bpsc-cce",
      name: "BPSC Combined Competitive Exam",
      shortName: "BPSC CCE",
      questions: 150,
      marksPerQuestion: 1,
      negativeMarks: 0.25,
      threshold: 40,
      shifts: ["Single shift"],
      description: "Combined competitive examination",
    },
  ],
  WestBengal: [
    {
      id: "wbcs-prelims",
      name: "WBCS Preliminary",
      shortName: "WBCS",
      questions: 200,
      marksPerQuestion: 1,
      negativeMarks: 0.33,
      threshold: 40,
      shifts: ["Single shift"],
      description: "West Bengal Civil Service",
    },
  ],
};

const STATES = [
  { value: "Rajasthan", label: "Rajasthan" },
  { value: "Maharashtra", label: "Maharashtra" },
  { value: "UttarPradesh", label: "Uttar Pradesh" },
  { value: "Bihar", label: "Bihar" },
  { value: "WestBengal", label: "West Bengal" },
];

const CATEGORIES = ["General", "EWS", "OBC", "SC", "ST"] as const;
const ANSWERS: Answer[] = ["A", "B", "C", "D", "E"];

function buildAnswerKey(total: number, seed: number): Answer[] {
  return Array.from({ length: total }, (_, index) => ANSWERS[(index * 7 + seed) % 4] ?? "A");
}

function formatMarks(value: number) {
  return Number.isInteger(value) ? value.toString() : value.toFixed(2);
}

function StepIndicator({ step }: { step: Step }) {
  const steps = [
    { number: 1, label: "Exam details" },
    { number: 2, label: "Your answers" },
    { number: 3, label: "Score review" },
  ];

  return (
    <ol className="grid gap-2 sm:grid-cols-3" aria-label="Calculator progress">
      {steps.map((item) => {
        const complete = item.number < step;
        const active = item.number === step;
        return (
          <li
            key={item.number}
            className={cn(
              "flex items-center gap-3 rounded-xl border px-3 py-3 text-sm font-semibold transition-colors",
              active
                ? "border-primary bg-primary text-primary-foreground"
                : complete
                  ? "border-success/30 bg-success-soft text-success"
                  : "border-border bg-card text-muted-foreground",
            )}
          >
            <span
              className={cn(
                "flex size-7 shrink-0 items-center justify-center rounded-full text-xs",
                active
                  ? "bg-primary-foreground/20"
                  : complete
                    ? "bg-success text-primary-foreground"
                    : "bg-muted text-muted-foreground",
              )}
            >
              {complete ? <Check className="size-4" /> : item.number}
            </span>
            {item.label}
          </li>
        );
      })}
    </ol>
  );
}

function FieldLabel({ children }: { children: string }) {
  return <span className="mb-2 block text-sm font-semibold text-foreground">{children}</span>;
}

function ExamSelection({
  scope,
  state,
  exam,
  category,
  onScope,
  onState,
  onExam,
  onCategory,
  onContinue,
}: {
  scope: ExamScope;
  state: string;
  exam: ExamConfig | null;
  category: (typeof CATEGORIES)[number];
  onScope: (value: ExamScope) => void;
  onState: (value: string) => void;
  onExam: (value: string) => void;
  onCategory: (value: (typeof CATEGORIES)[number]) => void;
  onContinue: () => void;
}) {
  const exams = scope === "central" ? CENTRAL_EXAMS : STATE_EXAMS[state] ?? [];
  const canContinue = Boolean(exam && (scope === "central" || state));

  return (
    <section className="overflow-hidden rounded-3xl border border-border bg-card shadow-card">
      <div className="border-b border-border bg-slate-950 px-5 py-8 text-white sm:px-8">
        <div className="flex items-center gap-3 text-sm font-semibold text-cyan-300">
          <span className="flex size-9 items-center justify-center rounded-xl bg-white/10">
            <ClipboardCheck className="size-5" />
          </span>
          Start with your exam
        </div>
        <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">Set up your scorecard</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
          Pick the exam type and paper. The calculator will show only the options and marking rules that match your choice.
        </p>
      </div>

      <div className="space-y-8 p-5 sm:p-8">
        <div>
          <FieldLabel>Where is your exam conducted?</FieldLabel>
          <div className="grid gap-3 sm:grid-cols-2">
            {([
              { id: "central", title: "Central exam", detail: "SSC, Railway, UPSC and more" },
              { id: "state", title: "State exam", detail: "Choose your state and exam" },
            ] as const).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onScope(item.id)}
                className={cn(
                  "rounded-2xl border p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  scope === item.id
                    ? "border-primary bg-accent shadow-sm"
                    : "border-border bg-background hover:border-primary/50 hover:bg-accent/50",
                )}
                aria-pressed={scope === item.id}
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="text-base font-bold text-foreground">{item.title}</span>
                  <span
                    className={cn(
                      "flex size-5 items-center justify-center rounded-full border",
                      scope === item.id ? "border-primary bg-primary text-primary-foreground" : "border-input",
                    )}
                  >
                    {scope === item.id && <Check className="size-3.5" />}
                  </span>
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">{item.detail}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {scope === "state" && (
            <div>
              <FieldLabel>Choose your state</FieldLabel>
              <Select value={state} onValueChange={onState}>
                <SelectTrigger className="h-12 rounded-xl bg-background px-4">
                  <SelectValue placeholder="Select state" />
                </SelectTrigger>
                <SelectContent>
                  {STATES.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
          <div className={scope === "central" ? "md:col-span-2" : ""}>
            <FieldLabel>Choose your exam</FieldLabel>
            <Select value={exam?.id ?? ""} onValueChange={onExam} disabled={scope === "state" && !state}>
              <SelectTrigger className="h-12 rounded-xl bg-background px-4">
                <SelectValue placeholder={scope === "state" && !state ? "Select a state first" : "Select exam"} />
              </SelectTrigger>
              <SelectContent>
                {exams.map((item) => (
                  <SelectItem key={item.id} value={item.id}>
                    {item.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {exam && <p className="mt-2 text-xs text-muted-foreground">{exam.description}</p>}
          </div>
        </div>

        <div>
          <FieldLabel>Your category</FieldLabel>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => onCategory(item)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                  category === item
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-muted-foreground hover:border-primary hover:text-primary",
                )}
                aria-pressed={category === item}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-start gap-3 rounded-2xl border border-warning/30 bg-warning-soft p-4 text-sm text-warning">
          <Sparkles className="mt-0.5 size-4 shrink-0" />
          <p>Choose the paper shown on your admit card. This is an independent estimate; the official result remains final.</p>
        </div>

        <Button type="button" size="lg" className="h-12 w-full rounded-xl" disabled={!canContinue} onClick={onContinue}>
          Continue to answer sheet <ArrowRight className="size-4" />
        </Button>
      </div>
    </section>
  );
}

function AnswerSheet({
  exam,
  answers,
  rollNumber,
  shift,
  onAnswer,
  onRollNumber,
  onShift,
  onBack,
  onCalculate,
}: {
  exam: ExamConfig;
  answers: (Answer | null)[];
  rollNumber: string;
  shift: string;
  onAnswer: (index: number, answer: Answer) => void;
  onRollNumber: (value: string) => void;
  onShift: (value: string) => void;
  onBack: () => void;
  onCalculate: () => void;
}) {
  const answered = answers.filter(Boolean).length;
  const groups = Array.from({ length: Math.ceil(exam.questions / 10) }, (_, index) => index);

  return (
    <section className="space-y-5">
      <div className="rounded-3xl border border-border bg-card p-5 shadow-card sm:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold text-primary">{exam.shortName}</p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-foreground">Enter your marked answers</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Choose the option you marked for each question. Use E for not attempted when your paper supports it.
            </p>
          </div>
          <div className="rounded-2xl bg-accent px-4 py-3 text-sm text-accent-foreground">
            <span className="font-bold text-primary">{answered}</span> / {exam.questions} answered
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <label>
            <span className="mb-2 block text-sm font-semibold text-foreground">Roll number (optional)</span>
            <input
              value={rollNumber}
              onChange={(event) => onRollNumber(event.target.value.replace(/[^0-9a-zA-Z-]/g, "").slice(0, 18))}
              placeholder="Example: 2604718"
              className="h-12 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/20"
            />
          </label>
          <div>
            <FieldLabel>{exam.shifts.length > 1 ? "Exam shift" : "Paper schedule"}</FieldLabel>
            {exam.shifts.length > 1 ? (
              <Select value={shift} onValueChange={onShift}>
                <SelectTrigger className="h-12 rounded-xl bg-background px-4">
                  <SelectValue placeholder="Select shift" />
                </SelectTrigger>
                <SelectContent>
                  {exam.shifts.map((item) => (
                    <SelectItem key={item} value={item}>
                      {item}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : (
              <div className="flex h-12 items-center rounded-xl border border-border bg-muted px-4 text-sm font-semibold text-foreground">
                Single shift
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-border bg-card p-4 shadow-card sm:p-6">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-bold text-foreground">Answer grid</h3>
            <p className="text-sm text-muted-foreground">Tap an option to mark or change your answer.</p>
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-2 self-start text-sm font-semibold text-primary hover:underline"
            onClick={() => answers.forEach((_, index) => onAnswer(index, "E"))}
          >
            <RotateCcw className="size-4" /> Mark all E
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {groups.map((group) => {
            const start = group * 10;
            const end = Math.min(start + 10, exam.questions);
            return (
              <div key={group} className="rounded-2xl border border-border bg-background p-3">
                <div className="mb-2 flex items-center justify-between px-1 text-xs font-bold uppercase tracking-wide text-muted-foreground">
                  <span>Questions {start + 1}–{end}</span>
                  <span className="text-success">{answers.slice(start, end).filter(Boolean).length}/10</span>
                </div>
                <div className="space-y-1">
                  {Array.from({ length: end - start }, (_, offset) => start + offset).map((index) => (
                    <div key={index} className="flex items-center gap-2 rounded-lg px-1 py-2 hover:bg-card">
                      <span className="w-7 text-center text-xs font-bold text-foreground">{index + 1}</span>
                      <div className="grid flex-1 grid-cols-5 gap-1">
                        {ANSWERS.map((answer) => (
                          <button
                            key={answer}
                            type="button"
                            onClick={() => onAnswer(index, answer)}
                            aria-label={`Question ${index + 1}, answer ${answer}`}
                            aria-pressed={answers[index] === answer}
                            className={cn(
                              "flex h-8 items-center justify-center rounded-md border text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring",
                              answers[index] === answer
                                ? answer === "E"
                                  ? "border-slate-500 bg-slate-600 text-white"
                                  : "border-primary bg-primary text-primary-foreground"
                                : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-primary",
                            )}
                          >
                            {answer}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
          <Button type="button" variant="outline" size="lg" className="rounded-xl" onClick={onBack}>
            <ArrowLeft className="size-4" /> Change exam
          </Button>
          <Button type="button" size="lg" className="rounded-xl" onClick={onCalculate} disabled={answered === 0}>
            Calculate my score <Calculator className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}

function ScoreReview({
  exam,
  category,
  shift,
  rollNumber,
  answers,
  answerKey,
  onBack,
  onRestart,
}: {
  exam: ExamConfig;
  category: (typeof CATEGORIES)[number];
  shift: string;
  rollNumber: string;
  answers: (Answer | null)[];
  answerKey: Answer[];
  onBack: () => void;
  onRestart: () => void;
}) {
  const stats = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let skipped = 0;
    answers.forEach((answer, index) => {
      if (!answer || answer === "E") skipped += 1;
      else if (answer === answerKey[index]) correct += 1;
      else wrong += 1;
    });
    const score = correct * exam.marksPerQuestion - wrong * exam.negativeMarks;
    const maxMarks = exam.questions * exam.marksPerQuestion;
    const percent = Math.max(0, (score / maxMarks) * 100);
    return { correct, wrong, skipped, score, maxMarks, percent };
  }, [answers, answerKey, exam]);

  const qualified = stats.percent >= exam.threshold;
  const share = async () => {
    const text = `${exam.shortName}: ${formatMarks(stats.score)} / ${stats.maxMarks} (${formatMarks(stats.percent)}%)`;
    if (typeof navigator !== "undefined" && navigator.share) {
      await navigator.share({ title: `${exam.shortName} scorecard`, text });
    } else if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(text);
    }
  };

  return (
    <section className="space-y-5">
      <div
        className={cn(
          "overflow-hidden rounded-3xl border p-5 text-white shadow-card sm:p-8",
          qualified ? "border-emerald-500/30 bg-emerald-700" : "border-rose-500/30 bg-rose-700",
        )}
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-white/75">{exam.shortName} · {shift}</p>
            <p className="mt-1 text-sm text-white/75">{rollNumber ? `Roll number ${rollNumber}` : "Practice scorecard"}</p>
            <div className="mt-6 flex items-end gap-2">
              <span className="text-5xl font-bold tracking-tight">{formatMarks(stats.score)}</span>
              <span className="pb-1 text-lg text-white/75">/ {stats.maxMarks}</span>
            </div>
            <div className="mt-5 flex items-center gap-2 text-lg font-bold">
              {qualified ? <Trophy className="size-5" /> : <span aria-hidden="true">!</span>}
              {qualified ? "Likely qualified" : "Below the qualifying mark"}
            </div>
            <p className="mt-1 text-sm text-white/75">
              {formatMarks(stats.percent)}% score · {exam.threshold}% qualifying benchmark for {category}
            </p>
          </div>
          <span className="flex size-14 items-center justify-center rounded-2xl bg-white/15">
            {qualified ? <Trophy className="size-7" /> : <Calculator className="size-7" />}
          </span>
        </div>
        <div className="mt-7 h-3 overflow-hidden rounded-full bg-black/20">
          <div className="h-full rounded-full bg-white transition-all" style={{ width: `${Math.min(100, Math.max(0, stats.percent))}%` }} />
        </div>
        <p className="mt-2 text-xs text-white/75">This is an estimate based on the answers entered here.</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { label: "Correct", value: stats.correct, tone: "text-success" },
          { label: "Wrong", value: stats.wrong, tone: "text-destructive" },
          { label: "Not attempted", value: stats.skipped, tone: "text-muted-foreground" },
        ].map((item) => (
          <div key={item.label} className="rounded-2xl border border-border bg-card p-5 text-center shadow-card">
            <p className={cn("text-3xl font-bold", item.tone)}>{item.value}</p>
            <p className="mt-1 text-sm text-muted-foreground">{item.label}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button type="button" className="h-12 flex-1 rounded-xl bg-amber-400 text-slate-950 hover:bg-amber-300" onClick={() => void share()}>
          <Share2 className="size-4" /> Share score
        </Button>
        <Button type="button" variant="outline" className="h-12 flex-1 rounded-xl" onClick={() => window.print()}>
          Print scorecard
        </Button>
      </div>

      <div className="rounded-3xl border border-border bg-card p-5 shadow-card sm:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-xl font-bold text-foreground">Answer review</h3>
            <p className="mt-1 text-sm text-muted-foreground">Compare every marked option with the sample answer key.</p>
          </div>
          <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-primary">{exam.questions} questions</span>
        </div>
        <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {answerKey.map((correctAnswer, index) => {
            const givenAnswer = answers[index];
            const isCorrect = givenAnswer === correctAnswer;
            return (
              <div
                key={index}
                className={cn(
                  "flex items-center justify-between rounded-xl border px-3 py-2 text-sm",
                  isCorrect ? "border-success/25 bg-success-soft" : "border-destructive/20 bg-destructive/5",
                )}
              >
                <span className="font-semibold text-foreground">Q{index + 1}</span>
                <span className="text-muted-foreground">{givenAnswer ?? "—"} →</span>
                <span className="font-bold text-foreground">{correctAnswer}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
        <Button type="button" variant="outline" className="rounded-xl" onClick={onBack}>
          <ArrowLeft className="size-4" /> Edit answers
        </Button>
        <Button type="button" variant="ghost" className="rounded-xl text-primary" onClick={onRestart}>
          <RotateCcw className="size-4" /> Start another calculation
        </Button>
      </div>
    </section>
  );
}

export function MarksCalculator() {
  const [step, setStep] = useState<Step>(1);
  const [scope, setScope] = useState<ExamScope>("central");
  const [state, setState] = useState("");
  const [examId, setExamId] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("General");
  const [rollNumber, setRollNumber] = useState("");
  const [shift, setShift] = useState("");
  const [answers, setAnswers] = useState<(Answer | null)[]>([]);

  const exams = scope === "central" ? CENTRAL_EXAMS : STATE_EXAMS[state] ?? [];
  const exam = exams.find((item) => item.id === examId) ?? null;
  const answerKey = useMemo(() => (exam ? buildAnswerKey(exam.questions, exam.id.length) : []), [exam]);

  function changeScope(value: ExamScope) {
    setScope(value);
    setState("");
    setExamId("");
    setShift("");
  }

  function changeState(value: string) {
    setState(value);
    setExamId("");
    setShift("");
  }

  function changeExam(value: string) {
    const nextExam = exams.find((item) => item.id === value);
    setExamId(value);
    setShift(nextExam?.shifts[0] ?? "");
  }

  function continueToAnswers() {
    if (!exam) return;
    setAnswers(Array.from({ length: exam.questions }, () => null));
    setStep(2);
  }

  function updateAnswer(index: number, answer: Answer) {
    setAnswers((current) => current.map((item, itemIndex) => (itemIndex === index ? answer : item)));
  }

  function restart() {
    setStep(1);
    setScope("central");
    setState("");
    setExamId("");
    setCategory("General");
    setRollNumber("");
    setShift("");
    setAnswers([]);
  }

  return (
    <main className="page-enter flex-1 bg-slate-50/70 px-4 pb-16 pt-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-800">
              <Calculator className="size-3.5" /> Free score tool
            </div>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">Marks calculator for every exam</h1>
            <p className="mt-3 text-base leading-7 text-slate-600 sm:text-lg">
              Choose your exam, enter your answers, and get a clear estimate with the marking scheme that applies to your paper.
            </p>
          </div>
          <div className="hidden items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 text-sm text-muted-foreground shadow-card lg:flex">
            <span className="flex size-9 items-center justify-center rounded-xl bg-success-soft text-success"><Check className="size-4" /></span>
            No login required
          </div>
        </div>

        <StepIndicator step={step} />

        <div className="mt-6">
          {step === 1 && (
            <ExamSelection
              scope={scope}
              state={state}
              exam={exam}
              category={category}
              onScope={changeScope}
              onState={changeState}
              onExam={changeExam}
              onCategory={setCategory}
              onContinue={continueToAnswers}
            />
          )}
          {step === 2 && exam && (
            <AnswerSheet
              exam={exam}
              answers={answers}
              rollNumber={rollNumber}
              shift={shift}
              onAnswer={updateAnswer}
              onRollNumber={setRollNumber}
              onShift={setShift}
              onBack={() => setStep(1)}
              onCalculate={() => setStep(3)}
            />
          )}
          {step === 3 && exam && (
            <ScoreReview
              exam={exam}
              category={category}
              shift={shift}
              rollNumber={rollNumber}
              answers={answers}
              answerKey={answerKey}
              onBack={() => setStep(2)}
              onRestart={restart}
            />
          )}
        </div>

        <section className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            { title: "Pick the right paper", detail: "Central and state exams have separate options." },
            { title: "Use the real marking scheme", detail: "Positive and negative marks are shown before you begin." },
            { title: "Review before you share", detail: "See every answer, the key, and your score together." },
          ].map((item, index) => (
            <div key={item.title} className="rounded-2xl border border-border bg-card p-5 shadow-card">
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-primary">0{index + 1}</span>
              <h2 className="mt-3 font-bold text-foreground">{item.title}</h2>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">{item.detail}</p>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}

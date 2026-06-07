import { useState, useEffect, useRef, useCallback } from "react";
import { QuizPair } from "@/types/app";

interface QuizPanelProps {
  quizPairs: QuizPair[];
}

type Phase = "question" | "countdown" | "answer";

const DELAY_OPTIONS = [5, 10, 15, 20, 30] as const;
type DelayOption = (typeof DELAY_OPTIONS)[number];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function QuizPanel({ quizPairs }: QuizPanelProps) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("question");
  const [countdown, setCountdown] = useState<number>(5);
  const [delay, setDelay] = useState<DelayOption>(5);
  const [visible, setVisible] = useState(true);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [pairs, setPairs] = useState<QuizPair[]>(() => shuffle(quizPairs));

  // Re-shuffle when quizPairs list changes
  useEffect(() => {
    setPairs(shuffle(quizPairs));
    setIndex(0);
    setPhase("question");
    setVisible(true);
  }, [quizPairs.length]); // eslint-disable-line react-hooks/exhaustive-deps

  const clearTimers = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  }, []);

  const startCountdown = useCallback(
    (seconds: number) => {
      setPhase("countdown");
      setCountdown(seconds);
      let remaining = seconds;
      timerRef.current = setInterval(() => {
        remaining -= 1;
        setCountdown(remaining);
        if (remaining <= 0) {
          clearInterval(timerRef.current!);
          setVisible(false);
          timeoutRef.current = setTimeout(() => {
            setPhase("answer");
            setVisible(true);
          }, 350);
        }
      }, 1000);
    },
    []
  );

  const goToNext = useCallback(
    (currentDelay: number) => {
      clearTimers();
      setVisible(false);
      timeoutRef.current = setTimeout(() => {
        setIndex((prev) => (prev + 1) % pairs.length);
        setPhase("question");
        setCountdown(currentDelay);
        setVisible(true);
      }, 350);
    },
    [clearTimers, pairs.length]
  );

  // When phase is "question", show for 1.5s then start countdown
  useEffect(() => {
    if (phase !== "question" || pairs.length === 0) return;
    clearTimers();
    timeoutRef.current = setTimeout(() => {
      startCountdown(delay);
    }, 1500);
    return clearTimers;
  }, [index, phase, delay]); // eslint-disable-line react-hooks/exhaustive-deps

  // After answer is shown, auto-advance after 4s
  useEffect(() => {
    if (phase !== "answer" || pairs.length === 0) return;
    clearTimers();
    timeoutRef.current = setTimeout(() => {
      goToNext(delay);
    }, 4000);
    return clearTimers;
  }, [phase, delay]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleDelayChange = (newDelay: DelayOption) => {
    setDelay(newDelay);
    if (phase === "countdown") {
      clearTimers();
      startCountdown(newDelay);
    }
  };

  if (pairs.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center h-full select-none"
        style={{ backgroundColor: "#1A1A1A" }}
      >
        <p
          className="text-center px-8"
          style={{
            fontFamily: "'Bricolage Grotesque', sans-serif",
            fontSize: "clamp(1.5rem, 4vw, 3rem)",
            fontWeight: 700,
            color: "rgba(255,255,255,0.35)",
            lineHeight: 1.2,
          }}
        >
          No quiz questions yet.
          <br />
          <span style={{ fontSize: "clamp(1rem, 2.5vw, 1.75rem)", fontWeight: 600 }}>
            Add Q&amp;A pairs via Remind → Quiz tab.
          </span>
        </p>
      </div>
    );
  }

  const pair = pairs[index];

  return (
    <div
      className="relative flex flex-col items-center justify-center h-full w-full select-none overflow-hidden"
      style={{ backgroundColor: phase === "answer" ? "#FFE600" : "#1A1A1A" }}
    >
      {/* Content */}
      <div
        className="flex flex-col items-center justify-center w-full px-8 md:px-16 text-center"
        style={{
          opacity: visible ? 1 : 0,
          transition: "opacity 0.35s ease-in-out",
          gap: "clamp(12px, 2.5vw, 28px)",
        }}
      >
        {/* Label */}
        <p
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(0.65rem, 1.2vw, 1rem)",
            fontWeight: 800,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            margin: 0,
            color:
              phase === "answer"
                ? "rgba(26,26,26,0.6)"
                : phase === "countdown"
                ? "#FFE600"
                : "rgba(255,255,255,0.5)",
          }}
        >
          {phase === "answer" ? "Answer" : "Question"}
        </p>

        {/* Main text: question or answer */}
        <p
          style={{
            fontFamily: "'Bricolage Grotesque', sans-serif",
            fontSize: "clamp(2rem, 8vw, 10vw)",
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-0.025em",
            wordBreak: "break-word",
            maxWidth: "100%",
            margin: 0,
            color: phase === "answer" ? "#1A1A1A" : "#FFFFFF",
          }}
        >
          {phase === "answer" ? pair.answer : pair.question}
        </p>
      </div>

      {/* Countdown ring (only during countdown phase) */}
      {phase === "countdown" && (
        <div
          className="absolute"
          style={{ bottom: "clamp(20px, 4vw, 48px)", right: "clamp(20px, 4vw, 48px)" }}
        >
          <CountdownRing value={countdown} max={delay} />
        </div>
      )}

      {/* Delay selector (top-right) */}
      <div
        className="absolute top-4 right-5 flex items-center gap-1"
        style={{ zIndex: 10 }}
      >
        <span
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "0.65rem",
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: phase === "answer" ? "rgba(26,26,26,0.4)" : "rgba(255,255,255,0.35)",
            marginRight: "4px",
          }}
        >
          Delay
        </span>
        {DELAY_OPTIONS.map((opt) => (
          <button
            key={opt}
            onClick={() => handleDelayChange(opt)}
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "0.68rem",
              fontWeight: 700,
              padding: "3px 7px",
              border: "none",
              borderRadius: "2px",
              cursor: "pointer",
              backgroundColor:
                delay === opt
                  ? "#FFE600"
                  : phase === "answer"
                  ? "rgba(26,26,26,0.15)"
                  : "rgba(255,255,255,0.12)",
              color:
                delay === opt
                  ? "#1A1A1A"
                  : phase === "answer"
                  ? "rgba(26,26,26,0.55)"
                  : "rgba(255,255,255,0.55)",
              transition: "all 0.2s",
            }}
          >
            {opt}s
          </button>
        ))}
      </div>

      {/* Progress + skip controls */}
      <div
        className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-6 pb-5 pt-2"
        style={{ gap: "12px" }}
      >
        <span
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "0.82rem",
            fontWeight: 600,
            letterSpacing: "0.05em",
            color:
              phase === "answer" ? "rgba(26,26,26,0.45)" : "rgba(255,255,255,0.35)",
          }}
        >
          {index + 1} / {pairs.length}
        </span>

        <button
          onClick={() => goToNext(delay)}
          className="px-5 py-2 rounded-sm transition-transform active:scale-95"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: "0.78rem",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            backgroundColor: phase === "answer" ? "#1A1A1A" : "#FFE600",
            color: phase === "answer" ? "#FFE600" : "#1A1A1A",
            border: "none",
            cursor: "pointer",
          }}
        >
          {phase === "answer" ? "Next →" : "Skip →"}
        </button>
      </div>
    </div>
  );
}

// ── Countdown Ring ─────────────────────────────────────────────────────────────
function CountdownRing({ value, max }: { value: number; max: number }) {
  const size = 72;
  const stroke = 5;
  const r = (size - stroke) / 2;
  const circumference = 2 * Math.PI * r;
  const progress = value / max;
  const dashoffset = circumference * (1 - progress);

  return (
    <svg
      width={size}
      height={size}
      style={{ transform: "rotate(-90deg)", display: "block" }}
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="rgba(255,230,0,0.2)"
        strokeWidth={stroke}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="#FFE600"
        strokeWidth={stroke}
        strokeDasharray={circumference}
        strokeDashoffset={dashoffset}
        strokeLinecap="round"
        style={{ transition: "stroke-dashoffset 0.85s linear" }}
      />
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="central"
        style={{
          fontFamily: "'Bricolage Grotesque', sans-serif",
          fontSize: "26px",
          fontWeight: 800,
          fill: "#FFE600",
          transform: `rotate(90deg)`,
          transformOrigin: `${size / 2}px ${size / 2}px`,
        }}
      >
        {value}
      </text>
    </svg>
  );
}

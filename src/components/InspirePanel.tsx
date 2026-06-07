import { useState } from "react";
import { Trash2, X, Plus } from "lucide-react";
import { InspirationQuote, PositiveWord, Goal } from "@/types/app";


interface InspirePanelProps {
  quotes: InspirationQuote[];
  positiveWords: PositiveWord[];
  goals: Goal[];
  onAddQuote: (text: string, author?: string) => void;
  onDeleteQuote: (id: string) => void;
  onAddWord: (text: string) => void;
  onDeleteWord: (id: string) => void;
  onAddGoal: (text: string) => void;
  onDeleteGoal: (id: string) => void;
}

export default function InspirePanel({
  quotes,
  positiveWords,
  goals,
  onAddQuote,
  onDeleteQuote,
  onAddWord,
  onDeleteWord,
  onAddGoal,
  onDeleteGoal,
}: InspirePanelProps) {
  const [quoteText, setQuoteText] = useState("");
  const [quoteAuthor, setQuoteAuthor] = useState("");
  const [quoteError, setQuoteError] = useState("");

  const [wordText, setWordText] = useState("");
  const [wordError, setWordError] = useState("");

  const [goalText, setGoalText] = useState("");
  const [goalError, setGoalError] = useState("");

  const handleAddQuote = () => {
    if (!quoteText.trim()) { setQuoteError("Please enter a quote."); return; }
    onAddQuote(quoteText.trim(), quoteAuthor.trim() || undefined);
    setQuoteText(""); setQuoteAuthor(""); setQuoteError("");
  };

  const handleAddWord = () => {
    if (!wordText.trim()) { setWordError("Please enter a word or phrase."); return; }
    onAddWord(wordText.trim());
    setWordText(""); setWordError("");
  };

  const handleAddGoal = () => {
    if (!goalText.trim()) { setGoalError("Please enter a goal."); return; }
    onAddGoal(goalText.trim());
    setGoalText(""); setGoalError("");
  };

  return (
    <div className="h-full overflow-y-auto" style={{ backgroundColor: "#F5F5F0" }}>
      <div className="p-8 max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              fontWeight: 800,
              color: "#1A1A1A",
              letterSpacing: "-0.03em",
              lineHeight: 1,
            }}
          >
            Inspire
          </h1>
          <p
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "0.9rem",
              color: "rgba(26,26,26,0.45)",
              marginTop: "6px",
              fontWeight: 500,
            }}
          >
            Your quotes, words, and goals — managed here.
          </p>
        </div>

        {/* 3-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* ── QUOTES ── */}
          <section>
            <div
              className="mb-4 flex items-center gap-2"
              style={{ borderBottom: "2px solid #1A1A1A", paddingBottom: "10px" }}
            >
              <span style={{ fontSize: "1.1rem" }}>✦</span>
              <h2
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: "1rem",
                  fontWeight: 800,
                  color: "#1A1A1A",
                  letterSpacing: "-0.01em",
                  textTransform: "uppercase",
                }}
              >
                Quotes
              </h2>
              <span
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  color: "rgba(26,26,26,0.35)",
                  marginLeft: "auto",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                {quotes.length}
              </span>
            </div>

            {/* Add Quote */}
            <div className="mb-4 space-y-2">
              <textarea
                value={quoteText}
                onChange={(e) => { setQuoteText(e.target.value); if (quoteError) setQuoteError(""); }}
                onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && (e.preventDefault(), handleAddQuote())}
                placeholder={`"Enter an inspiring quote..."`}
                rows={2}
                className="w-full px-3 py-2 outline-none rounded-sm resize-none"
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                  color: "#1A1A1A",
                  border: quoteError ? "2px solid #e53e3e" : "2px solid #1A1A1A",
                  backgroundColor: "#FFFFFF",
                  lineHeight: 1.4,
                }}
              />
              <input
                type="text"
                value={quoteAuthor}
                onChange={(e) => setQuoteAuthor(e.target.value)}
                placeholder="Author (optional)"
                className="w-full px-3 py-2 outline-none rounded-sm"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "0.85rem",
                  color: "#1A1A1A",
                  border: "2px solid #1A1A1A",
                  backgroundColor: "#FFFFFF",
                }}
              />
              {quoteError && <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.75rem", color: "#e53e3e" }}>{quoteError}</p>}
              <button
                onClick={handleAddQuote}
                className="w-full py-2 rounded-sm transition-transform active:scale-95 flex items-center justify-center gap-1"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  fontSize: "0.78rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.04em",
                  backgroundColor: "#FFE600",
                  color: "#1A1A1A",
                  border: "2px solid #1A1A1A",
                  cursor: "pointer",
                }}
              >
                <Plus size={13} strokeWidth={2.5} /> Add Quote
              </button>
            </div>

            {quotes.length === 0 ? (
              <EmptyState text="No quotes yet." />
            ) : (
              <div className="space-y-3">
                {quotes.map((quote) => (
                  <div
                    key={quote.id}
                    className="flex items-start gap-2 px-4 py-3 rounded-sm"
                    style={{
                      backgroundColor: "#FFFFFF",
                      border: "1.5px solid rgba(26,26,26,0.1)",
                      borderLeft: "4px solid #FFE600",
                    }}
                  >
                    <div className="flex-1 min-w-0">
                      <p
                        style={{
                          fontFamily: "'Bricolage Grotesque', sans-serif",
                          fontSize: "0.95rem",
                          fontWeight: 700,
                          color: "#1A1A1A",
                          lineHeight: 1.45,
                          fontStyle: "italic",
                        }}
                      >
                        "{quote.text}"
                      </p>
                      {quote.author && (
                        <p
                          style={{
                            fontFamily: "'Space Grotesk', sans-serif",
                            fontSize: "0.72rem",
                            fontWeight: 600,
                            color: "rgba(26,26,26,0.45)",
                            marginTop: "5px",
                          }}
                        >
                          — {quote.author}
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() => onDeleteQuote(quote.id)}
                      className="shrink-0 p-1 rounded-sm transition-all hover:opacity-60 active:scale-95"
                      style={{ color: "rgba(26,26,26,0.35)", cursor: "pointer", marginTop: "2px" }}
                      aria-label="Delete quote"
                    >
                      <Trash2 size={13} strokeWidth={2} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* ── POSITIVE WORDS ── */}
          <section>
            <div
              className="mb-4 flex items-center gap-2"
              style={{ borderBottom: "2px solid #1A1A1A", paddingBottom: "10px" }}
            >
              <span style={{ fontSize: "1.1rem" }}>⚡</span>
              <h2
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: "1rem",
                  fontWeight: 800,
                  color: "#1A1A1A",
                  letterSpacing: "-0.01em",
                  textTransform: "uppercase",
                }}
              >
                Positive Words
              </h2>
              <span
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  color: "rgba(26,26,26,0.35)",
                  marginLeft: "auto",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                {positiveWords.length}
              </span>
            </div>

            {/* Add Word */}
            <div className="mb-4 space-y-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={wordText}
                  onChange={(e) => { setWordText(e.target.value); if (wordError) setWordError(""); }}
                  onKeyDown={(e) => e.key === "Enter" && handleAddWord()}
                  placeholder="e.g. I am happy"
                  className="flex-1 px-3 py-2 outline-none rounded-sm"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "0.9rem",
                    color: "#1A1A1A",
                    border: wordError ? "2px solid #e53e3e" : "2px solid #1A1A1A",
                    backgroundColor: "#FFFFFF",
                  }}
                />
                <button
                  onClick={handleAddWord}
                  className="px-3 py-2 rounded-sm transition-transform active:scale-95"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 700,
                    fontSize: "0.78rem",
                    textTransform: "uppercase",
                    backgroundColor: "#FFE600",
                    color: "#1A1A1A",
                    border: "2px solid #1A1A1A",
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                  }}
                >
                  <Plus size={13} strokeWidth={2.5} />
                </button>
              </div>
              {wordError && <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.75rem", color: "#e53e3e" }}>{wordError}</p>}
            </div>

            {positiveWords.length === 0 ? (
              <EmptyState text="No words yet." />
            ) : (
              <div className="flex flex-wrap gap-2">
                {positiveWords.map((word) => (
                  <div
                    key={word.id}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-sm"
                    style={{
                      backgroundColor: "#FFE600",
                      border: "2px solid #1A1A1A",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Bricolage Grotesque', sans-serif",
                        fontSize: "0.9rem",
                        fontWeight: 800,
                        color: "#1A1A1A",
                      }}
                    >
                      {word.text}
                    </span>
                    <button
                      onClick={() => onDeleteWord(word.id)}
                      className="ml-1 transition-all hover:opacity-60 active:scale-95"
                      style={{ color: "#1A1A1A", cursor: "pointer", lineHeight: 1 }}
                      aria-label="Delete word"
                    >
                      <X size={11} strokeWidth={2.5} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* ── GOALS ── */}
          <section>
            <div
              className="mb-4 flex items-center gap-2"
              style={{ borderBottom: "2px solid #1A1A1A", paddingBottom: "10px" }}
            >
              <span style={{ fontSize: "1.1rem" }}>🎯</span>
              <h2
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: "1rem",
                  fontWeight: 800,
                  color: "#1A1A1A",
                  letterSpacing: "-0.01em",
                  textTransform: "uppercase",
                }}
              >
                Goals
              </h2>
              <span
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  color: "rgba(26,26,26,0.35)",
                  marginLeft: "auto",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                {goals.length}
              </span>
            </div>

            {/* Add Goal */}
            <div className="mb-4 space-y-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={goalText}
                  onChange={(e) => { setGoalText(e.target.value); if (goalError) setGoalError(""); }}
                  onKeyDown={(e) => e.key === "Enter" && handleAddGoal()}
                  placeholder="e.g. Lose 10 pounds"
                  className="flex-1 px-3 py-2 outline-none rounded-sm"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "0.9rem",
                    color: "#1A1A1A",
                    border: goalError ? "2px solid #e53e3e" : "2px solid #1A1A1A",
                    backgroundColor: "#FFFFFF",
                  }}
                />
                <button
                  onClick={handleAddGoal}
                  className="px-3 py-2 rounded-sm transition-transform active:scale-95"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 700,
                    fontSize: "0.78rem",
                    textTransform: "uppercase",
                    backgroundColor: "#FFE600",
                    color: "#1A1A1A",
                    border: "2px solid #1A1A1A",
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                  }}
                >
                  <Plus size={13} strokeWidth={2.5} />
                </button>
              </div>
              {goalError && <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.75rem", color: "#e53e3e" }}>{goalError}</p>}
            </div>

            {goals.length === 0 ? (
              <EmptyState text="No goals yet." />
            ) : (
              <div className="space-y-2">
                {goals.map((goal, i) => (
                  <div
                    key={goal.id}
                    className="flex items-start gap-3 px-4 py-3 rounded-sm"
                    style={{
                      backgroundColor: "#FFFFFF",
                      border: "1.5px solid rgba(26,26,26,0.1)",
                      borderLeft: "4px solid #1A1A1A",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Bricolage Grotesque', sans-serif",
                        fontSize: "0.75rem",
                        fontWeight: 800,
                        color: "rgba(26,26,26,0.3)",
                        minWidth: "18px",
                        paddingTop: "2px",
                      }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p
                      className="flex-1"
                      style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontSize: "0.95rem",
                        fontWeight: 600,
                        color: "#1A1A1A",
                        lineHeight: 1.4,
                      }}
                    >
                      {goal.text}
                    </p>
                    <button
                      onClick={() => onDeleteGoal(goal.id)}
                      className="shrink-0 p-1 rounded-sm transition-all hover:opacity-60 active:scale-95"
                      style={{ color: "rgba(26,26,26,0.35)", cursor: "pointer", marginTop: "2px" }}
                      aria-label="Delete goal"
                    >
                      <Trash2 size={13} strokeWidth={2} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <p
      style={{
        fontFamily: "'Space Grotesk', sans-serif",
        fontSize: "0.82rem",
        color: "rgba(26,26,26,0.35)",
        fontStyle: "italic",
        lineHeight: 1.5,
        padding: "12px 0",
      }}
    >
      {text}
    </p>
  );
}

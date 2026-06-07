import { useState } from "react";
import { X, Trash2, Image, RefreshCw } from "lucide-react";
import { SlideshowItem, CalendarEvent, InspirationQuote, Goal, PositiveWord, StudyPair, QuizPair, RecurrenceType, PhotoItem, NewsHeadline } from "@/types/app";
import { format } from "date-fns";
import { recurrenceLabel } from "@/lib/recurrence";

type Tab = "slideshow" | "calendar" | "photos" | "quotes" | "words" | "goals" | "study" | "quiz";

interface AddModalProps {
  slideshowItems: SlideshowItem[];
  calendarEvents: CalendarEvent[];
  inspirationQuotes: InspirationQuote[];
  positiveWords: PositiveWord[];
  goals: Goal[];
  studyPairs: StudyPair[];
  quizPairs: QuizPair[];
  photoItems: PhotoItem[];
  onAddSlideshow: (text: string) => void;
  onDeleteSlideshow: (id: string) => void;
  onAddCalendar: (event: Omit<CalendarEvent, "id" | "createdAt">) => void;
  onDeleteCalendar: (id: string) => void;
  onAddQuote: (text: string, author?: string) => void;
  onDeleteQuote: (id: string) => void;
  onAddWord: (text: string) => void;
  onDeleteWord: (id: string) => void;
  onAddGoal: (text: string, deadline?: string) => void;
  onDeleteGoal: (id: string) => void;
  onAddStudyPair: (topic: string, question: string, answer: string) => void;
  onDeleteStudyPair: (id: string) => void;
  onAddQuizPair: (question: string, answer: string, delay: number) => void;
  onDeleteQuizPair: (id: string) => void;
  onAddPhoto: (url: string, caption?: string) => void;
  onDeletePhoto: (id: string) => void;
  newsHeadlines?: NewsHeadline[];
  onNewsHeadlinesChanged?: (headlines: NewsHeadline[]) => void;
  onClose: () => void;
}

export default function AddModal({
  slideshowItems,
  calendarEvents,
  inspirationQuotes,
  positiveWords,
  goals,
  studyPairs,
  quizPairs,
  photoItems,
  onAddSlideshow,
  onDeleteSlideshow,
  onAddCalendar,
  onDeleteCalendar,
  onAddQuote,
  onDeleteQuote,
  onAddWord,
  onDeleteWord,
  onAddGoal,
  onDeleteGoal,
  onAddStudyPair,
  onDeleteStudyPair,
  onAddQuizPair,
  onDeleteQuizPair,
  onAddPhoto,
  onDeletePhoto,
  newsHeadlines: _newsHeadlines,
  onNewsHeadlinesChanged: _onNewsHeadlinesChanged,
  onClose,
}: AddModalProps) {
  const [activeTab, setActiveTab] = useState<Tab>("slideshow");
  const [slideshowText, setSlideshowText] = useState("");
  const [slideshowError, setSlideshowError] = useState("");

  const [calTitle, setCalTitle] = useState("");
  const [calDate, setCalDate] = useState("");
  const [calTime, setCalTime] = useState("");
  const [calError, setCalError] = useState("");
  const [calRecurrence, setCalRecurrence] = useState<RecurrenceType>("none");
  const [calCustomInterval, setCalCustomInterval] = useState("7");
  const [calEndDate, setCalEndDate] = useState("");

  const [quoteText, setQuoteText] = useState("");
  const [quoteAuthor, setQuoteAuthor] = useState("");
  const [quoteError, setQuoteError] = useState("");

  const [wordText, setWordText] = useState("");
  const [wordError, setWordError] = useState("");

  const [goalText, setGoalText] = useState("");
  const [goalDeadline, setGoalDeadline] = useState("");
  const [goalError, setGoalError] = useState("");

  const [studyTopic, setStudyTopic] = useState("");
  const [studyQuestion, setStudyQuestion] = useState("");
  const [studyAnswer, setStudyAnswer] = useState("");
  const [studyError, setStudyError] = useState("");

  const [quizQuestion, setQuizQuestion] = useState("");
  const [quizAnswer, setQuizAnswer] = useState("");
  const [quizDelay, setQuizDelay] = useState<number>(5);
  const [quizError, setQuizError] = useState("");

  const [photoUrl, setPhotoUrl] = useState("");
  const [photoCaption, setPhotoCaption] = useState("");
  const [photoError, setPhotoError] = useState("");



  const handleAddSlideshow = () => {
    if (!slideshowText.trim()) {
      setSlideshowError("Please enter a reminder text.");
      return;
    }
    onAddSlideshow(slideshowText.trim());
    setSlideshowText("");
    setSlideshowError("");
  };

  const handleAddCalendar = () => {
    if (!calTitle.trim() || !calDate || !calTime) {
      setCalError("Please fill in all fields.");
      return;
    }
    if (calRecurrence === "custom") {
      const iv = parseInt(calCustomInterval, 10);
      if (!iv || iv < 1) {
        setCalError("Custom interval must be at least 1 day.");
        return;
      }
    }
    onAddCalendar({
      title: calTitle.trim(),
      date: calDate,
      time: calTime,
      recurrence: calRecurrence,
      recurrenceInterval: calRecurrence === "custom" ? parseInt(calCustomInterval, 10) : undefined,
      recurrenceEndDate: calEndDate || undefined,
    });
    setCalTitle("");
    setCalDate("");
    setCalTime("");
    setCalRecurrence("none");
    setCalCustomInterval("7");
    setCalEndDate("");
    setCalError("");
  };

  const handleAddQuote = () => {
    if (!quoteText.trim()) {
      setQuoteError("Please enter a quote.");
      return;
    }
    onAddQuote(quoteText.trim(), quoteAuthor.trim() || undefined);
    setQuoteText("");
    setQuoteAuthor("");
    setQuoteError("");
  };

  const handleAddWord = () => {
    if (!wordText.trim()) {
      setWordError("Please enter a word or phrase.");
      return;
    }
    onAddWord(wordText.trim());
    setWordText("");
    setWordError("");
  };

  const handleAddGoal = () => {
    if (!goalText.trim()) {
      setGoalError("Please enter a goal.");
      return;
    }
    onAddGoal(goalText.trim(), goalDeadline || undefined);
    setGoalText("");
    setGoalDeadline("");
    setGoalError("");
  };

  const handleAddStudyPair = () => {
    if (!studyTopic.trim() || !studyQuestion.trim() || !studyAnswer.trim()) {
      setStudyError("Please fill in topic, question, and answer.");
      return;
    }
    onAddStudyPair(studyTopic.trim(), studyQuestion.trim(), studyAnswer.trim());
    setStudyQuestion("");
    setStudyAnswer("");
    setStudyError("");
    // Keep topic so user can add more pairs for same topic
  };

  const handleAddQuizPair = () => {
    if (!quizQuestion.trim() || !quizAnswer.trim()) {
      setQuizError("Please fill in both question and answer.");
      return;
    }
    onAddQuizPair(quizQuestion.trim(), quizAnswer.trim(), quizDelay);
    setQuizQuestion("");
    setQuizAnswer("");
    setQuizDelay(5);
    setQuizError("");
  };

  const handleAddPhoto = () => {
    const trimmed = photoUrl.trim();
    if (!trimmed) {
      setPhotoError("Please enter a photo URL.");
      return;
    }
    try {
      new URL(trimmed);
    } catch {
      setPhotoError("Please enter a valid URL (starting with https://).");
      return;
    }
    if (!trimmed.toLowerCase().endsWith(".jpg")) {
      setPhotoError("URL must end with .jpg");
      return;
    }
    onAddPhoto(trimmed, photoCaption.trim() || undefined);
    setPhotoUrl("");
    setPhotoCaption("");
    setPhotoError("");
  };

  const sortedEvents = [...calendarEvents].sort((a, b) => {
    if (a.date !== b.date) return a.date.localeCompare(b.date);
    return a.time.localeCompare(b.time);
  });

  const tabs: { id: Tab; label: string }[] = [
    { id: "slideshow", label: "Reminders" },
    { id: "calendar", label: "Calendar" },
    { id: "photos", label: "Photos" },
    { id: "quiz", label: "Quiz" },
    { id: "study", label: "Study" },
    { id: "goals", label: "Goals" },
    { id: "quotes", label: "Quotes" },
    { id: "words", label: "Words" },
  ];

  const tabStyle = (tab: Tab) => ({
    fontFamily: "'Space Grotesk', sans-serif",
    fontWeight: 700,
    fontSize: "0.72rem",
    letterSpacing: "0.04em",
    textTransform: "uppercase" as const,
    backgroundColor: activeTab === tab ? "#FFE600" : "transparent",
    color: "#1A1A1A",
    border: "2px solid #1A1A1A",
    cursor: "pointer",
    padding: "8px 10px",
    borderRadius: "2px",
  });

  const labelStyle: React.CSSProperties = {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: "0.8rem",
    fontWeight: 700,
    color: "rgba(26,26,26,0.55)",
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    display: "block",
    marginBottom: "6px",
  };

  const inputStyle = (hasError?: boolean): React.CSSProperties => ({
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: "0.95rem",
    color: "#1A1A1A",
    border: hasError ? "2px solid #e53e3e" : "2px solid #1A1A1A",
    backgroundColor: "#FAFAFA",
  });

  const addBtnStyle: React.CSSProperties = {
    fontFamily: "'Space Grotesk', sans-serif",
    fontWeight: 700,
    fontSize: "0.85rem",
    textTransform: "uppercase",
    letterSpacing: "0.04em",
    backgroundColor: "#FFE600",
    color: "#1A1A1A",
    border: "2px solid #1A1A1A",
    cursor: "pointer",
    whiteSpace: "nowrap",
  };

  const sectionHeaderStyle: React.CSSProperties = {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: "0.75rem",
    fontWeight: 700,
    color: "rgba(26,26,26,0.4)",
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    marginBottom: "8px",
  };

  const emptyStyle: React.CSSProperties = {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: "0.85rem",
    color: "rgba(26,26,26,0.35)",
    fontStyle: "italic",
    textAlign: "center",
    padding: "16px 0",
  };

  // Group study pairs by topic
  const studyByTopic = studyPairs.reduce<Record<string, StudyPair[]>>((acc, pair) => {
    const key = pair.topic;
    if (!acc[key]) acc[key] = [];
    acc[key].push(pair);
    return acc;
  }, {});

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: "rgba(26,26,26,0.75)" }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="relative w-full mx-4 rounded-sm overflow-hidden"
        style={{
          backgroundColor: "#FFFFFF",
          border: "3px solid #1A1A1A",
          boxShadow: "8px 8px 0px #1A1A1A",
          animation: "modalIn 0.18s ease-out",
          maxHeight: "90vh",
          maxWidth: "540px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Modal Header */}
        <div
          className="flex items-center justify-between px-6 pt-5 pb-4"
          style={{ borderBottom: "2px solid #1A1A1A" }}
        >
          <h2
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontSize: "1.4rem",
              fontWeight: 800,
              color: "#1A1A1A",
              letterSpacing: "-0.02em",
            }}
          >
            + Remind
          </h2>
          <button
            onClick={onClose}
            className="flex items-center justify-center rounded-sm transition-transform active:scale-95"
            style={{
              width: "36px",
              height: "36px",
              backgroundColor: "#1A1A1A",
              color: "#FFE600",
              border: "none",
              cursor: "pointer",
            }}
            aria-label="Close modal"
          >
            <X size={18} strokeWidth={2.5} />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex px-6 pt-4 gap-1.5 flex-wrap">
          {tabs.map((t) => (
            <button key={t.id} onClick={() => setActiveTab(t.id)} style={tabStyle(t.id)}>
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab hint */}
        <div className="px-6 pt-2">
          <p style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "0.72rem",
            color: "rgba(26,26,26,0.38)",
            fontStyle: "italic",
          }}>
            {activeTab === "slideshow" && "Reminders cycle on the yellow slideshow panel."}
            {activeTab === "calendar" && "Events appear in the right calendar panel. Set recurrence for repeating events."}
            {activeTab === "photos" && "Add photo URLs to display in the slideshow panel."}
            {activeTab === "quotes" && "Inspirational quotes cycle on the yellow slideshow panel."}
            {activeTab === "words" && "Positive words & phrases cycle on the yellow slideshow panel."}
            {activeTab === "goals" && "Goals with deadlines cycle on the yellow slideshow panel."}
            {activeTab === "quiz" && "Quiz Q&A slides on the yellow panel — question shows first, then the answer is revealed after the delay."}
          </p>
        </div>

        {/* Scrollable content */}
        <div className="overflow-y-auto flex-1 px-6 pb-6 pt-3">

          {/* ── REMINDERS TAB ── */}
          {activeTab === "slideshow" && (
            <div>
              <div className="mb-4">
                <label style={labelStyle}>Reminder Text</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={slideshowText}
                    onChange={(e) => { setSlideshowText(e.target.value); if (slideshowError) setSlideshowError(""); }}
                    onKeyDown={(e) => e.key === "Enter" && handleAddSlideshow()}
                    placeholder="e.g. Dust baseboards"
                    className="flex-1 px-3 py-2.5 outline-none rounded-sm"
                    style={inputStyle(!!slideshowError)}
                    autoFocus
                  />
                  <button onClick={handleAddSlideshow} className="px-4 py-2.5 rounded-sm transition-transform active:scale-95" style={addBtnStyle}>
                    Add
                  </button>
                </div>
                {slideshowError && <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.8rem", color: "#e53e3e", marginTop: "4px" }}>{slideshowError}</p>}
              </div>
              <div>
                <p style={sectionHeaderStyle}>Current Reminders ({slideshowItems.length})</p>
                {slideshowItems.length === 0 ? (
                  <p style={emptyStyle}>No reminders yet.</p>
                ) : (
                  <div className="space-y-2">
                    {slideshowItems.map((item) => (
                      <ItemRow key={item.id} text={item.text} onDelete={() => onDeleteSlideshow(item.id)} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ── CALENDAR TAB ── */}
          {activeTab === "calendar" && (
            <div>
              <div className="space-y-3 mb-4">
                <div>
                  <label style={labelStyle}>Event Title</label>
                  <input
                    type="text"
                    value={calTitle}
                    onChange={(e) => { setCalTitle(e.target.value); if (calError) setCalError(""); }}
                    placeholder="e.g. Team standup"
                    className="w-full px-3 py-2.5 outline-none rounded-sm"
                    style={inputStyle(!!(calError && !calTitle))}
                    autoFocus
                  />
                </div>
                <div className="flex gap-3">
                  <div className="flex-1">
                    <label style={labelStyle}>Date</label>
                    <input
                      type="date"
                      value={calDate}
                      onChange={(e) => { setCalDate(e.target.value); if (calError) setCalError(""); }}
                      className="w-full px-3 py-2.5 outline-none rounded-sm"
                      style={inputStyle(!!(calError && !calDate))}
                    />
                  </div>
                  <div className="flex-1">
                    <label style={labelStyle}>Time</label>
                    <input
                      type="time"
                      value={calTime}
                      onChange={(e) => { setCalTime(e.target.value); if (calError) setCalError(""); }}
                      className="w-full px-3 py-2.5 outline-none rounded-sm"
                      style={inputStyle(!!(calError && !calTime))}
                    />
                  </div>
                </div>

                {/* Recurrence */}
                <div>
                  <label style={labelStyle}>
                    <span style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                      <RefreshCw size={11} strokeWidth={2.5} />
                      Recurrence
                    </span>
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {(["none", "daily", "weekly", "biweekly", "monthly", "bimonthly", "yearly", "custom"] as RecurrenceType[]).map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => { setCalRecurrence(r); if (calError) setCalError(""); }}
                        style={{
                          fontFamily: "'Space Grotesk', sans-serif",
                          fontWeight: 700,
                          fontSize: "0.68rem",
                          letterSpacing: "0.04em",
                          textTransform: "uppercase",
                          backgroundColor: calRecurrence === r ? "#FFE600" : "transparent",
                          color: "#1A1A1A",
                          border: "2px solid #1A1A1A",
                          cursor: "pointer",
                          padding: "5px 8px",
                          borderRadius: "2px",
                          opacity: calRecurrence === r ? 1 : 0.55,
                          transition: "all 0.12s",
                        }}
                      >
                        {r === "none" ? "One-time" :
                         r === "daily" ? "Daily" :
                         r === "weekly" ? "Weekly" :
                         r === "biweekly" ? "Biweekly" :
                         r === "monthly" ? "Monthly" :
                         r === "bimonthly" ? "Bimonthly" :
                         r === "yearly" ? "Yearly" :
                         "Custom…"}
                      </button>
                    ))}
                  </div>

                  {/* Custom interval input */}
                  {calRecurrence === "custom" && (
                    <div className="flex items-center gap-2 mt-2">
                      <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.85rem", fontWeight: 600, color: "#1A1A1A", whiteSpace: "nowrap" }}>
                        Every
                      </span>
                      <input
                        type="number"
                        min={1}
                        value={calCustomInterval}
                        onChange={(e) => { setCalCustomInterval(e.target.value); if (calError) setCalError(""); }}
                        className="px-3 py-2 outline-none rounded-sm"
                        style={{ ...inputStyle(!!(calError && calRecurrence === "custom")), width: "72px", textAlign: "center" }}
                      />
                      <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.85rem", fontWeight: 600, color: "#1A1A1A" }}>
                        days
                      </span>
                    </div>
                  )}
                </div>

                {/* End date — only shown when recurrence is active */}
                {calRecurrence !== "none" && (
                  <div>
                    <label style={labelStyle}>
                      End Date <span style={{ fontWeight: 400, opacity: 0.6, textTransform: "none", letterSpacing: 0 }}>(optional — leave blank to repeat forever)</span>
                    </label>
                    <input
                      type="date"
                      value={calEndDate}
                      onChange={(e) => setCalEndDate(e.target.value)}
                      className="w-full px-3 py-2.5 outline-none rounded-sm"
                      style={inputStyle()}
                    />
                  </div>
                )}

                {calError && <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.8rem", color: "#e53e3e" }}>{calError}</p>}
                <button onClick={handleAddCalendar} className="w-full py-2.5 rounded-sm transition-transform active:scale-95" style={{ ...addBtnStyle, padding: "10px", width: "100%" }}>
                  Add Event
                </button>
              </div>
              <div>
                <p style={sectionHeaderStyle}>All Events ({calendarEvents.length})</p>
                {sortedEvents.length === 0 ? (
                  <p style={emptyStyle}>No events yet.</p>
                ) : (
                  <div className="space-y-2">
                    {sortedEvents.map((event) => {
                      const rl = recurrenceLabel(event);
                      return (
                        <div
                          key={event.id}
                          className="flex items-center gap-3 px-3 py-2.5 rounded-sm"
                          style={{ backgroundColor: "#F5F5F0", border: "1.5px solid rgba(26,26,26,0.12)", borderLeft: "3px solid #FFE600" }}
                        >
                          <div className="flex-1 min-w-0">
                            <p className="truncate" style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.9rem", fontWeight: 600, color: "#1A1A1A" }}>
                              {event.title}
                            </p>
                            <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.75rem", fontWeight: 500, color: "rgba(26,26,26,0.45)" }}>
                              {formatEventDate(event.date)} · {formatTime(event.time)}
                              {rl && <span style={{ marginLeft: "6px", color: "#1A1A1A", fontWeight: 700 }}>↺ {rl}</span>}
                            </p>
                          </div>
                          <button onClick={() => onDeleteCalendar(event.id)} className="shrink-0 p-1 rounded-sm transition-all hover:opacity-70 active:scale-95" style={{ color: "rgba(26,26,26,0.4)", cursor: "pointer", background: "none", border: "none" }}>
                            <Trash2 size={14} strokeWidth={2} />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ── STUDY TAB ── */}
          {activeTab === "study" && (
            <div>
              <div className="mb-4 space-y-3">
                <div>
                  <label style={labelStyle}>Topic <span style={{ fontWeight: 400, opacity: 0.6, textTransform: "none", letterSpacing: 0 }}>(e.g. French, Biology, Japanese)</span></label>
                  <input
                    type="text"
                    value={studyTopic}
                    onChange={(e) => { setStudyTopic(e.target.value); if (studyError) setStudyError(""); }}
                    placeholder="e.g. French"
                    className="w-full px-3 py-2.5 outline-none rounded-sm"
                    style={inputStyle(!!(studyError && !studyTopic))}
                    autoFocus
                  />
                </div>
                <div>
                  <label style={labelStyle}>Question</label>
                  <input
                    type="text"
                    value={studyQuestion}
                    onChange={(e) => { setStudyQuestion(e.target.value); if (studyError) setStudyError(""); }}
                    onKeyDown={(e) => e.key === "Enter" && handleAddStudyPair()}
                    placeholder="e.g. Bonjour"
                    className="w-full px-3 py-2.5 outline-none rounded-sm"
                    style={inputStyle(!!(studyError && !studyQuestion))}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Answer</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={studyAnswer}
                      onChange={(e) => { setStudyAnswer(e.target.value); if (studyError) setStudyError(""); }}
                      onKeyDown={(e) => e.key === "Enter" && handleAddStudyPair()}
                      placeholder="e.g. Hello"
                      className="flex-1 px-3 py-2.5 outline-none rounded-sm"
                      style={inputStyle(!!(studyError && !studyAnswer))}
                    />
                    <button onClick={handleAddStudyPair} className="px-4 py-2.5 rounded-sm transition-transform active:scale-95" style={addBtnStyle}>
                      Add
                    </button>
                  </div>
                </div>
                {studyError && <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.8rem", color: "#e53e3e" }}>{studyError}</p>}
              </div>

              <div>
                <p style={sectionHeaderStyle}>Study Pairs ({studyPairs.length})</p>
                {studyPairs.length === 0 ? (
                  <p style={emptyStyle}>No study pairs yet. Add your first topic above.</p>
                ) : (
                  <div className="space-y-4">
                    {Object.entries(studyByTopic).map(([topic, pairs]) => (
                      <div key={topic}>
                        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.7rem", fontWeight: 700, color: "#1A1A1A", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "6px", backgroundColor: "#FFE600", display: "inline-block", padding: "2px 8px" }}>
                          {topic}
                        </p>
                        <div className="space-y-1.5">
                          {pairs.map((pair) => (
                            <div
                              key={pair.id}
                              className="flex items-center gap-3 px-3 py-2.5 rounded-sm"
                              style={{ backgroundColor: "#F5F5F0", border: "1.5px solid rgba(26,26,26,0.12)", borderLeft: "3px solid #FFE600" }}
                            >
                              <div className="flex-1 min-w-0">
                                <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.9rem", fontWeight: 600, color: "#1A1A1A", margin: 0 }}>
                                  {pair.question}
                                </p>
                                <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.8rem", fontWeight: 500, color: "rgba(26,26,26,0.5)", margin: 0 }}>
                                  → {pair.answer}
                                </p>
                              </div>
                              <button onClick={() => onDeleteStudyPair(pair.id)} className="shrink-0 p-1 rounded-sm transition-all hover:opacity-70 active:scale-95" style={{ color: "rgba(26,26,26,0.4)", cursor: "pointer", background: "none", border: "none" }}>
                                <Trash2 size={14} strokeWidth={2} />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ── GOALS TAB ── */}
          {activeTab === "goals" && (
            <div>
              <div className="mb-4 space-y-3">
                <div>
                  <label style={labelStyle}>Goal</label>
                  <input
                    type="text"
                    value={goalText}
                    onChange={(e) => { setGoalText(e.target.value); if (goalError) setGoalError(""); }}
                    onKeyDown={(e) => e.key === "Enter" && handleAddGoal()}
                    placeholder="e.g. Lose 10 pounds"
                    className="w-full px-3 py-2.5 outline-none rounded-sm"
                    style={inputStyle(!!goalError)}
                    autoFocus
                  />
                </div>
                <div>
                  <label style={labelStyle}>Deadline <span style={{ fontWeight: 400, opacity: 0.6, textTransform: "none", letterSpacing: 0 }}>(optional)</span></label>
                  <div className="flex gap-2">
                    <input
                      type="date"
                      value={goalDeadline}
                      onChange={(e) => setGoalDeadline(e.target.value)}
                      className="flex-1 px-3 py-2.5 outline-none rounded-sm"
                      style={inputStyle()}
                    />
                    <button onClick={handleAddGoal} className="px-4 py-2.5 rounded-sm transition-transform active:scale-95" style={addBtnStyle}>
                      Add
                    </button>
                  </div>
                </div>
                {goalError && <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.8rem", color: "#e53e3e", marginTop: "4px" }}>{goalError}</p>}
              </div>
              <div>
                <p style={sectionHeaderStyle}>Goals ({goals.length})</p>
                {goals.length === 0 ? (
                  <p style={emptyStyle}>No goals yet.</p>
                ) : (
                  <div className="space-y-2">
                    {goals.map((g) => (
                      <div
                        key={g.id}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-sm"
                        style={{ backgroundColor: "#F5F5F0", border: "1.5px solid rgba(26,26,26,0.12)" }}
                      >
                        <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: "#FFE600", border: "1.5px solid #1A1A1A" }} />
                        <div className="flex-1 min-w-0">
                          <p className="truncate" style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.9rem", fontWeight: 500, color: "#1A1A1A", margin: 0 }}>
                            {g.text}
                          </p>
                          {g.deadline && (
                            <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.75rem", fontWeight: 600, color: "#0057FF", margin: 0, marginTop: "1px" }}>
                              ⏱ By {formatEventDate(g.deadline)}
                            </p>
                          )}
                        </div>
                        <button
                          onClick={() => onDeleteGoal(g.id)}
                          className="shrink-0 p-1 rounded-sm transition-all hover:opacity-70 active:scale-95"
                          style={{ color: "rgba(26,26,26,0.4)", cursor: "pointer", background: "none", border: "none" }}
                          aria-label="Delete"
                        >
                          <Trash2 size={14} strokeWidth={2} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ── QUOTES TAB ── */}
          {activeTab === "quotes" && (
            <div>
              <div className="mb-4 space-y-2">
                <div>
                  <label style={labelStyle}>Quote</label>
                  <input
                    type="text"
                    value={quoteText}
                    onChange={(e) => { setQuoteText(e.target.value); if (quoteError) setQuoteError(""); }}
                    onKeyDown={(e) => e.key === "Enter" && handleAddQuote()}
                    placeholder='"Be the change you wish to see"'
                    className="w-full px-3 py-2.5 outline-none rounded-sm"
                    style={inputStyle(!!quoteError)}
                    autoFocus
                  />
                </div>
                <div>
                  <label style={labelStyle}>Author <span style={{ fontWeight: 400, opacity: 0.6, textTransform: "none" }}>(optional)</span></label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={quoteAuthor}
                      onChange={(e) => setQuoteAuthor(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleAddQuote()}
                      placeholder="e.g. Gandhi"
                      className="flex-1 px-3 py-2.5 outline-none rounded-sm"
                      style={inputStyle()}
                    />
                    <button onClick={handleAddQuote} className="px-4 py-2.5 rounded-sm transition-transform active:scale-95" style={addBtnStyle}>
                      Add
                    </button>
                  </div>
                </div>
                {quoteError && <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.8rem", color: "#e53e3e" }}>{quoteError}</p>}
              </div>
              <div>
                <p style={sectionHeaderStyle}>Quotes ({inspirationQuotes.length})</p>
                {inspirationQuotes.length === 0 ? (
                  <p style={emptyStyle}>No quotes yet.</p>
                ) : (
                  <div className="space-y-2">
                    {inspirationQuotes.map((q) => (
                      <div
                        key={q.id}
                        className="flex items-start gap-3 px-3 py-2.5 rounded-sm"
                        style={{ backgroundColor: "#F5F5F0", border: "1.5px solid rgba(26,26,26,0.12)", borderLeft: "3px solid #FFE600" }}
                      >
                        <div className="flex-1 min-w-0">
                          <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.9rem", fontWeight: 600, color: "#1A1A1A" }}>"{q.text}"</p>
                          {q.author && <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.75rem", color: "rgba(26,26,26,0.5)", marginTop: "2px" }}>— {q.author}</p>}
                        </div>
                        <button onClick={() => onDeleteQuote(q.id)} className="shrink-0 p-1 rounded-sm transition-all hover:opacity-70 active:scale-95" style={{ color: "rgba(26,26,26,0.4)", cursor: "pointer", background: "none", border: "none" }}>
                          <Trash2 size={14} strokeWidth={2} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ── WORDS TAB ── */}
          {activeTab === "words" && (
            <div>
              <div className="mb-4">
                <label style={labelStyle}>Positive Word or Phrase</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={wordText}
                    onChange={(e) => { setWordText(e.target.value); if (wordError) setWordError(""); }}
                    onKeyDown={(e) => e.key === "Enter" && handleAddWord()}
                    placeholder="e.g. I am happy, Keep Going"
                    className="flex-1 px-3 py-2.5 outline-none rounded-sm"
                    style={inputStyle(!!wordError)}
                    autoFocus
                  />
                  <button onClick={handleAddWord} className="px-4 py-2.5 rounded-sm transition-transform active:scale-95" style={addBtnStyle}>
                    Add
                  </button>
                </div>
                {wordError && <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.8rem", color: "#e53e3e", marginTop: "4px" }}>{wordError}</p>}
              </div>
              <div>
                <p style={sectionHeaderStyle}>Positive Words ({positiveWords.length})</p>
                {positiveWords.length === 0 ? (
                  <p style={emptyStyle}>No words yet.</p>
                ) : (
                  <div className="space-y-2">
                    {positiveWords.map((w) => (
                      <ItemRow key={w.id} text={w.text} onDelete={() => onDeleteWord(w.id)} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ── QUIZ TAB ── */}
          {activeTab === "quiz" && (
            <div>
              {/* Add form */}
              <div className="mb-4 space-y-3">
                <div>
                  <label style={labelStyle}>Question</label>
                  <input
                    type="text"
                    value={quizQuestion}
                    onChange={(e) => { setQuizQuestion(e.target.value); if (quizError) setQuizError(""); }}
                    placeholder="e.g. What is the capital of France?"
                    className="w-full px-3 py-2.5 outline-none rounded-sm"
                    style={inputStyle(!!quizError)}
                    autoFocus
                  />
                </div>
                <div>
                  <label style={labelStyle}>Answer</label>
                  <input
                    type="text"
                    value={quizAnswer}
                    onChange={(e) => { setQuizAnswer(e.target.value); if (quizError) setQuizError(""); }}
                    onKeyDown={(e) => e.key === "Enter" && handleAddQuizPair()}
                    placeholder="e.g. Paris"
                    className="w-full px-3 py-2.5 outline-none rounded-sm"
                    style={inputStyle(!!quizError)}
                  />
                </div>
                {/* Delay picker inline */}
                <div>
                  <label style={labelStyle}>Reveal Answer After</label>
                  <div className="flex gap-1.5 flex-wrap">
                    {([5, 10, 15, 20, 30] as number[]).map((sec) => (
                      <button
                        key={sec}
                        type="button"
                        onClick={() => setQuizDelay(sec)}
                        style={{
                          fontFamily: "'Space Grotesk', sans-serif",
                          fontWeight: 700,
                          fontSize: "0.75rem",
                          letterSpacing: "0.04em",
                          backgroundColor: quizDelay === sec ? "#FFE600" : "transparent",
                          color: "#1A1A1A",
                          border: "2px solid #1A1A1A",
                          cursor: "pointer",
                          padding: "6px 12px",
                          borderRadius: "2px",
                          opacity: quizDelay === sec ? 1 : 0.5,
                          transition: "all 0.12s",
                        }}
                      >
                        {sec}s
                      </button>
                    ))}
                  </div>
                </div>
                {quizError && <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.8rem", color: "#e53e3e" }}>{quizError}</p>}
                <button onClick={handleAddQuizPair} className="w-full py-2.5 rounded-sm transition-transform active:scale-95" style={{ ...addBtnStyle, padding: "10px", width: "100%" }}>
                  Add to Slideshow
                </button>
              </div>

              {/* List */}
              <div>
                <p style={sectionHeaderStyle}>Quiz Questions ({quizPairs.length})</p>
                {quizPairs.length === 0 ? (
                  <p style={emptyStyle}>No quiz questions yet.</p>
                ) : (
                  <div className="space-y-2">
                    {quizPairs.map((p) => (
                      <div
                        key={p.id}
                        className="flex items-start gap-3 px-3 py-2.5 rounded-sm"
                        style={{ backgroundColor: "#F5F5F0", border: "1.5px solid rgba(26,26,26,0.12)", borderLeft: "3px solid #FFE600" }}
                      >
                        <div className="flex-1 min-w-0">
                          <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.85rem", fontWeight: 700, color: "#1A1A1A", margin: 0 }}>
                            Q: {p.question}
                          </p>
                          <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.82rem", fontWeight: 500, color: "rgba(26,26,26,0.6)", margin: 0, marginTop: "2px" }}>
                            A: {p.answer}
                          </p>
                          <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.72rem", fontWeight: 700, color: "rgba(26,26,26,0.35)", margin: 0, marginTop: "3px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                            Reveal after {p.delay ?? 5}s
                          </p>
                        </div>
                        <button
                          onClick={() => onDeleteQuizPair(p.id)}
                          className="shrink-0 p-1 rounded-sm transition-all hover:opacity-70 active:scale-95"
                          style={{ color: "rgba(26,26,26,0.4)", cursor: "pointer", background: "none", border: "none" }}
                        >
                          <Trash2 size={14} strokeWidth={2} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ── PHOTOS TAB ── */}
          {activeTab === "photos" && (
            <div>
              {/* URL input */}
              <div className="mb-4 space-y-3">
                <div>
                  <label style={labelStyle}>Photo URL</label>
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={photoUrl}
                      onChange={(e) => { setPhotoUrl(e.target.value); if (photoError) setPhotoError(""); }}
                      onKeyDown={(e) => e.key === "Enter" && handleAddPhoto()}
                      placeholder="https://example.com/photo.jpg  (must end with .jpg)"
                      className="flex-1 px-3 py-2.5 outline-none rounded-sm"
                      style={inputStyle(!!photoError)}
                      autoFocus
                    />
                    <button onClick={handleAddPhoto} className="px-4 py-2.5 rounded-sm transition-transform active:scale-95" style={addBtnStyle}>
                      Add
                    </button>
                  </div>
                  {photoError && <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.8rem", color: "#e53e3e", marginTop: "4px" }}>{photoError}</p>}
                </div>
                <div>
                  <label style={labelStyle}>Caption (optional)</label>
                  <input
                    type="text"
                    value={photoCaption}
                    onChange={(e) => setPhotoCaption(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleAddPhoto()}
                    placeholder="e.g. Morning motivation"
                    className="w-full px-3 py-2.5 outline-none rounded-sm"
                    style={inputStyle()}
                  />
                </div>
              </div>

              {/* Photo list */}
              <div>
                <p style={sectionHeaderStyle}>Photos ({photoItems.length})</p>
                {photoItems.length === 0 ? (
                  <p style={emptyStyle}>No photos yet. Add a URL above.</p>
                ) : (
                  <div className="space-y-2">
                    {photoItems.map((p) => (
                      <div
                        key={p.id}
                        className="flex items-center gap-3 rounded-sm overflow-hidden"
                        style={{ border: "1.5px solid rgba(26,26,26,0.1)", backgroundColor: "#fff" }}
                      >
                        {/* Thumbnail */}
                        <div className="flex-shrink-0" style={{ width: "56px", height: "44px", overflow: "hidden", backgroundColor: "rgba(26,26,26,0.05)" }}>
                          <img
                            src={p.url}
                            alt={p.caption || "photo"}
                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                            onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
                          />
                        </div>
                        {/* URL + caption */}
                        <div className="flex-1 min-w-0 py-2">
                          <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.8rem", fontWeight: 600, color: "#1A1A1A", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                            {p.caption || "No caption"}
                          </p>
                          <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.7rem", color: "rgba(26,26,26,0.45)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                            {p.url}
                          </p>
                        </div>
                        {/* Delete */}
                        <button
                          onClick={() => onDeletePhoto(p.id)}
                          className="flex-shrink-0 mr-2 p-1.5 rounded transition-colors hover:bg-red-50"
                          style={{ color: "rgba(26,26,26,0.35)" }}
                          aria-label="Delete photo"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

function ItemRow({ text, onDelete }: { text: string; onDelete: () => void }) {
  return (
    <div
      className="flex items-center gap-3 px-3 py-2.5 rounded-sm"
      style={{ backgroundColor: "#F5F5F0", border: "1.5px solid rgba(26,26,26,0.12)" }}
    >
      <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: "#FFE600", border: "1.5px solid #1A1A1A" }} />
      <span className="flex-1 truncate" style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.9rem", fontWeight: 500, color: "#1A1A1A" }}>
        {text}
      </span>
      <button
        onClick={onDelete}
        className="shrink-0 p-1 rounded-sm transition-all hover:opacity-70 active:scale-95"
        style={{ color: "rgba(26,26,26,0.4)", cursor: "pointer", background: "none", border: "none" }}
        aria-label="Delete"
      >
        <Trash2 size={14} strokeWidth={2} />
      </button>
    </div>
  );
}

function formatTime(time: string): string {
  if (!time) return "";
  const [hStr, mStr] = time.split(":");
  const h = parseInt(hStr, 10);
  const m = mStr || "00";
  const ampm = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 || 12;
  return `${h12}:${m} ${ampm}`;
}

function formatEventDate(dateStr: string): string {
  try {
    const [year, month, day] = dateStr.split("-").map(Number);
    return format(new Date(year, month - 1, day), "MMM d, yyyy");
  } catch {
    return dateStr;
  }
}


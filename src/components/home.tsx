import { useState, useCallback } from "react";
import NavBar from "@/components/NavBar";
import SlideshowPanel from "@/components/SlideshowPanel";
import CalendarPanel from "@/components/CalendarPanel";
import InspirePanel from "@/components/InspirePanel";
import AddModal from "@/components/AddModal";
import AboutPage from "@/components/AboutPage";
import DataManagementPage from "@/components/DataManagementPage";
import FeaturesPage from "@/components/FeaturesPage";
import TermsPage from "@/components/TermsPage";
import PrivacyPage from "@/components/PrivacyPage";
import SiteFooter from "@/components/SiteFooter";
import { SlideshowItem, CalendarEvent, InspirationQuote, Goal, PositiveWord, StudyPair, QuizPair, NewsHeadline, PhotoItem } from "@/types/app";
import {
  getSlideshowItems,
  saveSlideshowItems,
  getCalendarEvents,
  saveCalendarEvents,
  getInspirationQuotes,
  saveInspirationQuotes,
  getGoals,
  saveGoals,
  getPositiveWords,
  savePositiveWords,
  getStudyPairs,
  saveStudyPairs,
  getQuizPairs,
  saveQuizPairs,
  getNewsHeadlines,
  saveNewsHeadlines,
  getPhotoItems,
  savePhotoItems,
} from "@/lib/storage";

type View = "home" | "display" | "about" | "data" | "inspire" | "features" | "terms" | "privacy";

const VALID_VIEWS: View[] = ["home", "display", "about", "data", "inspire", "features", "terms", "privacy"];

function getInitialView(): View {
  const saved = sessionStorage.getItem("currentView") as View | null;
  if (saved && VALID_VIEWS.includes(saved)) return saved;
  return "display";
}

export default function Home() {
  const [view, setView] = useState<View>(getInitialView);

  const handleSetView = (v: View) => {
    sessionStorage.setItem("currentView", v);
    setView(v);
  };
  const [showModal, setShowModal] = useState(false);
  const [slideshowItems, setSlideshowItems] = useState<SlideshowItem[]>(() =>
    getSlideshowItems()
  );
  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>(() =>
    getCalendarEvents()
  );
  const [inspirationQuotes, setInspirationQuotes] = useState<InspirationQuote[]>(() =>
    getInspirationQuotes()
  );
  const [goals, setGoals] = useState<Goal[]>(() => getGoals());
  const [positiveWords, setPositiveWords] = useState<PositiveWord[]>(() => getPositiveWords());
  const [studyPairs, setStudyPairs] = useState<StudyPair[]>(() => getStudyPairs());
  const [quizPairs, setQuizPairs] = useState<QuizPair[]>(() => getQuizPairs());
  const [newsHeadlines, setNewsHeadlines] = useState<NewsHeadline[]>(() => getNewsHeadlines());
  const [photoItems, setPhotoItems] = useState<PhotoItem[]>(() => getPhotoItems());

  const handleAddSlideshow = useCallback((text: string) => {
    const newItem: SlideshowItem = {
      id: crypto.randomUUID(),
      text,
      createdAt: Date.now(),
    };
    setSlideshowItems((prev) => {
      const updated = [...prev, newItem];
      saveSlideshowItems(updated);
      return updated;
    });
  }, []);

  const handleDeleteSlideshow = useCallback((id: string) => {
    setSlideshowItems((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      saveSlideshowItems(updated);
      return updated;
    });
  }, []);

  const handleAddCalendar = useCallback(
    (event: Omit<CalendarEvent, "id" | "createdAt">) => {
      const newEvent: CalendarEvent = {
        id: crypto.randomUUID(),
        ...event,
        createdAt: Date.now(),
      };
      setCalendarEvents((prev) => {
        const updated = [...prev, newEvent];
        saveCalendarEvents(updated);
        return updated;
      });
    },
    []
  );

  const handleDeleteCalendar = useCallback((id: string) => {
    setCalendarEvents((prev) => {
      const updated = prev.filter((e) => e.id !== id);
      saveCalendarEvents(updated);
      return updated;
    });
  }, []);

  const handleDataImported = useCallback(() => {
    setSlideshowItems(getSlideshowItems());
    setCalendarEvents(getCalendarEvents());
    setInspirationQuotes(getInspirationQuotes());
    setGoals(getGoals());
    setPositiveWords(getPositiveWords());
    setStudyPairs(getStudyPairs());
    setQuizPairs(getQuizPairs());
    setNewsHeadlines(getNewsHeadlines());
    setPhotoItems(getPhotoItems());
  }, []);

  const handleAddInspiration = useCallback((text: string, author?: string) => {
    const newQuote: InspirationQuote = {
      id: crypto.randomUUID(),
      text,
      author,
      createdAt: Date.now(),
    };
    setInspirationQuotes((prev) => {
      const updated = [...prev, newQuote];
      saveInspirationQuotes(updated);
      return updated;
    });
  }, []);

  const handleDeleteInspiration = useCallback((id: string) => {
    setInspirationQuotes((prev) => {
      const updated = prev.filter((q) => q.id !== id);
      saveInspirationQuotes(updated);
      return updated;
    });
  }, []);

  const handleAddGoal = useCallback((text: string, deadline?: string) => {
    const newGoal: Goal = {
      id: crypto.randomUUID(),
      text,
      deadline,
      createdAt: Date.now(),
    };
    setGoals((prev) => {
      const updated = [...prev, newGoal];
      saveGoals(updated);
      return updated;
    });
  }, []);

  const handleDeleteGoal = useCallback((id: string) => {
    setGoals((prev) => {
      const updated = prev.filter((g) => g.id !== id);
      saveGoals(updated);
      return updated;
    });
  }, []);

  const handleAddPositiveWord = useCallback((text: string) => {
    const newWord: PositiveWord = {
      id: crypto.randomUUID(),
      text,
      createdAt: Date.now(),
    };
    setPositiveWords((prev) => {
      const updated = [...prev, newWord];
      savePositiveWords(updated);
      return updated;
    });
  }, []);

  const handleDeletePositiveWord = useCallback((id: string) => {
    setPositiveWords((prev) => {
      const updated = prev.filter((w) => w.id !== id);
      savePositiveWords(updated);
      return updated;
    });
  }, []);

  const handleAddStudyPair = useCallback((topic: string, question: string, answer: string) => {
    const newPair: StudyPair = {
      id: crypto.randomUUID(),
      topic,
      question,
      answer,
      createdAt: Date.now(),
    };
    setStudyPairs((prev) => {
      const updated = [...prev, newPair];
      saveStudyPairs(updated);
      return updated;
    });
  }, []);

  const handleDeleteStudyPair = useCallback((id: string) => {
    setStudyPairs((prev) => {
      const updated = prev.filter((p) => p.id !== id);
      saveStudyPairs(updated);
      return updated;
    });
  }, []);

  const handleAddQuizPair = useCallback((question: string, answer: string, delay: number) => {
    const newPair: QuizPair = {
      id: crypto.randomUUID(),
      question,
      answer,
      delay,
      createdAt: Date.now(),
    };
    setQuizPairs((prev) => {
      const updated = [...prev, newPair];
      saveQuizPairs(updated);
      return updated;
    });
  }, []);

  const handleDeleteQuizPair = useCallback((id: string) => {
    setQuizPairs((prev) => {
      const updated = prev.filter((p) => p.id !== id);
      saveQuizPairs(updated);
      return updated;
    });
  }, []);

  const handleNewsHeadlinesChanged = useCallback((headlines: NewsHeadline[]) => {
    saveNewsHeadlines(headlines);
    setNewsHeadlines(headlines);
  }, []);

  const handleAddPhoto = useCallback((url: string, caption?: string) => {
    const newItem: PhotoItem = {
      id: crypto.randomUUID(),
      url,
      caption,
      createdAt: Date.now(),
    };
    setPhotoItems((prev) => {
      const updated = [...prev, newItem];
      savePhotoItems(updated);
      return updated;
    });
  }, []);

  const handleDeletePhoto = useCallback((id: string) => {
    setPhotoItems((prev) => {
      const updated = prev.filter((p) => p.id !== id);
      savePhotoItems(updated);
      return updated;
    });
  }, []);

  // Footer is shown only on non-display views
  const showFooter = view !== "display";

  return (
    <div
      className="flex flex-col"
      style={{ height: "100vh", overflow: showFooter ? "auto" : "hidden", backgroundColor: view === "home" ? "#F5F5F0" : "#1A1A1A" }}
    >
      <NavBar
        view={view}
        onDisplay={() => handleSetView("display")}
        onAdd={() => setShowModal(true)}
        onAbout={() => handleSetView("about")}
        onData={() => handleSetView("data")}
        onFeatures={() => handleSetView("features")}
      />

      {/* Main content area */}
      <div className={showFooter ? "flex-1" : "flex-1 overflow-hidden"}>
        {view === "display" ? (
          <DisplayView
            slideshowItems={slideshowItems}
            calendarEvents={calendarEvents}
            inspirationQuotes={inspirationQuotes}
            goals={goals}
            positiveWords={positiveWords}
            studyPairs={studyPairs}
            quizPairs={quizPairs}
            newsHeadlines={newsHeadlines}
            photoItems={photoItems}
          />
        ) : view === "inspire" ? (
          <InspirePanel
            quotes={inspirationQuotes}
            positiveWords={positiveWords}
            goals={goals}
            onAddQuote={handleAddInspiration}
            onDeleteQuote={handleDeleteInspiration}
            onAddWord={handleAddPositiveWord}
            onDeleteWord={handleDeletePositiveWord}
            onAddGoal={handleAddGoal}
            onDeleteGoal={handleDeleteGoal}
          />
        ) : view === "features" ? (
          <FeaturesPage />
        ) : view === "about" ? (
          <AboutPage />
        ) : view === "data" ? (
          <DataManagementPage onDataImported={handleDataImported} />
        ) : view === "terms" ? (
          <TermsPage />
        ) : view === "privacy" ? (
          <PrivacyPage />
        ) : (
          <LandingView onOpenAdd={() => setShowModal(true)} onDisplay={() => handleSetView("display")} />
        )}
      </div>

      {/* Footer — only on non-display, non-quiz views */}
      {showFooter && <SiteFooter onPrivacy={() => handleSetView("privacy")} onTerms={() => handleSetView("terms")} />}

      {/* Add Modal */}
      {showModal && (
        <AddModal
          slideshowItems={slideshowItems}
          calendarEvents={calendarEvents}
          inspirationQuotes={inspirationQuotes}
          positiveWords={positiveWords}
          goals={goals}
          studyPairs={studyPairs}
          quizPairs={quizPairs}
          photoItems={photoItems}
          newsHeadlines={newsHeadlines}
          onAddSlideshow={handleAddSlideshow}
          onDeleteSlideshow={handleDeleteSlideshow}
          onAddCalendar={handleAddCalendar}
          onDeleteCalendar={handleDeleteCalendar}
          onAddQuote={handleAddInspiration}
          onDeleteQuote={handleDeleteInspiration}
          onAddWord={handleAddPositiveWord}
          onDeleteWord={handleDeletePositiveWord}
          onAddGoal={handleAddGoal}
          onDeleteGoal={handleDeleteGoal}
          onAddStudyPair={handleAddStudyPair}
          onDeleteStudyPair={handleDeleteStudyPair}
          onAddQuizPair={handleAddQuizPair}
          onDeleteQuizPair={handleDeleteQuizPair}
          onAddPhoto={handleAddPhoto}
          onDeletePhoto={handleDeletePhoto}
          onNewsHeadlinesChanged={handleNewsHeadlinesChanged}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}

interface DisplayViewProps {
  slideshowItems: SlideshowItem[];
  calendarEvents: CalendarEvent[];
  inspirationQuotes: InspirationQuote[];
  goals: Goal[];
  positiveWords: PositiveWord[];
  studyPairs: StudyPair[];
  quizPairs: QuizPair[];
  newsHeadlines: NewsHeadline[];
  photoItems: PhotoItem[];
}

function DisplayView({ slideshowItems, calendarEvents, inspirationQuotes, goals, positiveWords, studyPairs, quizPairs, newsHeadlines, photoItems }: DisplayViewProps) {
  // Convert StudyPairs to StudyPhrase format for SlideshowPanel
  const studyPhrasesFromPairs = studyPairs.map((p) => ({
    phrase: p.question,
    translation: p.answer,
  }));

  // Get unique topics for label
  const uniqueTopics = [...new Set(studyPairs.map((p) => p.topic))];
  const studyLabel = uniqueTopics.length === 1 ? uniqueTopics[0] : uniqueTopics.length > 1 ? "Study" : undefined;

  return (
    <div className="flex h-full flex-col md:flex-row">
      {/* Left: Slideshow */}
      <div className="flex-1 md:w-1/2 h-1/2 md:h-full min-h-0">
        <SlideshowPanel
          items={slideshowItems}
          newsHeadlines={newsHeadlines}
          inspireQuotes={inspirationQuotes}
          inspireGoals={goals}
          inspireWords={positiveWords}
          tripleSplitPhrases={studyPhrasesFromPairs.length > 0 ? studyPhrasesFromPairs : undefined}
          tripleSplitLabel={studyLabel}
          tripleSplitCategory={studyLabel}
          quizPairs={quizPairs}
          photoItems={photoItems}
        />
      </div>

      {/* Divider - vertical on desktop */}
      <div
        className="hidden md:block"
        style={{ width: "4px", backgroundColor: "#1A1A1A", flexShrink: 0 }}
      />
      {/* Divider - horizontal on mobile */}
      <div
        className="block md:hidden"
        style={{ height: "4px", backgroundColor: "#1A1A1A", flexShrink: 0 }}
      />

      {/* Right: Calendar */}
      <div className="flex-1 md:w-1/2 h-1/2 md:h-full min-h-0">
        <CalendarPanel events={calendarEvents} />
      </div>
    </div>
  );
}

interface LandingViewProps {
  onOpenAdd: () => void;
  onDisplay: () => void;
}

function LandingView({ onOpenAdd, onDisplay }: LandingViewProps) {
  return (
    <div
      className="flex flex-col items-center justify-center h-full"
      style={{ backgroundColor: "#F5F5F0" }}
    >
      <div className="text-center px-8">
        <div
          className="mb-6 mx-auto"
          style={{
            width: "64px",
            height: "64px",
            backgroundColor: "#FFE600",
            borderRadius: "4px",
            border: "3px solid #1A1A1A",
          }}
        />
        <h1
          style={{
            fontFamily: "'Bricolage Grotesque', sans-serif",
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontWeight: 800,
            color: "#1A1A1A",
            letterSpacing: "-0.03em",
            lineHeight: 1,
            marginBottom: "16px",
          }}
        >
          Your Command Center
        </h1>
        <p
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "1rem",
            fontWeight: 500,
            color: "rgba(26,26,26,0.5)",
            marginBottom: "32px",
            maxWidth: "360px",
            margin: "0 auto 32px",
          }}
        >
          Add reminders and calendar events, then hit Display to see them in full-screen split view.
        </p>
        <div className="flex gap-3 justify-center">
          <button
            onClick={onOpenAdd}
            className="flex items-center gap-2 px-6 py-3 rounded-sm transition-transform active:scale-95"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "0.9rem",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              backgroundColor: "#FFE600",
              color: "#1A1A1A",
              border: "2px solid #1A1A1A",
              cursor: "pointer",
            }}
          >
            + Add Content
          </button>
          <button
            onClick={onDisplay}
            className="flex items-center gap-2 px-6 py-3 rounded-sm transition-transform active:scale-95"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "0.9rem",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              backgroundColor: "transparent",
              color: "#1A1A1A",
              border: "2px solid rgba(26,26,26,0.3)",
              cursor: "pointer",
            }}
          >
            ↗ Display
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Inline Inspire Display Panel ───────────────────────────────────────────
interface InspireDisplayPanelProps {
  quotes: InspirationQuote[];
  goals: Goal[];
  positiveWords: PositiveWord[];
}

function InspireDisplayPanel({ quotes, goals, positiveWords }: InspireDisplayPanelProps) {
  const isEmpty = quotes.length === 0 && goals.length === 0 && positiveWords.length === 0;

  return (
    <div
      className="h-full overflow-auto p-8"
      style={{ backgroundColor: "#F5F5F0", fontFamily: "'Space Grotesk', sans-serif" }}
    >
      {isEmpty ? (
        <div className="flex flex-col items-center justify-center h-full">
          <p style={{ color: "rgba(26,26,26,0.35)", fontSize: "1rem", fontWeight: 500 }}>
            No inspiration content yet — add quotes, goals, or words via Inspire.
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {quotes.length > 0 && (
            <section>
              <h2 style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontWeight: 800,
                fontSize: "1.1rem",
                letterSpacing: "-0.02em",
                color: "#1A1A1A",
                marginBottom: "12px",
                textTransform: "uppercase",
              }}>
                ✦ Quotes
              </h2>
              <div className="space-y-3">
                {quotes.map((q) => (
                  <div
                    key={q.id}
                    style={{
                      borderLeft: "4px solid #FFE600",
                      paddingLeft: "14px",
                      paddingTop: "6px",
                      paddingBottom: "6px",
                    }}
                  >
                    <p style={{ color: "#1A1A1A", fontWeight: 600, fontSize: "0.95rem", lineHeight: 1.45 }}>
                      "{q.text}"
                    </p>
                    {q.author && (
                      <p style={{ color: "rgba(26,26,26,0.5)", fontSize: "0.8rem", marginTop: "4px" }}>
                        — {q.author}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {goals.length > 0 && (
            <section>
              <h2 style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontWeight: 800,
                fontSize: "1.1rem",
                letterSpacing: "-0.02em",
                color: "#1A1A1A",
                marginBottom: "12px",
                textTransform: "uppercase",
              }}>
                ◎ Goals
              </h2>
              <div className="space-y-2">
                {goals.map((g) => (
                  <div
                    key={g.id}
                    style={{
                      borderLeft: "4px solid #FFE600",
                      paddingLeft: "14px",
                      paddingTop: "6px",
                      paddingBottom: "6px",
                    }}
                  >
                    <p style={{ color: "#1A1A1A", fontWeight: 600, fontSize: "0.95rem" }}>
                      {g.text}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {positiveWords.length > 0 && (
            <section>
              <h2 style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontWeight: 800,
                fontSize: "1.1rem",
                letterSpacing: "-0.02em",
                color: "#1A1A1A",
                marginBottom: "12px",
                textTransform: "uppercase",
              }}>
                ◆ Positive Words
              </h2>
              <div className="flex flex-wrap gap-2">
                {positiveWords.map((w) => (
                  <span
                    key={w.id}
                    style={{
                      backgroundColor: "#FFE600",
                      color: "#1A1A1A",
                      fontWeight: 700,
                      fontSize: "0.85rem",
                      padding: "5px 12px",
                      letterSpacing: "0.04em",
                      textTransform: "uppercase",
                    }}
                  >
                    {w.text}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}

import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { SlideshowItem, InspirationQuote, Goal, PositiveWord, QuizPair, NewsHeadline, PhotoItem } from "@/types/app";
import { StudyPhrase } from "@/lib/studyData";

interface SlideshowPanelProps {
  items: SlideshowItem[];
  newsHeadlines?: NewsHeadline[];
  studyPhrases?: StudyPhrase[];
  studyLabel?: string;
  studyCategory?: string;
  splitPhrases?: StudyPhrase[];
  splitLabel?: string;
  splitCategory?: string;
  // Triple split: reminders + study + inspire
  tripleSplitPhrases?: StudyPhrase[];
  tripleSplitLabel?: string;
  tripleSplitCategory?: string;
  inspireQuotes?: InspirationQuote[];
  inspireGoals?: Goal[];
  inspireWords?: PositiveWord[];
  // Reminders + Inspire 2-way split (no study)
  remindInspireMode?: boolean;
  quizPairs?: QuizPair[];
  photoItems?: PhotoItem[];
}

type SlideItem =
  | { kind: "reminder"; text: string }
  | { kind: "news"; title: string; feedTitle: string; link: string }
  | { kind: "study"; phrase: string; translation: string; category?: string }
  | { kind: "inspire"; subtype: "quote" | "goal" | "word"; text: string; author?: string }
  | { kind: "quiz"; question: string; answer: string; delay: number }
  | { kind: "photo"; url: string; caption?: string };

export default function SlideshowPanel({
  items,
  newsHeadlines = [],
  studyPhrases,
  studyLabel,
  studyCategory,
  splitPhrases,
  splitLabel,
  splitCategory,
  tripleSplitPhrases,
  tripleSplitLabel,
  tripleSplitCategory,
  inspireQuotes = [],
  inspireGoals = [],
  inspireWords = [],
  remindInspireMode = false,
  quizPairs = [],
  photoItems = [],
}: SlideshowPanelProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Quiz phase state: null = not on a quiz slide, otherwise tracks question/answer phase
  const [quizPhase, setQuizPhase] = useState<"question" | "countdown" | "answer" | null>(null);
  const [quizCountdown, setQuizCountdown] = useState(0);
  const quizIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const quizTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Determine mode
  const isStudyMode = studyPhrases && studyPhrases.length > 0;
  const isSplitMode = splitPhrases && splitPhrases.length > 0;
  const isTripleSplitMode = tripleSplitPhrases && tripleSplitPhrases.length > 0;

  // Build interleaved split deck: reminder, phrase, reminder, phrase, …
  const splitDeck = useMemo<SlideItem[]>(() => {
    if (!isSplitMode || !splitPhrases) return [];
    const result: SlideItem[] = [];
    const reminderSlides: SlideItem[] = items.map((item) => ({
      kind: "reminder",
      text: item.text,
    }));
    const phraseSlides: SlideItem[] = splitPhrases.map((p) => ({
      kind: "study",
      phrase: p.phrase,
      translation: p.translation,
      category: splitCategory,
    }));
    // interleave: one reminder per phrase (or fewer if reminders run out, cycle them)
    const maxLen = Math.max(reminderSlides.length, phraseSlides.length);
    for (let i = 0; i < maxLen; i++) {
      if (reminderSlides.length > 0) {
        result.push(reminderSlides[i % reminderSlides.length]);
      }
      result.push(phraseSlides[i % phraseSlides.length]);
    }
    return result;
  }, [isSplitMode, splitPhrases, items, splitCategory]);

  // Build triple deck: reminder, study phrase, inspire item, quiz …
  const tripleDeck = useMemo<SlideItem[]>(() => {
    if (!isTripleSplitMode || !tripleSplitPhrases) return [];

    const reminderSlides: SlideItem[] = items.map((item) => ({
      kind: "reminder",
      text: item.text,
    }));
    const phraseSlides: SlideItem[] = tripleSplitPhrases.map((p) => ({
      kind: "study",
      phrase: p.phrase,
      translation: p.translation,
      category: tripleSplitCategory,
    }));

    const allInspireSlides: SlideItem[] = [
      ...inspireQuotes.map((q): SlideItem => ({ kind: "inspire", subtype: "quote", text: q.text, author: q.author })),
      ...inspireGoals.map((g): SlideItem => ({ kind: "inspire", subtype: "goal", text: g.text })),
      ...inspireWords.map((w): SlideItem => ({ kind: "inspire", subtype: "word", text: w.text })),
    ].filter((s) => Boolean((s as { text?: string }).text?.trim()));

    const quizSlides: SlideItem[] = quizPairs.map((p): SlideItem => ({
      kind: "quiz",
      question: p.question,
      answer: p.answer,
      delay: p.delay ?? 5,
    }));

    // If no inspire items, fall back to 2-way interleave
    const photoSlides: SlideItem[] = photoItems.map((p): SlideItem => ({
      kind: "photo",
      url: p.url,
      caption: p.caption,
    }));

    if (allInspireSlides.length === 0) {
      const result: SlideItem[] = [];
      const maxLen = Math.max(reminderSlides.length, phraseSlides.length);
      for (let i = 0; i < maxLen; i++) {
        if (reminderSlides.length > 0) result.push(reminderSlides[i % reminderSlides.length]);
        result.push(phraseSlides[i % phraseSlides.length]);
      }
      // Interleave quiz slides every ~3 slides
      const afterQuiz2 = (() => {
        if (quizSlides.length === 0) return result;
        const base = [...result];
        const final: SlideItem[] = [];
        let qi = 0;
        for (let i = 0; i < base.length; i++) {
          final.push(base[i]);
          if ((i + 1) % 3 === 0 && qi < quizSlides.length) final.push(quizSlides[qi++]);
        }
        while (qi < quizSlides.length) final.push(quizSlides[qi++]);
        return final;
      })();
      // Interleave photo slides every ~3 slides
      if (photoSlides.length === 0) return afterQuiz2;
      if (afterQuiz2.length === 0) return photoSlides;
      const withP: SlideItem[] = [];
      let pi2 = 0;
      for (let i = 0; i < afterQuiz2.length; i++) {
        withP.push(afterQuiz2[i]);
        if ((i + 1) % 3 === 0 && pi2 < photoSlides.length) withP.push(photoSlides[pi2++]);
      }
      while (pi2 < photoSlides.length) withP.push(photoSlides[pi2++]);
      return withP;
    }

    // 3-way round-robin: reminder → study → inspire → reminder → …
    const result: SlideItem[] = [];
    const maxLen = Math.max(reminderSlides.length, phraseSlides.length, allInspireSlides.length);
    for (let i = 0; i < maxLen; i++) {
      if (reminderSlides.length > 0) result.push(reminderSlides[i % reminderSlides.length]);
      result.push(phraseSlides[i % phraseSlides.length]);
      result.push(allInspireSlides[i % allInspireSlides.length]);
    }

    // Interleave quiz slides every ~3 slides
    const afterQuiz = (() => {
      if (quizSlides.length === 0) return result;
      const base = [...result];
      const final: SlideItem[] = [];
      let qi = 0;
      for (let i = 0; i < base.length; i++) {
        final.push(base[i]);
        if ((i + 1) % 3 === 0 && qi < quizSlides.length) final.push(quizSlides[qi++]);
      }
      while (qi < quizSlides.length) final.push(quizSlides[qi++]);
      return final;
    })();

    // Interleave photo slides every ~3 slides (photoSlides declared above)
    if (photoSlides.length === 0) return afterQuiz;
    if (afterQuiz.length === 0) return photoSlides;
    const withPhotos: SlideItem[] = [];
    let pi = 0;
    for (let i = 0; i < afterQuiz.length; i++) {
      withPhotos.push(afterQuiz[i]);
      if ((i + 1) % 3 === 0 && pi < photoSlides.length) withPhotos.push(photoSlides[pi++]);
    }
    while (pi < photoSlides.length) withPhotos.push(photoSlides[pi++]);
    // Remove any slides that would render blank
    return withPhotos.filter((s) => {
      if (s.kind === "inspire") return Boolean((s as { text?: string }).text?.trim());
      if (s.kind === "reminder") return Boolean((s as { text?: string }).text?.trim());
      if (s.kind === "study") return Boolean((s as { phrase?: string }).phrase?.trim());
      if (s.kind === "quiz") return Boolean((s as { question?: string }).question?.trim());
      if (s.kind === "photo") return Boolean((s as { url?: string }).url?.trim());
      return true;
    });
  }, [isTripleSplitMode, tripleSplitPhrases, items, tripleSplitCategory, inspireQuotes, inspireGoals, inspireWords, quizPairs, photoItems]);

  // Build Remind+Inspire deck: reminder, inspire, reminder, inspire, …
  const remindInspireDeck = useMemo<SlideItem[]>(() => {
    if (!remindInspireMode) return [];
    const reminderSlides: SlideItem[] = items.map((item) => ({ kind: "reminder", text: item.text }));
    const allInspireSlides: SlideItem[] = [
      ...inspireQuotes.map((q): SlideItem => ({ kind: "inspire", subtype: "quote", text: q.text, author: q.author })),
      ...inspireGoals.map((g): SlideItem => ({ kind: "inspire", subtype: "goal", text: g.text })),
      ...inspireWords.map((w): SlideItem => ({ kind: "inspire", subtype: "word", text: w.text })),
    ].filter((s) => Boolean((s as { text?: string }).text?.trim()));
    if (allInspireSlides.length === 0) return reminderSlides;
    if (reminderSlides.length === 0) return allInspireSlides;
    const result: SlideItem[] = [];
    const maxLen = Math.max(reminderSlides.length, allInspireSlides.length);
    for (let i = 0; i < maxLen; i++) {
      result.push(reminderSlides[i % reminderSlides.length]);
      result.push(allInspireSlides[i % allInspireSlides.length]);
    }
    return result;
  }, [remindInspireMode, items, inspireQuotes, inspireGoals, inspireWords]);

  // Build base deck: reminders + news + inspire + quiz + photo items interleaved
  const baseDeck = useMemo<SlideItem[]>(() => {
    const reminderSlides: SlideItem[] = items.map((item) => ({ kind: "reminder", text: item.text }));
    const newsSlides: SlideItem[] = newsHeadlines.map((h) => ({
      kind: "news",
      title: h.title,
      feedTitle: h.feedTitle,
      link: h.link,
    }));
    const allInspireSlides: SlideItem[] = [
      ...inspireQuotes.map((q): SlideItem => ({ kind: "inspire", subtype: "quote", text: q.text, author: q.author })),
      ...inspireGoals.map((g): SlideItem => ({ kind: "inspire", subtype: "goal", text: g.text })),
      ...inspireWords.map((w): SlideItem => ({ kind: "inspire", subtype: "word", text: w.text })),
    ].filter((s) => Boolean((s as { text?: string }).text?.trim()));
    const quizSlides: SlideItem[] = quizPairs.map((p): SlideItem => ({
      kind: "quiz",
      question: p.question,
      answer: p.answer,
      delay: p.delay ?? 5,
    }));
    const photoSlides: SlideItem[] = photoItems.map((p): SlideItem => ({
      kind: "photo",
      url: p.url,
      caption: p.caption,
    }));

    // Combine reminders and news, interleaving news every 2 reminders
    const combined: SlideItem[] = [];
    let ni = 0;
    for (let i = 0; i < reminderSlides.length; i++) {
      combined.push(reminderSlides[i]);
      if ((i + 1) % 2 === 0 && ni < newsSlides.length) {
        combined.push(newsSlides[ni++]);
      }
    }
    while (ni < newsSlides.length) combined.push(newsSlides[ni++]);
    const base = combined.length > 0 ? combined : newsSlides;

    // Interleave inspire slides
    const withInspire = (() => {
      if (allInspireSlides.length === 0) return base;
      if (base.length === 0) return allInspireSlides;
      const result: SlideItem[] = [];
      const maxLen = Math.max(base.length, allInspireSlides.length);
      for (let i = 0; i < maxLen; i++) {
        result.push(base[i % base.length]);
        result.push(allInspireSlides[i % allInspireSlides.length]);
      }
      return result;
    })();

    // Interleave photo slides every ~3 non-photo slides
    const withPhotos = (() => {
      if (photoSlides.length === 0) return withInspire;
      if (withInspire.length === 0) return photoSlides;
      const result: SlideItem[] = [];
      let pi = 0;
      for (let i = 0; i < withInspire.length; i++) {
        result.push(withInspire[i]);
        if ((i + 1) % 3 === 0 && pi < photoSlides.length) result.push(photoSlides[pi++]);
      }
      while (pi < photoSlides.length) result.push(photoSlides[pi++]);
      return result;
    })();

    if (quizSlides.length === 0) return withPhotos;
    if (withPhotos.length === 0) return quizSlides;
    // Interleave quiz slides every ~3 non-quiz slides
    const result: SlideItem[] = [];
    let qi = 0;
    for (let i = 0; i < withPhotos.length; i++) {
      result.push(withPhotos[i]);
      if ((i + 1) % 3 === 0 && qi < quizSlides.length) {
        result.push(quizSlides[qi++]);
      }
    }
    // Append remaining quiz slides
    while (qi < quizSlides.length) result.push(quizSlides[qi++]);
    // Remove any slides that would render blank
    return result.filter((s) => {
      if (s.kind === "inspire") return Boolean((s as { text?: string }).text?.trim());
      if (s.kind === "reminder") return Boolean((s as { text?: string }).text?.trim());
      if (s.kind === "news") return Boolean((s as { title?: string }).title?.trim());
      if (s.kind === "quiz") return Boolean((s as { question?: string }).question?.trim());
      if (s.kind === "photo") return Boolean((s as { url?: string }).url?.trim());
      return true;
    });
  }, [items, newsHeadlines, inspireQuotes, inspireGoals, inspireWords, quizPairs, photoItems]);

  const displayItems = isStudyMode ? studyPhrases! : items;
  const totalCount = remindInspireMode
    ? remindInspireDeck.length
    : isTripleSplitMode
    ? tripleDeck.length
    : isSplitMode
    ? splitDeck.length
    : isStudyMode
    ? displayItems.length
    : baseDeck.length;

  // Reset index when switching modes or items change
  useEffect(() => {
    setCurrentIndex(0);
    setVisible(true);
  }, [isStudyMode, studyLabel, isSplitMode, splitLabel, isTripleSplitMode, tripleSplitLabel, remindInspireMode]);

  useEffect(() => {
    if (!isStudyMode && !isSplitMode && !isTripleSplitMode && !remindInspireMode && currentIndex >= baseDeck.length && baseDeck.length > 0) {
      setCurrentIndex(0);
    }
  }, [baseDeck, currentIndex, isStudyMode, isSplitMode, isTripleSplitMode, remindInspireMode]);

  // Helper to get current slide in whatever mode is active
  const getCurrentSlide = useCallback((): SlideItem | null => {
    if (remindInspireMode) return remindInspireDeck[currentIndex] ?? remindInspireDeck[0] ?? null;
    if (isTripleSplitMode) return tripleDeck[currentIndex] ?? tripleDeck[0] ?? null;
    if (isSplitMode) return splitDeck[currentIndex] ?? splitDeck[0] ?? null;
    if (isStudyMode) return null; // study mode has no quiz slides
    return baseDeck[currentIndex] ?? baseDeck[0] ?? null;
  }, [remindInspireMode, remindInspireDeck, isTripleSplitMode, tripleDeck, isSplitMode, splitDeck, isStudyMode, baseDeck, currentIndex]);

  const clearQuizTimers = useCallback(() => {
    if (quizIntervalRef.current) clearInterval(quizIntervalRef.current);
    if (quizTimeoutRef.current) clearTimeout(quizTimeoutRef.current);
    quizIntervalRef.current = null;
    quizTimeoutRef.current = null;
  }, []);

  // Keep a ref to getCurrentSlide so the effect doesn't re-fire when the deck rebuilds
  const getCurrentSlideRef = useRef(getCurrentSlide);
  useEffect(() => { getCurrentSlideRef.current = getCurrentSlide; }, [getCurrentSlide]);

  const fadeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Auto-advance effect — skips quiz slides (they handle their own timing)
  useEffect(() => {
    if (totalCount <= 1) return;
    const slide = getCurrentSlideRef.current();
    if (slide?.kind === "quiz") return; // quiz slide handles its own advance

    const advance = () => {
      setVisible(false);
      fadeTimerRef.current = setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % totalCount);
        setVisible(true);
      }, 400);
    };

    timerRef.current = setTimeout(advance, 5000);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (fadeTimerRef.current) {
        clearTimeout(fadeTimerRef.current);
        fadeTimerRef.current = null;
        // Ensure we're visible after cleanup so screen never stays black
        setVisible(true);
      }
    };
  }, [currentIndex, totalCount]);

  // Quiz slide logic: when we land on a quiz slide, run question→countdown→answer→advance
  useEffect(() => {
    const slide = getCurrentSlideRef.current();
    if (slide?.kind !== "quiz") {
      setQuizPhase(null);
      clearQuizTimers();
      return;
    }
    // Start quiz sequence
    setQuizPhase("question");
    setQuizCountdown(slide.delay);
    // After 1.5s showing question, start countdown
    quizTimeoutRef.current = setTimeout(() => {
      setQuizPhase("countdown");
      let remaining = slide.delay;
      setQuizCountdown(remaining);
      quizIntervalRef.current = setInterval(() => {
        remaining -= 1;
        setQuizCountdown(remaining);
        if (remaining <= 0) {
          clearInterval(quizIntervalRef.current!);
          quizIntervalRef.current = null;
          // Fade and reveal answer
          setVisible(false);
          quizTimeoutRef.current = setTimeout(() => {
            setQuizPhase("answer");
            setVisible(true);
            // After showing answer for 4s, advance
            quizTimeoutRef.current = setTimeout(() => {
              setVisible(false);
              fadeTimerRef.current = setTimeout(() => {
                setQuizPhase(null);
                setCurrentIndex((prev) => (prev + 1) % totalCount);
                setVisible(true);
              }, 400);
            }, 4000);
          }, 350);
        }
      }, 1000);
    }, 1500);

    return () => {
      clearQuizTimers();
      setVisible(true); // never leave screen black on cleanup
    };
  }, [currentIndex, clearQuizTimers, totalCount]);

  // Empty state (non-study, non-split mode)
  if (!isStudyMode && !isSplitMode && !isTripleSplitMode && !remindInspireMode && baseDeck.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center h-full select-none"
        style={{ backgroundColor: "#FFE600" }}
      >
        <p
          className="text-center px-8"
          style={{
            fontFamily: "'Bricolage Grotesque', sans-serif",
            fontSize: "clamp(1.5rem, 4vw, 3rem)",
            fontWeight: 700,
            color: "rgba(26,26,26,0.35)",
            lineHeight: 1.2,
          }}
        >
          No reminders yet.
          <br />
          <span style={{ fontSize: "clamp(1rem, 2.5vw, 1.75rem)", fontWeight: 600 }}>
            Click Add to get started.
          </span>
        </p>
      </div>
    );
  }

  // ── REMIND + INSPIRE MODE ───────────────────────────────────────────────────
  if (remindInspireMode) {
    const slide = remindInspireDeck[currentIndex] ?? remindInspireDeck[0];
    const isReminderSlide = slide?.kind === "reminder";

    if (!slide) {
      return (
        <div className="flex flex-col items-center justify-center h-full select-none" style={{ backgroundColor: "#FFE600" }}>
          <p className="text-center px-8" style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: "clamp(1.5rem, 4vw, 3rem)", fontWeight: 700, color: "rgba(26,26,26,0.35)", lineHeight: 1.2 }}>
            No content yet.<br />
            <span style={{ fontSize: "clamp(1rem, 2.5vw, 1.75rem)", fontWeight: 600 }}>Add reminders or inspire content.</span>
          </p>
        </div>
      );
    }

    return (
      <div className="relative flex flex-col items-center justify-center h-full select-none overflow-hidden" style={{ backgroundColor: "#FFE600" }}>
        {/* Slide content */}
        <div className="flex flex-col items-center justify-center w-full px-8 md:px-14 text-center" style={{ opacity: visible ? 1 : 0, transition: "opacity 0.35s ease-in-out", gap: "clamp(10px, 2vw, 24px)" }}>
        {isReminderSlide ? (
            <>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(0.7rem, 1.4vw, 1.2rem)", fontWeight: 800, color: "#1A1A1A", letterSpacing: "0.15em", textTransform: "uppercase", margin: 0, opacity: 0.85 }}>
                TO DO
              </p>
              <p style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: "clamp(2rem, 8vw, 9vw)", fontWeight: 800, color: "#1A1A1A", lineHeight: 1.05, letterSpacing: "-0.02em", wordBreak: "break-word", maxWidth: "100%", margin: 0 }}>
                {(slide as { kind: "reminder"; text: string }).text}
              </p>
            </>
          ) : (
            <>
              {(slide as { kind: "inspire"; subtype: string }).subtype === "goal" && (
                <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(0.7rem, 1.4vw, 1.2rem)", fontWeight: 800, color: "#0057FF", letterSpacing: "0.15em", textTransform: "uppercase", margin: 0, opacity: 0.85 }}>
                  GOAL
                </p>
              )}
              <p style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: "clamp(1.8rem, 6vw, 7vw)", fontWeight: 800, color: "#1A1A1A", lineHeight: 1.08, letterSpacing: "-0.02em", wordBreak: "break-word", maxWidth: "100%", margin: 0, fontStyle: ((slide as { kind: "inspire"; text?: string }).text?.length ?? 0) > 60 ? "italic" : "normal" }}>
                {(slide as { kind: "inspire"; text?: string }).text ?? ""}
              </p>
              {(slide as { kind: "inspire"; author?: string }).author && (
                <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(0.85rem, 2vw, 2.2vw)", fontWeight: 600, color: "rgba(26,26,26,0.5)", letterSpacing: "0.04em", textTransform: "uppercase", margin: 0 }}>
                  — {(slide as { kind: "inspire"; author?: string }).author}
                </p>
              )}
            </>
          )}
        </div>

        {/* Slide counter */}
        <div className="absolute bottom-6 left-0 right-0 flex items-center justify-center gap-3">
          <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.85rem", fontWeight: 600, color: "rgba(26,26,26,0.5)", letterSpacing: "0.05em" }}>
            {currentIndex + 1} / {totalCount}
          </span>
        </div>
      </div>
    );
  }

  // ── SPLIT MODE ──────────────────────────────────────────────────────────────
  if (isSplitMode) {
    const slide = splitDeck[currentIndex] ?? splitDeck[0];
    const isReminderSlide = slide?.kind === "reminder";

    return (
      <div
        className="relative flex flex-col items-center justify-center h-full select-none overflow-hidden"
        style={{ backgroundColor: "#FFE600" }}
      >
        {/* Mode badge removed */}
        {false && <div className="absolute top-5 left-0 right-0 flex justify-center gap-2">
          <span
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "0.62rem",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: isReminderSlide ? "#1A1A1A" : "rgba(26,26,26,0.45)",
              backgroundColor: isReminderSlide ? "rgba(26,26,26,0.15)" : "rgba(26,26,26,0.08)",
              padding: "3px 10px",
              borderRadius: "2px",
              transition: "all 0.3s ease",
            }}
          >
            Reminder
          </span>
          <span
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "0.62rem",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: !isReminderSlide ? "#1A1A1A" : "rgba(26,26,26,0.45)",
              backgroundColor: !isReminderSlide ? "rgba(26,26,26,0.15)" : "rgba(26,26,26,0.08)",
              padding: "3px 10px",
              borderRadius: "2px",
              transition: "all 0.3s ease",
            }}
          >
            {splitCategory ?? splitLabel ?? "Study"}
          </span>
        </div>}

        {/* Slide content */}
        <div
          className="flex flex-col items-center justify-center w-full px-8 md:px-14 text-center"
          style={{
            opacity: visible ? 1 : 0,
            transition: "opacity 0.35s ease-in-out",
            gap: "clamp(10px, 2vw, 24px)",
          }}
        >
          {isReminderSlide ? (
            // Reminder slide
            <>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(0.7rem, 1.4vw, 1.2rem)", fontWeight: 800, color: "#1A1A1A", letterSpacing: "0.15em", textTransform: "uppercase", margin: 0, opacity: 0.85 }}>
                TO DO
              </p>
              <p
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: "clamp(2rem, 8vw, 9vw)",
                  fontWeight: 800,
                  color: "#1A1A1A",
                  lineHeight: 1.05,
                  letterSpacing: "-0.02em",
                  wordBreak: "break-word",
                  maxWidth: "100%",
                  margin: 0,
                }}
              >
                {(slide as { kind: "reminder"; text: string }).text}
              </p>
            </>
          ) : (
            // Study phrase slide
            <>
              {(slide as { kind: "study"; phrase: string; translation: string; category?: string }).category && (
                <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(0.7rem, 1.4vw, 1.2rem)", fontWeight: 800, color: "#1A1A1A", letterSpacing: "0.15em", textTransform: "uppercase", margin: 0, opacity: 0.55 }}>
                  {(slide as { kind: "study"; phrase: string; translation: string; category?: string }).category}
                </p>
              )}
              <p
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: "clamp(1.6rem, 5vw, 6vw)",
                  fontWeight: 800,
                  color: "#1A1A1A",
                  lineHeight: 1.08,
                  letterSpacing: "-0.02em",
                  wordBreak: "break-word",
                  maxWidth: "100%",
                  margin: 0,
                }}
              >
                {(slide as { kind: "study"; phrase: string; translation: string }).phrase}
              </p>
              <div
                style={{
                  width: "clamp(28px, 5vw, 56px)",
                  height: "3px",
                  backgroundColor: "rgba(26,26,26,0.25)",
                  borderRadius: "2px",
                  flexShrink: 0,
                }}
              />
              <p
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "clamp(0.9rem, 2.2vw, 2.6vw)",
                  fontWeight: 600,
                  color: "rgba(26,26,26,0.65)",
                  lineHeight: 1.3,
                  letterSpacing: "-0.01em",
                  wordBreak: "break-word",
                  maxWidth: "100%",
                  margin: 0,
                }}
              >
                {(slide as { kind: "study"; phrase: string; translation: string }).translation}
              </p>
            </>
          )}
        </div>

        {/* Slide counter */}
        <div className="absolute bottom-6 left-0 right-0 flex items-center justify-center gap-3">
          <span
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "0.85rem",
              fontWeight: 600,
              color: "rgba(26,26,26,0.5)",
              letterSpacing: "0.05em",
            }}
          >
            {currentIndex + 1} / {totalCount}
          </span>
        </div>
      </div>
    );
  }

  // ── TRIPLE SPLIT MODE ──────────────────────────────────────────────────────
  if (isTripleSplitMode) {
    const slide = tripleDeck[currentIndex] ?? tripleDeck[0];
    const isReminderSlide = slide?.kind === "reminder";
    const isStudySlide = slide?.kind === "study";
    const isInspireSlide = slide?.kind === "inspire";
    const isQuizSlide = slide?.kind === "quiz";
    const isPhotoSlide = slide?.kind === "photo";
    const tripleQuizBg = quizPhase === "answer" ? "#FFE600" : "#1A1A1A";

    return (
      <div
        className="relative flex flex-col items-center justify-center h-full select-none overflow-hidden"
        style={{ backgroundColor: isQuizSlide ? tripleQuizBg : isPhotoSlide ? "#1A1A1A" : "#FFE600", transition: "background-color 0.4s ease" }}
      >
        {/* Slide content */}
        <div
          className="flex flex-col items-center justify-center w-full px-8 md:px-14 text-center"
          style={{
            opacity: visible ? 1 : 0,
            transition: "opacity 0.35s ease-in-out",
            gap: "clamp(10px, 2vw, 24px)",
            minHeight: "60%",
          }}
        >
          {isQuizSlide ? (
            <>
              <p style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "clamp(0.65rem, 1.2vw, 1rem)",
                fontWeight: 800,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                margin: 0,
                color: quizPhase === "answer" ? "rgba(26,26,26,0.6)" : quizPhase === "countdown" ? "#FFE600" : "rgba(255,255,255,0.5)",
              }}>
                {quizPhase === "answer" ? "Answer" : "Question"}
              </p>
              <p style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: "clamp(2rem, 8vw, 9vw)",
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: "-0.025em",
                wordBreak: "break-word",
                maxWidth: "100%",
                margin: 0,
                color: quizPhase === "answer" ? "#1A1A1A" : "#FFFFFF",
              }}>
                {quizPhase === "answer"
                  ? (slide as { kind: "quiz"; answer: string }).answer
                  : (slide as { kind: "quiz"; question: string }).question}
              </p>
            </>
          ) : isReminderSlide ? (
            <>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(0.7rem, 1.4vw, 1.2rem)", fontWeight: 800, color: "#1A1A1A", letterSpacing: "0.15em", textTransform: "uppercase", margin: 0, opacity: 0.85 }}>
                TO DO
              </p>
              <p
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: "clamp(2rem, 8vw, 9vw)",
                  fontWeight: 800,
                  color: "#1A1A1A",
                  lineHeight: 1.05,
                  letterSpacing: "-0.02em",
                  wordBreak: "break-word",
                  maxWidth: "100%",
                  margin: 0,
                }}
              >
                {(slide as { kind: "reminder"; text: string }).text}
              </p>
            </>
          ) : isStudySlide ? (
            <>
              {(slide as { kind: "study"; phrase: string; translation: string; category?: string }).category && (
                <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(0.7rem, 1.4vw, 1.2rem)", fontWeight: 800, color: "#1A1A1A", letterSpacing: "0.15em", textTransform: "uppercase", margin: 0, opacity: 0.55 }}>
                  {(slide as { kind: "study"; phrase: string; translation: string; category?: string }).category}
                </p>
              )}
              <p
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: "clamp(1.6rem, 5vw, 6vw)",
                  fontWeight: 800,
                  color: "#1A1A1A",
                  lineHeight: 1.08,
                  letterSpacing: "-0.02em",
                  wordBreak: "break-word",
                  maxWidth: "100%",
                  margin: 0,
                }}
              >
                {(slide as { kind: "study"; phrase: string; translation: string }).phrase}
              </p>
              <div
                style={{
                  width: "clamp(28px, 5vw, 56px)",
                  height: "3px",
                  backgroundColor: "rgba(26,26,26,0.25)",
                  borderRadius: "2px",
                  flexShrink: 0,
                }}
              />
              <p
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "clamp(0.9rem, 2.2vw, 2.6vw)",
                  fontWeight: 600,
                  color: "rgba(26,26,26,0.65)",
                  lineHeight: 1.3,
                  letterSpacing: "-0.01em",
                  wordBreak: "break-word",
                  maxWidth: "100%",
                  margin: 0,
                }}
              >
                {(slide as { kind: "study"; phrase: string; translation: string }).translation}
              </p>
            </>
          ) : isPhotoSlide ? (
            <>
              <img
                src={(slide as { kind: "photo"; url: string }).url}
                alt={(slide as { kind: "photo"; caption?: string }).caption || "photo"}
                style={{ maxWidth: "100%", maxHeight: "80vh", objectFit: "contain", borderRadius: "2px", display: "block" }}
                onError={(e) => { (e.currentTarget as HTMLImageElement).style.outline = "2px solid red"; }}
              />
              {(slide as { kind: "photo"; caption?: string }).caption && (
                <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(0.8rem, 1.5vw, 1.2rem)", fontWeight: 600, color: "rgba(255,255,255,0.55)", letterSpacing: "0.02em", margin: 0, textAlign: "center" }}>
                  {(slide as { kind: "photo"; caption?: string }).caption}
                </p>
              )}
            </>
          ) : isInspireSlide ? (
            // Inspire slide
            <>
              {(slide as { kind: "inspire"; subtype: string }).subtype === "goal" && (
                <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(0.7rem, 1.4vw, 1.2rem)", fontWeight: 800, color: "#0057FF", letterSpacing: "0.15em", textTransform: "uppercase", margin: 0, opacity: 0.85 }}>
                  GOAL
                </p>
              )}
              <p
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: "clamp(1.8rem, 6vw, 7vw)",
                  fontWeight: 800,
                  color: "#1A1A1A",
                  lineHeight: 1.08,
                  letterSpacing: "-0.02em",
                  wordBreak: "break-word",
                  maxWidth: "100%",
                  margin: 0,
                  fontStyle: ((slide as { kind: "inspire"; text?: string }).text?.length ?? 0) > 60 ? "italic" : "normal",
                }}
              >
                {(slide as { kind: "inspire"; text?: string }).text ?? ""}
              </p>
              {(slide as { kind: "inspire"; text?: string; author?: string }).author && (
                <p
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "clamp(0.85rem, 2vw, 2.2vw)",
                    fontWeight: 600,
                    color: "rgba(26,26,26,0.5)",
                    letterSpacing: "0.04em",
                    textTransform: "uppercase",
                    margin: 0,
                  }}
                >
                  — {(slide as { kind: "inspire"; text: string; author?: string }).author}
                </p>
              )}
            </>
          ) : null}
        </div>

        {/* Quiz countdown ring */}
        {isQuizSlide && quizPhase === "countdown" && (
          <div className="absolute" style={{ bottom: "clamp(20px, 4vw, 48px)", right: "clamp(20px, 4vw, 48px)" }}>
            <QuizCountdownRing value={quizCountdown} max={(slide as { kind: "quiz"; delay: number }).delay} />
          </div>
        )}

        {/* Slide counter */}
        <div className="absolute bottom-6 left-0 right-0 flex items-center justify-center gap-3">
          <span
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "0.85rem",
              fontWeight: 600,
              color: (isQuizSlide && quizPhase !== "answer") || isPhotoSlide ? "rgba(255,255,255,0.35)" : "rgba(26,26,26,0.5)",
              letterSpacing: "0.05em",
            }}
          >
            {currentIndex + 1} / {totalCount}
          </span>
        </div>
      </div>
    );
  }

  // ── STUDY MODE ─────────────────────────────────────────────────────────────
  if (isStudyMode) {
    const currentPhrase = studyPhrases![currentIndex] ?? studyPhrases![0];

    return (
      <div
        className="relative flex flex-col items-center justify-center h-full select-none overflow-hidden"
        style={{ backgroundColor: "#FFE600" }}
      >
        {/* Study category badge */}
        {studyCategory && (
          <div
            className="absolute top-5 left-0 right-0 flex justify-center"
          >
            <span
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "0.68rem",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "rgba(26,26,26,0.45)",
                backgroundColor: "rgba(26,26,26,0.08)",
                padding: "3px 10px",
                borderRadius: "2px",
              }}
            >
              {studyCategory}
            </span>
          </div>
        )}

        {/* Phrase + translation */}
        <div
          className="flex flex-col items-center justify-center w-full px-8 md:px-14 text-center"
          style={{
            opacity: visible ? 1 : 0,
            transition: "opacity 0.35s ease-in-out",
            gap: "clamp(12px, 2.5vw, 28px)",
          }}
        >
          {/* French phrase */}
          <p
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontSize: "clamp(1.6rem, 5.5vw, 6.5vw)",
              fontWeight: 800,
              color: "#1A1A1A",
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              wordBreak: "break-word",
              maxWidth: "100%",
              margin: 0,
            }}
          >
            {currentPhrase.phrase}
          </p>
          {/* Divider */}
          <div
            style={{
              width: "clamp(32px, 6vw, 64px)",
              height: "3px",
              backgroundColor: "rgba(26,26,26,0.25)",
              borderRadius: "2px",
              flexShrink: 0,
            }}
          />
          {/* English translation */}
          <p
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(1rem, 2.5vw, 2.8vw)",
              fontWeight: 600,
              color: "rgba(26,26,26,0.65)",
              lineHeight: 1.3,
              letterSpacing: "-0.01em",
              wordBreak: "break-word",
              maxWidth: "100%",
              margin: 0,
            }}
          >
            {currentPhrase.translation}
          </p>
        </div>

        {/* Slide counter */}
        {totalCount > 1 && (
          <div className="absolute bottom-6 left-0 right-0 flex items-center justify-center gap-3">
            <div className="flex gap-2">
              {/* Show max 7 dots, otherwise just counter */}
              {totalCount <= 12 ? (
                studyPhrases!.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      if (timerRef.current) clearTimeout(timerRef.current);
                      setVisible(false);
                      setTimeout(() => { setCurrentIndex(i); setVisible(true); }, 300);
                    }}
                    className="rounded-full transition-all duration-200"
                    style={{
                      width: i === currentIndex ? "20px" : "7px",
                      height: "7px",
                      backgroundColor: i === currentIndex ? "#1A1A1A" : "rgba(26,26,26,0.28)",
                    }}
                    aria-label={`Go to phrase ${i + 1}`}
                  />
                ))
              ) : null}
            </div>
            <span
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "0.85rem",
                fontWeight: 600,
                color: "rgba(26,26,26,0.5)",
                letterSpacing: "0.05em",
              }}
            >
              {currentIndex + 1} / {totalCount}
            </span>
          </div>
        )}
      </div>
    );
  }

  // ── NORMAL REMINDER MODE (+ inspire items interleaved) ──────────────────────
  const baseSlide = baseDeck[currentIndex] ?? baseDeck[0];
  const isBaseReminder = baseSlide?.kind === "reminder";
  const isBaseNews = baseSlide?.kind === "news";
  const isBaseQuiz = baseSlide?.kind === "quiz";
  const isBasePhoto = baseSlide?.kind === "photo";

  // Label config per slide type
  const getSlideLabel = (slide: SlideItem): { text: string; color: string } | null => {
    if (slide.kind === "reminder") return { text: "TO DO", color: "#1A1A1A" };
    if (slide.kind === "quiz") return { text: "QUIZ", color: "#1A1A1A" };
    if (slide.kind === "photo") return null;
    if (slide.kind === "news") return { text: (slide as { kind: "news"; feedTitle: string }).feedTitle.toUpperCase(), color: "#1A1A1A" };
    if (slide.kind === "inspire") {
      if (slide.subtype === "goal") return { text: "GOAL", color: "#0057FF" };
      if (slide.subtype === "word") return null;
      if (slide.subtype === "quote") return null;
    }
    return null;
  };

  const baseSlideLabel = baseSlide ? getSlideLabel(baseSlide) : null;

  // Quiz slide background: dark on question/countdown, yellow on answer
  const quizBg = quizPhase === "answer" ? "#FFE600" : "#1A1A1A";
  // Photo slide background: near-black
  const photoBg = "#1A1A1A";

  return (
    <div
      className="relative flex flex-col items-center justify-center h-full select-none overflow-hidden"
      style={{ backgroundColor: isBaseQuiz ? quizBg : isBasePhoto ? photoBg : "#FFE600", transition: "background-color 0.4s ease" }}
    >

      {/* Slide content */}
      <div
        className="flex flex-col items-center justify-center w-full px-8 md:px-12 text-center"
        style={{
          opacity: visible ? 1 : 0,
          transition: "opacity 0.35s ease-in-out",
          gap: "clamp(10px, 2vw, 24px)",
          minHeight: "60%",
        }}
      >
        {isBaseQuiz ? (
          <>
            <p style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(0.65rem, 1.2vw, 1rem)",
              fontWeight: 800,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              margin: 0,
              color: quizPhase === "answer" ? "rgba(26,26,26,0.6)" : quizPhase === "countdown" ? "#FFE600" : "rgba(255,255,255,0.5)",
            }}>
              {quizPhase === "answer" ? "Answer" : "Question"}
            </p>
            <p style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontSize: "clamp(2rem, 8vw, 9vw)",
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.025em",
              wordBreak: "break-word",
              maxWidth: "100%",
              margin: 0,
              color: quizPhase === "answer" ? "#1A1A1A" : "#FFFFFF",
            }}>
              {quizPhase === "answer"
                ? (baseSlide as { kind: "quiz"; answer: string }).answer
                : (baseSlide as { kind: "quiz"; question: string }).question}
            </p>
          </>
        ) : isBaseReminder ? (
          <>
            {baseSlideLabel && (
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(0.7rem, 1.4vw, 1.2rem)", fontWeight: 800, color: baseSlideLabel.color, letterSpacing: "0.15em", textTransform: "uppercase", margin: 0, opacity: 0.85 }}>
                {baseSlideLabel.text}
              </p>
            )}
            <p style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: "clamp(2rem, 8vw, 9vw)", fontWeight: 800, color: "#1A1A1A", lineHeight: 1.05, letterSpacing: "-0.02em", wordBreak: "break-word", maxWidth: "100%", margin: 0 }}>
              {(baseSlide as { kind: "reminder"; text: string }).text}
            </p>
          </>
        ) : isBaseNews ? (
          <>
            {baseSlideLabel && (
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(0.7rem, 1.4vw, 1.2rem)", fontWeight: 800, color: baseSlideLabel.color, letterSpacing: "0.15em", textTransform: "uppercase", margin: 0, opacity: 0.65, maxWidth: "100%", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {baseSlideLabel.text}
              </p>
            )}
            <a
              href={(baseSlide as { kind: "news"; link: string }).link || "#"}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: "clamp(1rem, 1.5vw, 1.35rem)",
                fontWeight: 800,
                color: "#1A1A1A",
                lineHeight: 1.3,
                letterSpacing: "-0.02em",
                wordBreak: "break-word",
                maxWidth: "100%",
                margin: 0,
                textDecoration: "none",
                display: "block",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.textDecoration = "underline")}
              onMouseLeave={(e) => (e.currentTarget.style.textDecoration = "none")}
            >
              {(baseSlide as { kind: "news"; title: string }).title}
            </a>
          </>
        ) : isBasePhoto ? (
          <>
            <img
              src={(baseSlide as { kind: "photo"; url: string }).url}
              alt={(baseSlide as { kind: "photo"; caption?: string }).caption || "photo"}
              style={{ maxWidth: "100%", maxHeight: "80vh", objectFit: "contain", borderRadius: "2px", display: "block" }}
              onError={(e) => { (e.currentTarget as HTMLImageElement).style.outline = "2px solid red"; }}
            />
            {(baseSlide as { kind: "photo"; caption?: string }).caption && (
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(0.8rem, 1.5vw, 1.2rem)", fontWeight: 600, color: "rgba(255,255,255,0.55)", letterSpacing: "0.02em", margin: 0, textAlign: "center" }}>
                {(baseSlide as { kind: "photo"; caption?: string }).caption}
              </p>
            )}
          </>
        ) : (
          <>
            {/* Debug: log when we hit the else (inspire) branch */}
            {!((baseSlide as { text?: string }).text?.trim()) && console.warn("[SlideshowPanel] Slide", currentIndex + 1, "has empty text — kind:", baseSlide?.kind, "full:", JSON.stringify(baseSlide)) as unknown as null}
            {baseSlideLabel && (
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(0.7rem, 1.4vw, 1.2rem)", fontWeight: 800, color: baseSlideLabel.color, letterSpacing: "0.15em", textTransform: "uppercase", margin: 0, opacity: 0.85 }}>
                {baseSlideLabel.text}
              </p>
            )}
            <p style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: "clamp(1.8rem, 6vw, 7vw)", fontWeight: 800, color: "#1A1A1A", lineHeight: 1.08, letterSpacing: "-0.02em", wordBreak: "break-word", maxWidth: "100%", margin: 0, fontStyle: ((baseSlide as { kind: "inspire"; text?: string }).text?.length ?? 0) > 60 ? "italic" : "normal" }}>
              {(baseSlide as { kind: "inspire"; text?: string }).text ?? ""}
            </p>
            {(baseSlide as { kind: "inspire"; author?: string }).author && (
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(0.85rem, 2vw, 2.2vw)", fontWeight: 600, color: "rgba(26,26,26,0.5)", letterSpacing: "0.04em", textTransform: "uppercase", margin: 0 }}>
                — {(baseSlide as { kind: "inspire"; author?: string }).author}
              </p>
            )}
          </>
        )}
      </div>

      {/* Quiz countdown ring */}
      {isBaseQuiz && quizPhase === "countdown" && (
        <div className="absolute" style={{ bottom: "clamp(20px, 4vw, 48px)", right: "clamp(20px, 4vw, 48px)" }}>
          <QuizCountdownRing value={quizCountdown} max={(baseSlide as { kind: "quiz"; delay: number }).delay} />
        </div>
      )}

      {/* Slide counter */}
      {baseDeck.length > 1 && (
        <div className="absolute bottom-6 left-0 right-0 flex items-center justify-center gap-3">
          <span style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "0.9rem",
            fontWeight: 600,
            color: (isBaseQuiz && quizPhase !== "answer") || isBasePhoto ? "rgba(255,255,255,0.35)" : "rgba(26,26,26,0.55)",
            letterSpacing: "0.05em",
          }}>
            {currentIndex + 1} / {baseDeck.length}
          </span>
        </div>
      )}
    </div>
  );
}

// ── Quiz Countdown Ring ─────────────────────────────────────────────────────────
function QuizCountdownRing({ value, max }: { value: number; max: number }) {
  const size = 72;
  const stroke = 5;
  const r = (size - stroke) / 2;
  const circumference = 2 * Math.PI * r;
  const progress = value / max;
  const dashoffset = circumference * (1 - progress);

  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)", display: "block" }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,230,0,0.2)" strokeWidth={stroke} />
      <circle
        cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#FFE600" strokeWidth={stroke}
        strokeDasharray={circumference} strokeDashoffset={dashoffset} strokeLinecap="round"
        style={{ transition: "stroke-dashoffset 0.85s linear" }}
      />
      <text x="50%" y="50%" textAnchor="middle" dominantBaseline="central" style={{
        fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: "26px", fontWeight: 800, fill: "#FFE600",
        transform: `rotate(90deg)`, transformOrigin: `${size / 2}px ${size / 2}px`,
      }}>
        {value}
      </text>
    </svg>
  );
}

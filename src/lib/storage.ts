import { SlideshowItem, CalendarEvent, InspirationQuote, Goal, PositiveWord, StudyPair, QuizPair, RssFeed, NewsHeadline, PhotoItem } from "@/types/app";

const SLIDESHOW_KEY = "slideshowItems";
const CALENDAR_KEY = "calendarEvents";
const INSPIRATION_KEY = "inspirationQuotes";
const GOALS_KEY = "goals";

export function getSlideshowItems(): SlideshowItem[] {
  try {
    const raw = localStorage.getItem(SLIDESHOW_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveSlideshowItems(items: SlideshowItem[]): void {
  localStorage.setItem(SLIDESHOW_KEY, JSON.stringify(items));
}

export function getCalendarEvents(): CalendarEvent[] {
  try {
    const raw = localStorage.getItem(CALENDAR_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveCalendarEvents(events: CalendarEvent[]): void {
  localStorage.setItem(CALENDAR_KEY, JSON.stringify(events));
}

export function getInspirationQuotes(): InspirationQuote[] {
  try {
    const raw = localStorage.getItem(INSPIRATION_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveInspirationQuotes(quotes: InspirationQuote[]): void {
  localStorage.setItem(INSPIRATION_KEY, JSON.stringify(quotes));
}

export function getGoals(): Goal[] {
  try {
    const raw = localStorage.getItem(GOALS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveGoals(goals: Goal[]): void {
  localStorage.setItem(GOALS_KEY, JSON.stringify(goals));
}

const POSITIVE_WORDS_KEY = "positiveWords";

export function getPositiveWords(): PositiveWord[] {
  try {
    const raw = localStorage.getItem(POSITIVE_WORDS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function savePositiveWords(words: PositiveWord[]): void {
  localStorage.setItem(POSITIVE_WORDS_KEY, JSON.stringify(words));
}

const STUDY_PAIRS_KEY = "studyPairs";

export function getStudyPairs(): StudyPair[] {
  try {
    const raw = localStorage.getItem(STUDY_PAIRS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveStudyPairs(pairs: StudyPair[]): void {
  localStorage.setItem(STUDY_PAIRS_KEY, JSON.stringify(pairs));
}

const QUIZ_PAIRS_KEY = "quizPairs";

export function getQuizPairs(): QuizPair[] {
  try {
    const raw = localStorage.getItem(QUIZ_PAIRS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveQuizPairs(pairs: QuizPair[]): void {
  localStorage.setItem(QUIZ_PAIRS_KEY, JSON.stringify(pairs));
}

const RSS_FEEDS_KEY = "rssFeeds";

export function getRssFeeds(): RssFeed[] {
  try {
    const raw = localStorage.getItem(RSS_FEEDS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveRssFeeds(feeds: RssFeed[]): void {
  localStorage.setItem(RSS_FEEDS_KEY, JSON.stringify(feeds));
}

const NEWS_HEADLINES_KEY = "newsHeadlines";

export function getNewsHeadlines(): NewsHeadline[] {
  try {
    const raw = localStorage.getItem(NEWS_HEADLINES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveNewsHeadlines(headlines: NewsHeadline[]): void {
  localStorage.setItem(NEWS_HEADLINES_KEY, JSON.stringify(headlines));
}

const PHOTO_ITEMS_KEY = "photoItems";

export function getPhotoItems(): PhotoItem[] {
  try {
    const raw = localStorage.getItem(PHOTO_ITEMS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function savePhotoItems(items: PhotoItem[]): void {
  localStorage.setItem(PHOTO_ITEMS_KEY, JSON.stringify(items));
}

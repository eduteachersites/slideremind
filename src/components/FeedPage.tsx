import { useState, useEffect, useCallback } from "react";
import { Rss, Trash2, Plus, RefreshCw, ExternalLink, AlertCircle, Loader2 } from "lucide-react";
import { RssFeed, RssFeedItem } from "@/types/app";
import { getRssFeeds, saveRssFeeds } from "@/lib/storage";

// ─── RSS Validation ──────────────────────────────────────────────────────────

/**
 * Validates that a URL string looks like a plausible RSS/Atom feed URL.
 * Returns an error string if invalid, or null if it looks OK.
 */
function validateRssUrl(url: string): string | null {
  let parsed: URL;
  try {
    parsed = new URL(url.trim());
  } catch {
    return "Not a valid URL. Must start with https:// or http://";
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return "URL must use http:// or https://";
  }
  return null;
}

/**
 * Fetches an RSS/Atom feed via a CORS proxy, parses the XML, and
 * returns a list of feed items. Throws if the response is not valid RSS/Atom.
 */
async function fetchRssFeed(
  url: string
): Promise<{ feedTitle: string; items: Omit<RssFeedItem, "feedId" | "feedTitle">[] }> {
  // Use a public CORS proxy so browser requests work cross-origin
  const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`;
  const res = await fetch(proxyUrl, { signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`Network error: ${res.status}`);

  const json = await res.json();
  const xmlText: string = json.contents;

  if (!xmlText || typeof xmlText !== "string") {
    throw new Error("Empty response from feed URL.");
  }

  const parser = new DOMParser();
  const doc = parser.parseFromString(xmlText, "application/xml");

  // Detect parse errors
  const parseError = doc.querySelector("parsererror");
  if (parseError) {
    throw new Error("Response is not valid XML — not an RSS/Atom feed.");
  }

  // Support RSS 2.0, RSS 1.0 (RDF), and Atom
  const isRss2 = !!doc.querySelector("rss > channel");
  const isRdf = !!doc.querySelector("RDF");
  const isAtom = doc.documentElement.tagName === "feed" || doc.documentElement.localName === "feed";

  if (!isRss2 && !isRdf && !isAtom) {
    throw new Error(
      "This URL does not appear to be an RSS or Atom feed. Only RSS/Atom feeds are accepted."
    );
  }

  let feedTitle = "Untitled Feed";
  const items: Omit<RssFeedItem, "feedId" | "feedTitle">[] = [];

  if (isAtom) {
    feedTitle =
      doc.querySelector("feed > title")?.textContent?.trim() || "Untitled Feed";
    const entries = doc.querySelectorAll("feed > entry");
    entries.forEach((entry) => {
      const title = entry.querySelector("title")?.textContent?.trim() || "(No title)";
      const linkEl = entry.querySelector("link[href]");
      const link = linkEl?.getAttribute("href") || "";
      const pubDate =
        entry.querySelector("updated")?.textContent?.trim() ||
        entry.querySelector("published")?.textContent?.trim() ||
        undefined;
      const description =
        entry.querySelector("summary")?.textContent?.trim() ||
        entry.querySelector("content")?.textContent?.trim() ||
        undefined;
      items.push({ title, link, pubDate, description });
    });
  } else {
    // RSS 2.0 or RSS 1.0
    feedTitle =
      doc.querySelector("channel > title")?.textContent?.trim() || "Untitled Feed";
    const rssItems = doc.querySelectorAll("item");
    rssItems.forEach((item) => {
      const title = item.querySelector("title")?.textContent?.trim() || "(No title)";
      const link =
        item.querySelector("link")?.textContent?.trim() ||
        item.querySelector("guid")?.textContent?.trim() ||
        "";
      const pubDate = item.querySelector("pubDate")?.textContent?.trim() || undefined;
      const description =
        item.querySelector("description")?.textContent?.trim() || undefined;
      items.push({ title, link, pubDate, description });
    });
  }

  if (items.length === 0) {
    throw new Error("Feed parsed successfully but contains no items.");
  }

  return { feedTitle, items };
}

function stripHtml(html: string): string {
  try {
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || "";
  } catch {
    return html;
  }
}

function formatPubDate(dateStr?: string): string {
  if (!dateStr) return "";
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return "";
    return d.toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  } catch {
    return "";
  }
}

// ─── Sub-components ───────────────────────────────────────────────────────────

interface FeedCardProps {
  feed: RssFeed;
  onDelete: (id: string) => void;
}

interface FeedItemsState {
  status: "idle" | "loading" | "success" | "error";
  items: RssFeedItem[];
  error?: string;
}

function FeedCard({ feed, onDelete }: FeedCardProps) {
  const [state, setState] = useState<FeedItemsState>({ status: "idle", items: [] });
  const [expanded, setExpanded] = useState(true);

  const load = useCallback(async () => {
    setState({ status: "loading", items: [] });
    try {
      const { items, feedTitle } = await fetchRssFeed(feed.url);
      const enriched: RssFeedItem[] = items.map((item) => ({
        ...item,
        feedId: feed.id,
        feedTitle: feedTitle || feed.title,
      }));
      setState({ status: "success", items: enriched });
    } catch (err: unknown) {
      setState({
        status: "error",
        items: [],
        error: err instanceof Error ? err.message : "Failed to load feed.",
      });
    }
  }, [feed.url, feed.id, feed.title]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div
      style={{
        border: "2px solid #1A1A1A",
        backgroundColor: "#FFFFFF",
        marginBottom: "20px",
      }}
    >
      {/* Feed header */}
      <div
        className="flex items-center justify-between px-5 py-3"
        style={{ borderBottom: "2px solid #1A1A1A", backgroundColor: "#FFE600" }}
      >
        <button
          onClick={() => setExpanded((v) => !v)}
          className="flex items-center gap-2 flex-1 text-left"
          style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}
        >
          <Rss size={16} strokeWidth={2.5} style={{ color: "#1A1A1A", flexShrink: 0 }} />
          <span
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontWeight: 800,
              fontSize: "0.95rem",
              color: "#1A1A1A",
              letterSpacing: "-0.01em",
            }}
          >
            {feed.title}
          </span>
          <span
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "0.7rem",
              color: "rgba(26,26,26,0.5)",
              fontWeight: 500,
              marginLeft: "4px",
              maxWidth: "260px",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {feed.url}
          </span>
        </button>

        <div className="flex items-center gap-2 ml-3" style={{ flexShrink: 0 }}>
          <button
            onClick={load}
            disabled={state.status === "loading"}
            title="Refresh"
            style={{
              background: "none",
              border: "none",
              cursor: state.status === "loading" ? "not-allowed" : "pointer",
              padding: "4px",
              color: "#1A1A1A",
              opacity: state.status === "loading" ? 0.5 : 1,
            }}
          >
            <RefreshCw
              size={15}
              strokeWidth={2.5}
              style={{
                animation: state.status === "loading" ? "spin 1s linear infinite" : "none",
              }}
            />
          </button>
          <button
            onClick={() => onDelete(feed.id)}
            title="Remove feed"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "4px",
              color: "#1A1A1A",
            }}
          >
            <Trash2 size={15} strokeWidth={2.5} />
          </button>
        </div>
      </div>

      {/* Feed items */}
      {expanded && (
        <div>
          {state.status === "loading" && (
            <div className="flex items-center gap-3 px-5 py-5">
              <Loader2 size={18} strokeWidth={2} style={{ animation: "spin 1s linear infinite", color: "#1A1A1A", opacity: 0.4 }} />
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.85rem", color: "rgba(26,26,26,0.45)" }}>
                Loading feed…
              </span>
            </div>
          )}
          {state.status === "error" && (
            <div className="flex items-start gap-3 px-5 py-4">
              <AlertCircle size={16} strokeWidth={2.5} style={{ color: "#E53E3E", flexShrink: 0, marginTop: "2px" }} />
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "0.85rem", color: "#E53E3E", lineHeight: 1.4 }}>
                {state.error}
              </span>
            </div>
          )}
          {state.status === "success" && state.items.length > 0 && (
            <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {state.items.slice(0, 20).map((item, idx) => (
                <li
                  key={idx}
                  style={{
                    borderBottom: idx < Math.min(state.items.length, 20) - 1 ? "1px solid rgba(26,26,26,0.1)" : "none",
                    padding: "12px 20px",
                  }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <a
                        href={item.link || "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          fontFamily: "'Space Grotesk', sans-serif",
                          fontWeight: 600,
                          fontSize: "0.9rem",
                          color: "#1A1A1A",
                          textDecoration: "none",
                          lineHeight: 1.35,
                          display: "block",
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.textDecoration = "underline")}
                        onMouseLeave={(e) => (e.currentTarget.style.textDecoration = "none")}
                      >
                        {item.title}
                      </a>
                      {item.description && (
                        <p
                          style={{
                            fontFamily: "'Space Grotesk', sans-serif",
                            fontSize: "0.8rem",
                            color: "rgba(26,26,26,0.5)",
                            marginTop: "3px",
                            lineHeight: 1.4,
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                          }}
                        >
                          {stripHtml(item.description)}
                        </p>
                      )}
                      {item.pubDate && (
                        <p
                          style={{
                            fontFamily: "'Space Grotesk', sans-serif",
                            fontSize: "0.72rem",
                            color: "rgba(26,26,26,0.35)",
                            marginTop: "4px",
                          }}
                        >
                          {formatPubDate(item.pubDate)}
                        </p>
                      )}
                    </div>
                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "rgba(26,26,26,0.3)", flexShrink: 0, marginTop: "2px" }}
                      >
                        <ExternalLink size={13} strokeWidth={2.5} />
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Add Feed Form ─────────────────────────────────────────────────────────────

interface AddFeedFormProps {
  onAdd: (feed: RssFeed) => void;
}

function AddFeedForm({ onAdd }: AddFeedFormProps) {
  const [url, setUrl] = useState("");
  const [customTitle, setCustomTitle] = useState("");
  const [status, setStatus] = useState<"idle" | "validating" | "error">("idle");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const trimmedUrl = url.trim();

    // Step 1: Basic URL format validation
    const urlError = validateRssUrl(trimmedUrl);
    if (urlError) {
      setError(urlError);
      setStatus("error");
      return;
    }

    setStatus("validating");

    // Step 2: Actually fetch and validate it's RSS/Atom
    try {
      const { feedTitle } = await fetchRssFeed(trimmedUrl);
      const newFeed: RssFeed = {
        id: crypto.randomUUID(),
        url: trimmedUrl,
        title: customTitle.trim() || feedTitle,
        createdAt: Date.now(),
      };
      onAdd(newFeed);
      setUrl("");
      setCustomTitle("");
      setStatus("idle");
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not validate feed. Make sure it is a valid RSS/Atom URL."
      );
      setStatus("error");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        border: "2px solid #1A1A1A",
        backgroundColor: "#FFFFFF",
        padding: "20px",
        marginBottom: "28px",
      }}
    >
      <h3
        style={{
          fontFamily: "'Bricolage Grotesque', sans-serif",
          fontWeight: 800,
          fontSize: "1rem",
          color: "#1A1A1A",
          letterSpacing: "-0.01em",
          marginBottom: "14px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <Plus size={16} strokeWidth={3} />
        Add RSS Feed
      </h3>

      <div className="flex flex-col gap-3">
        <div>
          <label
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "0.78rem",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "rgba(26,26,26,0.6)",
              display: "block",
              marginBottom: "5px",
            }}
          >
            Feed URL <span style={{ color: "#E53E3E" }}>*</span>
          </label>
          <input
            type="url"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              setError("");
              setStatus("idle");
            }}
            placeholder="https://www.cbc.ca/webfeed/rss/rss-topstories"
            required
            style={{
              width: "100%",
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "0.9rem",
              fontWeight: 500,
              color: "#1A1A1A",
              backgroundColor: "#F5F5F0",
              border: error ? "2px solid #E53E3E" : "2px solid #1A1A1A",
              padding: "9px 12px",
              outline: "none",
              boxSizing: "border-box",
            }}
          />
        </div>

        <div>
          <label
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "0.78rem",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "rgba(26,26,26,0.6)",
              display: "block",
              marginBottom: "5px",
            }}
          >
            Custom label <span style={{ color: "rgba(26,26,26,0.35)" }}>(optional)</span>
          </label>
          <input
            type="text"
            value={customTitle}
            onChange={(e) => setCustomTitle(e.target.value)}
            placeholder="e.g. CBC Top Stories"
            style={{
              width: "100%",
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "0.9rem",
              fontWeight: 500,
              color: "#1A1A1A",
              backgroundColor: "#F5F5F0",
              border: "2px solid rgba(26,26,26,0.3)",
              padding: "9px 12px",
              outline: "none",
              boxSizing: "border-box",
            }}
          />
        </div>

        {error && (
          <div className="flex items-start gap-2">
            <AlertCircle size={15} strokeWidth={2.5} style={{ color: "#E53E3E", flexShrink: 0, marginTop: "2px" }} />
            <p
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "0.82rem",
                color: "#E53E3E",
                lineHeight: 1.4,
                margin: 0,
              }}
            >
              {error}
            </p>
          </div>
        )}

        <div className="flex items-center gap-3 mt-1">
          <button
            type="submit"
            disabled={status === "validating" || !url.trim()}
            className="flex items-center gap-2 transition-transform active:scale-95"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "0.85rem",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              backgroundColor: status === "validating" ? "rgba(26,26,26,0.15)" : "#FFE600",
              color: "#1A1A1A",
              border: "2px solid #1A1A1A",
              padding: "8px 18px",
              cursor: status === "validating" || !url.trim() ? "not-allowed" : "pointer",
              opacity: !url.trim() ? 0.5 : 1,
            }}
          >
            {status === "validating" ? (
              <>
                <Loader2 size={14} strokeWidth={2.5} style={{ animation: "spin 1s linear infinite" }} />
                Validating…
              </>
            ) : (
              <>
                <Plus size={14} strokeWidth={3} />
                Add Feed
              </>
            )}
          </button>

          <p
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "0.75rem",
              color: "rgba(26,26,26,0.4)",
              margin: 0,
            }}
          >
            Only valid RSS / Atom feeds are accepted
          </p>
        </div>
      </div>
    </form>
  );
}

// ─── Main FeedPage ─────────────────────────────────────────────────────────────

export default function FeedPage() {
  const [feeds, setFeeds] = useState<RssFeed[]>(() => getRssFeeds());

  const handleAdd = useCallback((feed: RssFeed) => {
    setFeeds((prev) => {
      const updated = [...prev, feed];
      saveRssFeeds(updated);
      return updated;
    });
  }, []);

  const handleDelete = useCallback((id: string) => {
    setFeeds((prev) => {
      const updated = prev.filter((f) => f.id !== id);
      saveRssFeeds(updated);
      return updated;
    });
  }, []);

  return (
    <div
      className="h-full overflow-auto"
      style={{ backgroundColor: "#F5F5F0", fontFamily: "'Space Grotesk', sans-serif" }}
    >
      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>

      <div style={{ maxWidth: "820px", margin: "0 auto", padding: "32px 24px" }}>
        {/* Page header */}
        <div
          className="flex items-center gap-3 mb-6"
          style={{ borderBottom: "3px solid #1A1A1A", paddingBottom: "16px" }}
        >
          <div
            style={{
              backgroundColor: "#FFE600",
              border: "2px solid #1A1A1A",
              borderRadius: "4px",
              width: "36px",
              height: "36px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Rss size={18} strokeWidth={2.5} style={{ color: "#1A1A1A" }} />
          </div>
          <div>
            <h1
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontWeight: 800,
                fontSize: "1.6rem",
                color: "#1A1A1A",
                letterSpacing: "-0.03em",
                lineHeight: 1,
                margin: 0,
              }}
            >
              News Feed
            </h1>
            <p
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "0.82rem",
                color: "rgba(26,26,26,0.5)",
                margin: "3px 0 0",
              }}
            >
              Add RSS / Atom feed URLs to follow your favourite news sources.
            </p>
          </div>
        </div>

        {/* Add form */}
        <AddFeedForm onAdd={handleAdd} />

        {/* Feed list */}
        {feeds.length === 0 ? (
          <div
            style={{
              border: "2px dashed rgba(26,26,26,0.2)",
              padding: "40px 24px",
              textAlign: "center",
            }}
          >
            <Rss size={32} strokeWidth={1.5} style={{ color: "rgba(26,26,26,0.2)", margin: "0 auto 10px" }} />
            <p
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "0.9rem",
                color: "rgba(26,26,26,0.35)",
                fontWeight: 500,
              }}
            >
              No feeds yet. Add an RSS feed URL above to get started.
            </p>
          </div>
        ) : (
          <div>
            {feeds.map((feed) => (
              <FeedCard key={feed.id} feed={feed} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

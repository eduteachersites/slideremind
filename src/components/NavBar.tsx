import { Info, Database, Zap } from "lucide-react";

interface NavBarProps {
  view: "home" | "display" | "about" | "data" | "inspire" | "features" | "terms" | "privacy";
  onDisplay: () => void;
  onAdd: () => void;
  onAbout: () => void;
  onData: () => void;
  onFeatures: () => void;
}

export default function NavBar({
  view,
  onDisplay,
  onAdd,
  onAbout,
  onData,
  onFeatures,
}: NavBarProps) {

  return (
    <nav
      className="flex items-center justify-between px-6 relative"
      style={{
        backgroundColor: "#1A1A1A",
        height: "52px",
        borderBottom: "none",
        flexShrink: 0,
      }}
    >
      {/* Logo / Brand */}
      <a
        href="https://slideandremind.com"
        className="flex items-center gap-2"
        style={{ textDecoration: "none" }}
        aria-label="Slide & Remind Home"
      >
        <div
          className="w-5 h-5 rounded-sm"
          style={{ backgroundColor: "#FFE600" }}
        />
        <span
          style={{
            fontFamily: "'Bricolage Grotesque', sans-serif",
            fontSize: "1rem",
            fontWeight: 800,
            color: "#FFFFFF",
            letterSpacing: "-0.01em",
          }}
        >
          SLIDE &amp; REMIND
        </span>
      </a>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <button
          onClick={onFeatures}
          className="flex items-center gap-2 px-4 py-1.5 rounded-sm transition-all active:scale-95"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: "0.8rem",
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            backgroundColor: view === "features" ? "#FFE600" : "rgba(255,255,255,0.1)",
            color: view === "features" ? "#1A1A1A" : "#FFFFFF",
            border: view === "features" ? "1.5px solid #FFE600" : "1.5px solid rgba(255,255,255,0.2)",
            cursor: "pointer",
          }}
        >
          <Zap size={14} strokeWidth={2.5} />
          Features
        </button>
        <button
          onClick={onAbout}
          className="flex items-center gap-2 px-4 py-1.5 rounded-sm transition-all active:scale-95"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: "0.8rem",
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            backgroundColor: view === "about" ? "#FFE600" : "rgba(255,255,255,0.1)",
            color: view === "about" ? "#1A1A1A" : "#FFFFFF",
            border: view === "about" ? "1.5px solid #FFE600" : "1.5px solid rgba(255,255,255,0.2)",
            cursor: "pointer",
          }}
        >
          <Info size={14} strokeWidth={2.5} />
          About
        </button>
        <button
          onClick={onData}
          className="flex items-center gap-2 px-4 py-1.5 rounded-sm transition-all active:scale-95"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: "0.8rem",
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            backgroundColor: view === "data" ? "#FFE600" : "rgba(255,255,255,0.1)",
            color: view === "data" ? "#1A1A1A" : "#FFFFFF",
            border: view === "data" ? "1.5px solid #FFE600" : "1.5px solid rgba(255,255,255,0.2)",
            cursor: "pointer",
          }}
        >
          <Database size={14} strokeWidth={2.5} />
          Data
        </button>

        <button
          onClick={onAdd}
          className="flex items-center gap-2 px-4 py-1.5 rounded-sm transition-all active:scale-95"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: "0.8rem",
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            backgroundColor: "#FFE600",
            color: "#1A1A1A",
            border: "1.5px solid #FFE600",
            cursor: "pointer",
          }}
        >
          + Remind
        </button>

        <button
          onClick={onDisplay}
          className="flex items-center gap-2 px-4 py-1.5 rounded-sm transition-all active:scale-95"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: "0.8rem",
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            backgroundColor: view === "display" ? "#FFE600" : "rgba(255,255,255,0.1)",
            color: view === "display" ? "#1A1A1A" : "#FFFFFF",
            border: view === "display" ? "1.5px solid #FFE600" : "1.5px solid rgba(255,255,255,0.2)",
            cursor: "pointer",
          }}
        >
          Display
        </button>
      </div>
    </nav>
  );
}

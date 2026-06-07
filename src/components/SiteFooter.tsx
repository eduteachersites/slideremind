interface SiteFooterProps {
  onPrivacy?: () => void;
  onTerms?: () => void;
}

export default function SiteFooter({ onPrivacy, onTerms }: SiteFooterProps = {}) {
  return (
    <footer
      style={{
        backgroundColor: "#000000",
        padding: "40px 24px 32px",
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        fontFamily: "'Space Grotesk', sans-serif",
        width: "100%",
        boxSizing: "border-box",
        flexShrink: 0,
      }}
    >
      {/* Tagline */}
      <p
        style={{
          textAlign: "center",
          fontSize: "14px",
          color: "#ffffff",
          margin: 0,
        }}
      >
        Made with{" "}
        <span
          style={{
            color: "#ef4444",
            display: "inline-block",
            animation: "pulse 2s cubic-bezier(0.4,0,0.6,1) infinite",
          }}
        >
          ♥
        </span>{" "}
        in Montague, PEI
      </p>

      {/* Branding block */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "4px",
        }}
      >
        <span
          style={{
            fontFamily: "'Bricolage Grotesque', 'Arial Black', sans-serif",
            fontWeight: 900,
            fontSize: "clamp(2rem, 5vw, 3rem)",
            letterSpacing: "-0.02em",
            color: "#ffffff",
            lineHeight: 1,
          }}
        >
          Nejo Apps
        </span>
        <span
          style={{
            fontSize: "12px",
            color: "#aaaaaa",
            textTransform: "uppercase",
            letterSpacing: "0.18em",
          }}
        >
          from Nejo Studios
        </span>
      </div>

      {/* Bottom bar — copyright + links all on one line */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "16px",
          paddingTop: "8px",
          borderTop: "1px solid #333333",
          fontSize: "14px",
          color: "#aaaaaa",
        }}
      >
        <span>© 2026 Nejo Studios. All rights reserved.</span>

        <a
          href="#"
          onClick={(e) => { e.preventDefault(); onPrivacy?.(); }}
          style={{
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            color: "#ffffff",
            textDecoration: "none",
            transition: "color 0.2s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#aaaaaa")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#ffffff")}
        >
          Privacy
        </a>

        <a
          href="#"
          onClick={(e) => { e.preventDefault(); onTerms?.(); }}
          style={{
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            color: "#ffffff",
            textDecoration: "none",
            transition: "color 0.2s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#aaaaaa")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#ffffff")}
        >
          Terms
        </a>

        <a
          href="https://localstorageapps.com"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            textTransform: "uppercase",
            letterSpacing: "0.15em",
            color: "#aaaaaa",
            textDecoration: "none",
            transition: "color 0.2s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#ffffff")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#aaaaaa")}
        >
          Local Storage Apps
        </a>
      </div>
    </footer>
  );
}

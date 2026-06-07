export default function AboutPage() {
  return (
    <div
      className="flex flex-col items-center justify-center h-full px-8"
      style={{ backgroundColor: "#1A1A1A" }}
    >
      <div
        className="max-w-2xl w-full"
        style={{
          border: "3px solid #FFE600",
          backgroundColor: "#111111",
          padding: "clamp(2rem, 5vw, 4rem)",
        }}
      >
        {/* Yellow accent bar */}
        <div
          style={{
            width: "56px",
            height: "6px",
            backgroundColor: "#FFE600",
            marginBottom: "2rem",
          }}
        />

        <h1
          style={{
            fontFamily: "'Bricolage Grotesque', sans-serif",
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 800,
            color: "#FFFFFF",
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
            marginBottom: "1.5rem",
          }}
        >
          SLIDE &amp; REMIND
        </h1>

        <p
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(1rem, 1.8vw, 1.25rem)",
            fontWeight: 400,
            color: "rgba(255,255,255,0.75)",
            lineHeight: 1.7,
            marginBottom: "1.5rem",
          }}
        >
          This app is for a calendar with the big things you have to remember
          and a running slideshow with the little things you have to remember.
        </p>

        <p
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(1rem, 1.8vw, 1.25rem)",
            fontWeight: 400,
            color: "rgba(255,255,255,0.75)",
            lineHeight: 1.7,
            marginBottom: "1.5rem",
          }}
        >
          It's perfect if you have an old computer or a dedicated screen that
          you can leave on all day — kiosk style. Set it up once, walk away,
          and let it keep you on track in the background.
        </p>

        <div
          style={{
            height: "2px",
            backgroundColor: "rgba(255,230,0,0.2)",
            margin: "2rem 0",
          }}
        />

        <div className="flex gap-6 flex-wrap">
          <div>
            <p
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "0.72rem",
                fontWeight: 700,
                color: "#FFE600",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                marginBottom: "4px",
              }}
            >
              Left Panel
            </p>
            <p
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "clamp(0.9rem, 1.4vw, 1.05rem)",
                color: "rgba(255,255,255,0.5)",
              }}
            >
              Slideshow — the little things
            </p>
          </div>
          <div>
            <p
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "0.72rem",
                fontWeight: 700,
                color: "#FFE600",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                marginBottom: "4px",
              }}
            >
              Right Panel
            </p>
            <p
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "clamp(0.9rem, 1.4vw, 1.05rem)",
                color: "rgba(255,255,255,0.5)",
              }}
            >
              Calendar — the big things
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

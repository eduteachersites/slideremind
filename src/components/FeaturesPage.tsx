export default function FeaturesPage() {
  return (
    <div
      style={{
        backgroundColor: "#F5F5F0",
        minHeight: "100%",
        padding: "60px 24px",
        fontFamily: "'Space Grotesk', sans-serif",
        color: "#1A1A1A",
      }}
    >
      <div style={{ maxWidth: "860px", margin: "0 auto" }}>

        {/* Header */}
        <div style={{ marginBottom: "56px" }}>
          <div
            style={{
              display: "inline-block",
              backgroundColor: "#FFE600",
              padding: "4px 12px",
              marginBottom: "16px",
            }}
          >
            <span
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontWeight: 900,
                fontSize: "0.75rem",
                color: "#1A1A1A",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
              }}
            >
              Docs
            </span>
          </div>
          <h1
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontWeight: 900,
              fontSize: "clamp(2.4rem, 5vw, 3.5rem)",
              letterSpacing: "-0.03em",
              color: "#1A1A1A",
              margin: 0,
              lineHeight: 1.05,
            }}
          >
            Features
          </h1>
          <p
            style={{
              color: "#666666",
              marginTop: "14px",
              fontSize: "1rem",
              maxWidth: "560px",
              lineHeight: 1.6,
            }}
          >
            Everything Slide &amp; Remind can do — explained simply. All features work entirely
            in your browser. No account. No cloud. No tracking.
          </p>
        </div>

        {/* Feature grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))",
            gap: "2px",
            marginBottom: "64px",
          }}
        >
          <FeatureCard
            badge="DISPLAY"
            icon="⚡"
            title="Split-Screen Display Mode"
            description="The core experience. A full-screen two-panel layout: the left side runs your bold yellow slideshow, the right side shows your next 3 days of calendar events. Hit Display in the navbar to activate it instantly."
            details={[
              "50/50 split — left slideshow, right calendar",
              "Hard 4px brutalist divider between panels",
              "Stacks vertically on mobile screens",
              "No chrome, no distractions — just your content",
            ]}
          />

          <FeatureCard
            badge="SLIDESHOW"
            icon="📢"
            title="Auto-Cycling Slideshow"
            description="Your reminders rotate automatically on a 4–6 second timer. Each item is displayed in a massive, bold typeface against an electric yellow background — impossible to miss."
            details={[
              "Auto-advances on a timer (no clicks needed)",
              "Loops back to the first item after the last",
              "Smooth fade transition between items",
              "Slide counter shown (e.g. 3 / 9)",
              "Enormous font — up to 14vw — for maximum impact",
            ]}
          />

          <FeatureCard
            badge="CALENDAR"
            icon="📅"
            title="3-Day Calendar View"
            description="The right panel shows your next 3 days at a glance. Events are grouped by date with bold date headers and clean event rows. Yellow left-border accents tie the two panels together visually."
            details={[
              "Shows today + the next 2 days automatically",
              "Events grouped under bold date headers",
              "Time + title displayed per event",
              "Scrollable if events overflow the panel",
              "Yellow accent border on each event row",
            ]}
          />

          <FeatureCard
            badge="ADD"
            icon="✏️"
            title="Add Modal"
            description="One button — one modal — two tabs. The + Remind button opens a minimal overlay where you can add a new slideshow reminder or a new calendar event. Tab between them instantly."
            details={[
              "Toggle tabs: Slideshow Reminder / Calendar Event",
              "Slideshow tab: single text input",
              "Calendar tab: title, date, and time fields",
              "Input validation with inline error messages",
              "Save immediately adds to rotation or calendar",
            ]}
          />

          <FeatureCard
            badge="MANAGE"
            icon="🗑️"
            title="Delete Items in Modal"
            description="The Add Modal doubles as a management view. Below the input form, all existing items are listed with a delete icon. Tap × to instantly remove a reminder or calendar event."
            details={[
              "All slideshow items listed with delete icon",
              "All calendar events listed with delete icon",
              "Deletion updates localStorage immediately",
              "Changes reflect live in the display view",
            ]}
          />

          <FeatureCard
            badge="INSPIRE"
            icon="✦"
            title="Inspire Options"
            description="Beyond reminders — add motivational quotes, personal goals, and positive words to display alongside your reminders in the slideshow. A dedicated Inspire section manages this content."
            details={[
              "Add quotes with optional author attribution",
              "Add short personal goals",
              "Add positive/motivational words",
              "All inspire content cycles in the slideshow",
              "Grouped sections in the Inspire view",
            ]}
          />

          <FeatureCard
            badge="STUDY"
            icon="🧠"
            title="Study Pairs (Flashcard Mode)"
            description="Turn your slideshow into a study tool. Add question/answer pairs under a topic label. They appear as two-line flashcard-style slides in the display — perfect for language learning or exam prep."
            details={[
              "Topic + question + answer per pair",
              "Displayed as Q&A slides in the slideshow",
              "Topic label shown in the slide counter area",
              "Supports multiple topics",
              "Delete pairs directly from the modal",
            ]}
          />

          <FeatureCard
            badge="DATA"
            icon="💾"
            title="Data Management"
            description="Export all your data as a JSON file and import it back later. Useful for backing up your content before clearing your browser, or transferring to another device."
            details={[
              "Export all data as a single JSON file",
              "Import previously exported data",
              "Covers all content types: reminders, events, quotes, goals, words, study pairs",
              "Accessible from the Data nav button",
            ]}
          />

          <FeatureCard
            badge="PHOTOS"
            icon="🖼️"
            title="Photo Slideshow"
            description="Add photos to your slideshow rotation by pasting a hosted image URL. Photos appear alongside your text reminders, making the display more visual and personal."
            details={[
              "Add photos via hosted .jpg URL",
              "Optional caption per photo",
              "Photos cycle in the slideshow rotation",
              "Managed and deleted from the Add modal",
              "Persisted to localStorage like all other content",
            ]}
          />

          <FeatureCard
            badge="QUIZ"
            icon="❓"
            title="Quiz Mode"
            description="Add question and answer pairs for on-demand self-testing. Quiz items are accessible from the nav and displayed in the dedicated quiz panel. Set a custom time delay (5, 10, 15, 20, or 30 seconds) to control how long each question is shown before advancing."
            details={[
              "Add question + answer pairs",
              "Dedicated quiz panel in the nav",
              "Configurable time delay: 5, 10, 15, 20, or 30 seconds per question",
              "Delete individual quiz items from the modal",
              "All quiz data stored in localStorage",
            ]}
          />

          <FeatureCard
            badge="STORAGE"
            icon="🔒"
            title="100% Local Storage"
            description="Nothing leaves your device. Ever. All content is stored in your browser's localStorage. No accounts, no servers, no cloud sync. Your data is yours — and only yours."
            details={[
              "All data stored in browser localStorage",
              "No account required",
              "No data sent to any server",
              "No tracking, no analytics, no cookies",
              "Works offline after first load",
            ]}
          />

          <FeatureCard
            badge="DESIGN"
            icon="🎨"
            title="Neo-Brutalist Design"
            description="Slide & Remind is built around bold contrast. Electric yellow (#FFE600) meets near-black (#1A1A1A). Bricolage Grotesque headlines. Space Grotesk body text. Thick borders, high contrast, zero fluff."
            details={[
              "Bricolage Grotesque for display text",
              "Space Grotesk for body and UI",
              "Yellow/black high-contrast palette",
              "Brutalist hard dividers (no soft shadows)",
              "Subtle press animations on buttons",
            ]}
          />
        </div>

        {/* CTA strip */}
        <div
          style={{
            backgroundColor: "#FFE600",
            padding: "32px 32px",
            border: "2px solid #1A1A1A",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <div>
            <p
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontWeight: 900,
                fontSize: "1.4rem",
                color: "#1A1A1A",
                margin: 0,
                letterSpacing: "-0.02em",
              }}
            >
              Ready to see it live?
            </p>
            <p style={{ color: "rgba(26,26,26,0.6)", fontSize: "0.9rem", marginTop: "4px", marginBottom: 0 }}>
              Hit Display in the navbar to open the full-screen split view.
            </p>
          </div>
          <span
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "0.8rem",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              color: "rgba(26,26,26,0.5)",
            }}
          >
            ↑ Display Button — top right
          </span>
        </div>

        {/* Footer note */}
        <div
          style={{
            marginTop: "48px",
            paddingTop: "24px",
            borderTop: "2px solid #1A1A1A",
            fontSize: "13px",
            color: "#888888",
            textAlign: "center",
          }}
        >
          Slide &amp; Remind · A product of Nejo Studios · Part of the{" "}
          <a href="https://localstorageapps.com" target="_blank" rel="noopener noreferrer" style={{ color: "#1A1A1A", fontWeight: 700, textDecoration: "underline" }}>
            Local Storage Apps
          </a>{" "}
          family
        </div>
      </div>
    </div>
  );
}

interface FeatureCardProps {
  badge: string;
  icon: string;
  title: string;
  description: string;
  details: string[];
}

function FeatureCard({ badge, icon, title, description, details }: FeatureCardProps) {
  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        padding: "28px 28px 24px",
        border: "2px solid #1A1A1A",
        borderLeft: "4px solid #FFE600",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
      }}
    >
      {/* Badge + icon */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: "0.7rem",
            textTransform: "uppercase",
            letterSpacing: "0.14em",
            color: "#1A1A1A",
          }}
        >
          {badge}
        </span>
        <span style={{ fontSize: "1.25rem" }}>{icon}</span>
      </div>

      {/* Title */}
      <h3
        style={{
          fontFamily: "'Bricolage Grotesque', sans-serif",
          fontWeight: 800,
          fontSize: "1.15rem",
          color: "#1A1A1A",
          margin: 0,
          letterSpacing: "-0.02em",
          lineHeight: 1.2,
        }}
      >
        {title}
      </h3>

      {/* Description */}
      <p
        style={{
          color: "#555555",
          fontSize: "0.875rem",
          lineHeight: 1.65,
          margin: 0,
        }}
      >
        {description}
      </p>

      {/* Detail list */}
      <ul
        style={{
          margin: 0,
          paddingLeft: "16px",
          display: "flex",
          flexDirection: "column",
          gap: "5px",
        }}
      >
        {details.map((d, i) => (
          <li
            key={i}
            style={{
              fontSize: "0.82rem",
              color: "#777777",
              lineHeight: 1.5,
            }}
          >
            {d}
          </li>
        ))}
      </ul>
    </div>
  );
}

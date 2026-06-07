export default function PrivacyPage() {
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
      <div style={{ maxWidth: "760px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "48px" }}>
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
              Legal
            </span>
          </div>
          <h1
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontWeight: 900,
              fontSize: "clamp(2rem, 5vw, 3rem)",
              letterSpacing: "-0.03em",
              color: "#1A1A1A",
              margin: 0,
              lineHeight: 1.05,
            }}
          >
            Privacy Policy
          </h1>
          <p style={{ color: "#666666", marginTop: "12px", fontSize: "0.9rem" }}>
            Effective Date: January 1, 2026 &nbsp;·&nbsp; Slide &amp; Remind by Nejo Studios
          </p>
        </div>

        {/* TL;DR callout */}
        <div
          style={{
            backgroundColor: "#FFE600",
            padding: "20px 24px",
            marginBottom: "48px",
          }}
        >
          <p
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontWeight: 900,
              fontSize: "1rem",
              color: "#1A1A1A",
              margin: 0,
              letterSpacing: "-0.01em",
            }}
          >
            TL;DR — We collect absolutely nothing.
          </p>
          <p style={{ color: "#1A1A1A", fontSize: "0.9rem", marginTop: "6px", marginBottom: 0, opacity: 0.75 }}>
            All your data lives in your browser. No servers. No tracking. No accounts. No cookies. Just you and your reminders.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>

          <Section title="1. Who We Are">
            <p>
              Slide &amp; Remind is a product of <strong style={{ color: "#1A1A1A" }}>Nejo Studios</strong>,
              based in Montague, Prince Edward Island, Canada. Nejo Studios builds Local Storage Apps —
              browser-based tools that respect your privacy by design. Our products never require an account
              and never send your data anywhere.
            </p>
            <p style={{ marginTop: "12px" }}>
              Learn more about the Local Storage Apps family at{" "}
              <a href="https://localstorageapps.com" target="_blank" rel="noopener noreferrer" style={{ color: "#1A1A1A", fontWeight: 700, textDecoration: "underline" }}>
                localstorageapps.com
              </a>.
            </p>
          </Section>

          <Section title="2. Data We Collect">
            <p>
              <strong style={{ color: "#1A1A1A" }}>We collect no personal data. Full stop.</strong>
            </p>
            <p style={{ marginTop: "12px" }}>
              Slide &amp; Remind stores all user-created content — slideshow reminders and calendar events —
              exclusively in your browser's{" "}
              <code style={{ backgroundColor: "#FFE600", padding: "1px 5px", color: "#1A1A1A" }}>localStorage</code>.
              This data:
            </p>
            <ul style={{ paddingLeft: "20px", marginTop: "8px", display: "flex", flexDirection: "column", gap: "6px" }}>
              <li>Never leaves your device</li>
              <li>Is never transmitted to Nejo Studios or any third party</li>
              <li>Is never sold, shared, or analyzed</li>
              <li>Is entirely under your control at all times</li>
            </ul>
          </Section>

          <Section title="3. Cookies & Tracking">
            <p>
              We do not use cookies. We do not use analytics trackers, advertising pixels, fingerprinting
              scripts, or any third-party tracking technology. There is no telemetry of any kind built into
              Slide &amp; Remind.
            </p>
          </Section>

          <Section title="4. Third-Party Services">
            <p>
              Slide &amp; Remind loads fonts from Google Fonts (Bricolage Grotesque and Space Grotesk).
              This is a standard CDN request. Google may log the request as part of their infrastructure.
              If you prefer zero external requests, you may self-host the fonts.
            </p>
            <p style={{ marginTop: "12px" }}>
              No other third-party services, SDKs, or APIs are used.
            </p>
          </Section>

          <Section title="5. Data Storage & Deletion">
            <p>
              Your reminders and calendar events are stored in your browser's local storage. You can delete
              all App data at any time by:
            </p>
            <ul style={{ paddingLeft: "20px", marginTop: "8px", display: "flex", flexDirection: "column", gap: "6px" }}>
              <li>Using the <strong style={{ color: "#1A1A1A" }}>Data</strong> page within the App to export or clear your data</li>
              <li>Clearing your browser's site data / local storage through your browser settings</li>
            </ul>
            <p style={{ marginTop: "12px" }}>
              Because data is stored only on your device, Nejo Studios has no ability to access or recover
              your content on your behalf.
            </p>
          </Section>

          <Section title="6. Children's Privacy">
            <p>
              Slide &amp; Remind does not knowingly collect data from children under 13. Since we collect
              no data from any user, the App is safe for all ages from a data-privacy standpoint.
            </p>
          </Section>

          <Section title="7. Changes to This Policy">
            <p>
              We may update this Privacy Policy from time to time. Any changes will be posted on this page
              with an updated effective date. Since we collect no data, changes are unlikely to affect you.
            </p>
          </Section>

          <Section title="8. Contact">
            <p>
              Questions or concerns about privacy? Contact Nejo Studios. We're a small indie studio and we take privacy seriously.
            </p>
          </Section>

        </div>

        {/* Footer note */}
        <div
          style={{
            marginTop: "64px",
            paddingTop: "24px",
            borderTop: "2px solid #1A1A1A",
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "8px",
            fontSize: "13px",
            color: "#888888",
          }}
        >
          <span>© 2026{" "}
              <a href="https://nejostudios.com" target="_blank" rel="noopener noreferrer" style={{ color: "#1A1A1A", fontWeight: 700, textDecoration: "underline" }}>
                Nejo Studios
              </a>. All rights reserved.</span>
          <span>
            Slide &amp; Remind is a{" "}
            <a href="https://localstorageapps.com" target="_blank" rel="noopener noreferrer" style={{ color: "#1A1A1A", fontWeight: 700, textDecoration: "underline" }}>
              Local Storage App
            </a>
          </span>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2
        style={{
          fontFamily: "'Bricolage Grotesque', sans-serif",
          fontWeight: 800,
          fontSize: "1.15rem",
          color: "#1A1A1A",
          letterSpacing: "-0.02em",
          marginBottom: "12px",
          borderLeft: "4px solid #FFE600",
          paddingLeft: "12px",
        }}
      >
        {title}
      </h2>
      <div style={{ color: "#444444", lineHeight: 1.7, fontSize: "0.95rem" }}>
        {children}
      </div>
    </section>
  );
}

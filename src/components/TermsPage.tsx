export default function TermsPage() {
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
            Terms of Service
          </h1>
          <p style={{ color: "#666666", marginTop: "12px", fontSize: "0.9rem" }}>
            Effective Date: January 1, 2026 &nbsp;·&nbsp; Slide &amp; Remind by Nejo Studios
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>

          <Section title="1. Acceptance of Terms">
            <p>
              By accessing or using Slide &amp; Remind ("the App"), a product of Nejo Studios, you agree to be
              bound by these Terms of Service. If you do not agree, please do not use the App.
            </p>
          </Section>

          <Section title="2. About the App">
            <p>
              Slide &amp; Remind is a personal productivity display tool developed and operated by Nejo Studios,
              based in Montague, Prince Edward Island, Canada. The App is part of the Local Storage Apps product
              family — a suite of browser-based tools that store all user data exclusively in the browser's
              local storage. No account creation is required. No data is transmitted to any server.
            </p>
          </Section>

          <Section title="3. No Data Collection">
            <p>
              Slide &amp; Remind does not collect, transmit, or store any personal data on external servers.
              All content you create — including slideshow reminders and calendar events — is stored solely
              in your browser's <code style={{ backgroundColor: "#FFE600", padding: "1px 5px", color: "#1A1A1A" }}>localStorage</code>.
              This data never leaves your device.
            </p>
            <p style={{ marginTop: "12px" }}>
              Because data is stored locally in your browser, Nejo Studios has no ability to access, recover,
              or back up your content. Clearing your browser data will permanently delete your App data.
            </p>
          </Section>

          <Section title="4. Use of the App">
            <p>You agree to use Slide &amp; Remind only for lawful, personal productivity purposes. You agree not to:</p>
            <ul style={{ paddingLeft: "20px", marginTop: "8px", display: "flex", flexDirection: "column", gap: "6px" }}>
              <li>Attempt to reverse engineer or tamper with the App's source code in harmful ways</li>
              <li>Use the App to store illegal or harmful content</li>
              <li>Misrepresent the App or its origin</li>
            </ul>
          </Section>

          <Section title="5. Intellectual Property">
            <p>
              Slide &amp; Remind and all associated design, branding, and code are the intellectual property of
              Nejo Studios. The app name, logo, and visual identity may not be reproduced or reused without
              written permission from Nejo Studios.
            </p>
          </Section>

          <Section title="6. Disclaimer of Warranties">
            <p>
              The App is provided "as is" without warranty of any kind, express or implied. Nejo Studios makes
              no warranties regarding reliability, availability, or fitness for a particular purpose. Use at
              your own risk.
            </p>
          </Section>

          <Section title="7. Limitation of Liability">
            <p>
              To the fullest extent permitted by law, Nejo Studios shall not be liable for any direct,
              indirect, incidental, or consequential damages arising from your use of the App, including
              loss of data due to browser clearing or device failure.
            </p>
          </Section>

          <Section title="8. Changes to These Terms">
            <p>
              Nejo Studios reserves the right to update these Terms at any time. Continued use of the App
              after changes are posted constitutes acceptance of the new Terms. We will update the
              "Effective Date" at the top of this page when changes are made.
            </p>
          </Section>

          <Section title="9. Contact">
            <p>
              Questions about these Terms? Reach out to Nejo Studios.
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

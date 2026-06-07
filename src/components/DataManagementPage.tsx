import { useRef, useState } from "react";
import { Download, Upload, AlertTriangle, HardDrive, Shield, Clock, Trash2 } from "lucide-react";
import { getSlideshowItems, saveSlideshowItems, getCalendarEvents, saveCalendarEvents } from "@/lib/storage";

interface DataManagementPageProps {
  onDataImported: () => void;
}

export default function DataManagementPage({ onDataImported }: DataManagementPageProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importError, setImportError] = useState("");
  const [importSuccess, setImportSuccess] = useState("");

  const handleExport = () => {
    const data = {
      slideshowItems: getSlideshowItems(),
      calendarEvents: getCalendarEvents(),
      exportedAt: new Date().toISOString(),
      version: "1.0",
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `slide-and-remind-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError("");
    setImportSuccess("");

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const parsed = JSON.parse(evt.target?.result as string);
        if (!parsed.slideshowItems || !parsed.calendarEvents) {
          setImportError("Invalid file format. Please use a file exported from Slide & Remind.");
          return;
        }
        saveSlideshowItems(parsed.slideshowItems);
        saveCalendarEvents(parsed.calendarEvents);
        setImportSuccess(
          `Successfully imported ${parsed.slideshowItems.length} reminder(s) and ${parsed.calendarEvents.length} event(s).`
        );
        onDataImported();
      } catch {
        setImportError("Could not read the file. Make sure it is a valid JSON backup.");
      }
    };
    reader.readAsText(file);
    // reset input so same file can be re-selected
    e.target.value = "";
  };

  return (
    <div
      className="h-full overflow-y-auto"
      style={{ backgroundColor: "#F5F5F0" }}
    >
      {/* Sticky notice banner */}
      <div
        style={{
          backgroundColor: "#FFE600",
          borderBottom: "3px solid #1A1A1A",
          padding: "14px 32px",
        }}
      >
        <p
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "0.9rem",
            fontWeight: 600,
            color: "#1A1A1A",
            maxWidth: "900px",
            margin: "0 auto",
          }}
        >
          📌 Important Note: This is a local storage app. Your data is stored in your browser and will be deleted if
          you clear your browser history or cache. To save your work or move it to another device,
          regularly export your data using the button below.
        </p>
      </div>

      <div style={{ maxWidth: "760px", margin: "0 auto", padding: "40px 32px 64px" }}>
        {/* Page Title */}
        <h1
          style={{
            fontFamily: "'Bricolage Grotesque', sans-serif",
            fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
            fontWeight: 800,
            color: "#1A1A1A",
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
            marginBottom: "8px",
          }}
        >
          Data Management
        </h1>
        <p
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "1rem",
            color: "rgba(26,26,26,0.5)",
            marginBottom: "40px",
          }}
        >
          Manage, back up, and restore your Slide &amp; Remind data.
        </p>

        {/* Storage Information */}
        <Section title="Storage Information">
          <InfoRow
            icon={<HardDrive size={16} strokeWidth={2} />}
            label="Current Storage"
            value="Local Browser Storage"
          />
          <InfoRow
            icon={<Clock size={16} strokeWidth={2} />}
            label="Data Persistence"
            value="Your data is stored locally on this device"
          />
          <InfoRow
            icon={<Shield size={16} strokeWidth={2} />}
            label="Privacy"
            value="All data remains on your device only"
          />
          <InfoRow
            icon={<Trash2 size={16} strokeWidth={2} />}
            label="Clear History"
            value="Your data will be erased if you clear your browser history. Please periodically export your data."
            warning
          />
        </Section>

        {/* Export */}
        <Section title="Export Data">
          <p
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "0.95rem",
              color: "rgba(26,26,26,0.65)",
              marginBottom: "20px",
            }}
          >
            Download your data as a JSON file for backup. Keep this file somewhere safe so you can
            restore it later or move it to another device.
          </p>
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-5 py-3 rounded-sm transition-transform active:scale-95"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "0.85rem",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              backgroundColor: "#FFE600",
              color: "#1A1A1A",
              border: "2px solid #1A1A1A",
              cursor: "pointer",
            }}
          >
            <Download size={15} strokeWidth={2.5} />
            Download Backup (JSON)
          </button>
        </Section>

        {/* Import */}
        <Section title="Import Data">
          <p
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "0.95rem",
              color: "rgba(26,26,26,0.65)",
              marginBottom: "16px",
            }}
          >
            Restore data from a previously exported JSON file.
          </p>

          {/* Warning box */}
          <div
            className="flex items-start gap-3 rounded-sm px-4 py-3 mb-5"
            style={{
              backgroundColor: "rgba(229,62,62,0.08)",
              border: "2px solid rgba(229,62,62,0.35)",
            }}
          >
            <AlertTriangle size={16} strokeWidth={2.5} style={{ color: "#e53e3e", flexShrink: 0, marginTop: "2px" }} />
            <p
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "0.85rem",
                fontWeight: 600,
                color: "#c53030",
              }}
            >
              Warning: Importing will replace all current data.
            </p>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            className="hidden"
            onChange={handleImport}
          />
          <button
            onClick={() => {
              setImportError("");
              setImportSuccess("");
              fileInputRef.current?.click();
            }}
            className="flex items-center gap-2 px-5 py-3 rounded-sm transition-transform active:scale-95"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "0.85rem",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              backgroundColor: "transparent",
              color: "#1A1A1A",
              border: "2px solid #1A1A1A",
              cursor: "pointer",
            }}
          >
            <Upload size={15} strokeWidth={2.5} />
            Choose Backup File
          </button>

          {importError && (
            <p
              className="mt-3"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "0.85rem",
                color: "#e53e3e",
                fontWeight: 600,
              }}
            >
              ✕ {importError}
            </p>
          )}
          {importSuccess && (
            <p
              className="mt-3"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "0.85rem",
                color: "#1a7a3a",
                fontWeight: 600,
              }}
            >
              ✓ {importSuccess}
            </p>
          )}
        </Section>
      </div>
    </div>
  );
}

/* ── Sub-components ───────────────────────────────────────────── */

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div
      className="mb-10 rounded-sm overflow-hidden"
      style={{ border: "2px solid #1A1A1A", backgroundColor: "#FFFFFF" }}
    >
      <div
        style={{
          backgroundColor: "#1A1A1A",
          padding: "10px 20px",
        }}
      >
        <h2
          style={{
            fontFamily: "'Bricolage Grotesque', sans-serif",
            fontSize: "0.85rem",
            fontWeight: 800,
            color: "#FFE600",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
          }}
        >
          {title}
        </h2>
      </div>
      <div style={{ padding: "24px" }}>{children}</div>
    </div>
  );
}

function InfoRow({
  icon,
  label,
  value,
  warning = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  warning?: boolean;
}) {
  return (
    <div
      className="flex items-start gap-3 py-3"
      style={{ borderBottom: "1px solid rgba(26,26,26,0.08)" }}
    >
      <span style={{ color: warning ? "#e53e3e" : "rgba(26,26,26,0.4)", marginTop: "2px" }}>
        {icon}
      </span>
      <div className="flex-1">
        <span
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "0.8rem",
            fontWeight: 700,
            color: "rgba(26,26,26,0.45)",
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            display: "block",
            marginBottom: "2px",
          }}
        >
          {label}
        </span>
        <span
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "0.92rem",
            fontWeight: 500,
            color: warning ? "#c53030" : "#1A1A1A",
          }}
        >
          {value}
        </span>
      </div>
    </div>
  );
}

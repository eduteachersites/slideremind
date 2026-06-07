import { useMemo } from "react";
import { CalendarEvent } from "@/types/app";
import { format, addDays, startOfDay, isSameDay } from "date-fns";
import { getEventsForDate, recurrenceLabel } from "@/lib/recurrence";

interface CalendarPanelProps {
  events: CalendarEvent[];
}

export default function CalendarPanel({ events }: CalendarPanelProps) {
  const today = startOfDay(new Date());

  const days = useMemo(() => {
    return [0, 1, 2].map((offset) => {
      const date = addDays(today, offset);
      const dayEvents = getEventsForDate(events, date);
      return { date, events: dayEvents };
    });
  }, [events, today]);

  const hasAnyEvents = days.some((d) => d.events.length > 0);

  return (
    <div
      className="h-full overflow-y-auto"
      style={{ backgroundColor: "#F5F5F0" }}
    >
      {/* Panel header */}
      <div
        className="sticky top-0 z-10 px-8 pt-8 pb-4"
        style={{ backgroundColor: "#F5F5F0" }}
      >
        <h2
          style={{
            fontFamily: "'Bricolage Grotesque', sans-serif",
            fontSize: "clamp(1.42rem, 2.59vw, 1.94rem)",
            fontWeight: 700,
            color: "#1A1A1A",
            letterSpacing: "-0.01em",
            textTransform: "uppercase",
          }}
        >
          Upcoming
        </h2>
        <p
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "1.04rem",
          }}
        >
          Next 3 days
        </p>
      </div>

      <div className="px-8 pb-8 space-y-8">
        {!hasAnyEvents ? (
          <div className="flex flex-col items-center justify-center py-16">
            <p
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: "clamp(1.62rem, 3.24vw, 2.59rem)",
                fontWeight: 700,
                color: "rgba(26,26,26,0.25)",
                textAlign: "center",
              }}
            >
              Clear schedule.
            </p>
            <p
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "1.17rem",
                fontWeight: 500,
                color: "rgba(26,26,26,0.3)",
                marginTop: "8px",
                textAlign: "center",
              }}
            >
              No events in the next 3 days.
            </p>
          </div>
        ) : (
          days.map(({ date, events: dayEvents }) => (
            <div key={date.toISOString()}>
              {/* Date header */}
              <div className="mb-3">
                <div className="flex items-baseline gap-3">
                  <span
                    style={{
                      fontFamily: "'Bricolage Grotesque', sans-serif",
                      fontSize: "clamp(1.94rem, 3.89vw, 3.24rem)",
                      fontWeight: 800,
                      color: "#1A1A1A",
                      lineHeight: 1,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {format(date, "d")}
                  </span>
                  <div>
                    <p
                      style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontSize: "1.23rem",
                        fontWeight: 700,
                        color: "#1A1A1A",
                      }}
                    >
                      {isSameDay(date, today)
                        ? "Today"
                        : isSameDay(date, addDays(today, 1))
                        ? "Tomorrow"
                        : format(date, "EEEE")}
                    </p>
                    <p
                      style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontSize: "0.97rem",
                        fontWeight: 500,
                        color: "rgba(26,26,26,0.45)",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                      }}
                    >
                      {format(date, "MMMM yyyy")}
                    </p>
                  </div>
                </div>
                <div
                  className="mt-2"
                  style={{
                    height: "2px",
                    backgroundColor: "#1A1A1A",
                    opacity: 0.1,
                  }}
                />
              </div>

              {/* Events */}
              {dayEvents.length === 0 ? (
                <p
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "1.1rem",
                    fontWeight: 400,
                    color: "rgba(26,26,26,0.3)",
                    paddingLeft: "4px",
                    fontStyle: "italic",
                  }}
                >
                  No events
                </p>
              ) : (
                <div className="space-y-2">
                  {dayEvents.map((event) => {
                    const rl = recurrenceLabel(event);
                    return (
                      <div
                        key={event.id}
                        className="flex items-start gap-3 py-3 px-4 rounded-sm"
                        style={{
                          borderLeft: "3px solid #FFE600",
                          backgroundColor: "rgba(255,255,255,0.65)",
                        }}
                      >
                        <div
                          className="shrink-0 pt-0.5"
                          style={{
                            fontFamily: "'Space Grotesk', sans-serif",
                            fontSize: "1.04rem",
                            letterSpacing: "0.03em",
                            minWidth: "56px",
                          }}
                        >
                          {formatTime(event.time)}
                        </div>
                        <div style={{ flex: 1 }}>
                          <div
                            style={{
                              fontFamily: "'Space Grotesk', sans-serif",
                              fontSize: "1.23rem",
                            }}
                          >
                            {event.title}
                          </div>
                          {rl && (
                            <div
                              style={{
                                fontFamily: "'Space Grotesk', sans-serif",
                                fontSize: "0.7rem",
                                fontWeight: 700,
                                textTransform: "uppercase",
                                letterSpacing: "0.06em",
                                color: "rgba(26,26,26,0.45)",
                                marginTop: "2px",
                                display: "flex",
                                alignItems: "center",
                                gap: "4px",
                              }}
                            >
                              <span
                                style={{
                                  display: "inline-block",
                                  width: "6px",
                                  height: "6px",
                                  backgroundColor: "#FFE600",
                                  border: "1px solid rgba(26,26,26,0.3)",
                                  borderRadius: "1px",
                                }}
                              />
                              {rl}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function formatTime(time: string): string {
  if (!time) return "";
  const [hStr, mStr] = time.split(":");
  const h = parseInt(hStr, 10);
  const m = mStr || "00";
  const ampm = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 || 12;
  return `${h12}:${m} ${ampm}`;
}

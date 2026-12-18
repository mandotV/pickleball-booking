import { useMemo, useState } from "react";
import { Container } from "react-bootstrap";
import "./css/Calendar.css";
import { ChevronLeft, ChevronRight } from 'react-bootstrap-icons';

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const pad = (n) => String(n).padStart(2, "0");
const toKey = (d) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const sameDay = (a, b) => toKey(a) === toKey(b);

/**
 * Demo data so the calendar isn't empty. Replace by passing your own
 * `events` prop: an object keyed by "YYYY-MM-DD", each value an array of
 * { id, time, title, court, type: "open" | "clinic" | "league", spots }.
 */
function buildDemoEvents() {
  const events = {};
  const today = new Date();
  for (let offset = -1; offset <= 1; offset++) {
    const first = new Date(today.getFullYear(), today.getMonth() + offset, 1);
    const days = new Date(
      first.getFullYear(),
      first.getMonth() + 1,
      0,
    ).getDate();
    for (let day = 1; day <= days; day++) {
      const d = new Date(first.getFullYear(), first.getMonth(), day);
      const key = toKey(d);
      const dow = d.getDay();
      const list = [];
      if (dow === 2 || dow === 4) {
        list.push({
          id: `${key}-a`,
          time: "6:00 PM",
          title: "Open play",
          court: "Courts 1–3",
          type: "open",
          spots: 6,
        });
      }
      if (dow === 6) {
        list.push({
          id: `${key}-b`,
          time: "8:00 AM",
          title: "Beginner clinic",
          court: "Court 2",
          type: "clinic",
          spots: 3,
        });
        list.push({
          id: `${key}-c`,
          time: "10:00 AM",
          title: "Open play",
          court: "Courts 1–4",
          type: "open",
          spots: 10,
        });
      }
      if (dow === 0) {
        list.push({
          id: `${key}-d`,
          time: "4:00 PM",
          title: "Club league night",
          court: "All courts",
          type: "league",
          spots: 0,
        });
      }
      if (list.length) events[key] = list;
    }
  }
  return events;
}

export default function Calendar({ events }) {
  const data = useMemo(() => events ?? buildDemoEvents(), [events]);
  const today = new Date();

  const [viewDate, setViewDate] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1),
  );
  const [selected, setSelected] = useState(today);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const leading = new Date(year, month, 0).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells = [
    ...Array.from({ length: leading }, () => null),
    ...Array.from(
      { length: daysInMonth },
      (_, i) => new Date(year, month, i + 1),
    ),
  ];

  const changeMonth = (delta) => setViewDate(new Date(year, month + delta, 1));

  const goToday = () => {
    setViewDate(new Date(today.getFullYear(), today.getMonth(), 1));
    setSelected(today);
  };

  const selectedEvents = data[toKey(selected)] ?? [];

  return (
    <section className="klc-cal-section">
      <Container className="klc-cal-container">
        {/* Calendar */}
        <div className="klc-cal">
          <div className="klc-cal-head">
            <h2 className="klc-cal-month" aria-live="polite">
              {viewDate.toLocaleDateString("en-US", {
                month: "long",
                year: "numeric",
              })}
            </h2>
            <div className="klc-cal-controls">
              <button type="button" className="klc-cal-today" onClick={goToday}>
                Today
              </button>
              <button
                type="button"
                className="klc-cal-nav"
                onClick={() => changeMonth(-1)}
                aria-label="Previous month"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="klc-cal-nav"
                onClick={() => changeMonth(1)}
                aria-label="Next month"
              >
               <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="klc-cal-grid" role="grid" aria-label="Calendar">
            {WEEKDAYS.map((w) => (
              <div key={w} className="klc-cal-weekday" role="columnheader">
                {w}
              </div>
            ))}

            {cells.map((date, i) => {
              if (!date)
                return <div key={`blank-${i}`} className="klc-cal-blank" />;

              const key = toKey(date);
              const isSelected = sameDay(date, selected);
              const isToday = sameDay(date, today);
              const count = data[key]?.length ?? 0;

              const classes = [
                "klc-cal-day",
                isSelected && "is-selected",
                isToday && "is-today",
                count > 0 && "has-events",
              ]
                .filter(Boolean)
                .join(" ");

              return (
                <button
                  key={key}
                  type="button"
                  className={classes}
                  onClick={() => setSelected(date)}
                  aria-pressed={isSelected}
                  aria-label={`${date.toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                  })}, ${count === 0 ? "no sessions" : `${count} session${count > 1 ? "s" : ""}`}`}
                >
                  <span className="klc-cal-num">{date.getDate()}</span>
                  {count > 0 && <span className="klc-cal-dot" aria-hidden />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected date details */}
        <div className="klc-detail" aria-live="polite">
          {selectedEvents.length === 0 ? (
            <div className="klc-empty">
              <p className="mb-2">
                No sessions scheduled. The courts are open for booking.
              </p>
            </div>
          ) : (
            <ul className="klc-events">
              {selectedEvents.map((ev) => (
                <li key={ev.id} className={`klc-event type-${ev.type}`}>
                  <div className="klc-event-time">{ev.time}</div>
                  <div className="klc-event-body">
                    <div className="klc-event-title">{ev.title}</div>
                    <div className="klc-event-meta">{ev.court}</div>
                  </div>
                  <div className="klc-event-spots">
                    {ev.spots > 0 ? (
                      <>
                        <strong>{ev.spots}</strong> spots left
                      </>
                    ) : (
                      "Full"
                    )}
                  </div>
                  <div className="col-6">
                    <a href="/join" className="klc-detail-cta">
                      Join
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Container>
    </section>
  );
}

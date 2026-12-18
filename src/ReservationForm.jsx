import { useMemo, useState } from "react";
import { Container } from "react-bootstrap";
import "./css/ReservationForm.css";

const COURTS = [1, 2];
const MAX_PLAYERS = 100;
const FIRST_HOUR = 6; // 6:00 AM
const LAST_HOUR = 21; // last slot starts 9:00 PM

const pad = (n) => String(n).padStart(2, "0");
const toKey = (d) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

const fmtHour = (h) => {
  const suffix = h >= 12 ? "PM" : "AM";
  const hr = h % 12 === 0 ? 12 : h % 12;
  return `${hr}:00 ${suffix}`;
};

const SLOTS = Array.from({ length: LAST_HOUR - FIRST_HOUR + 1 }, (_, i) => {
  const h = FIRST_HOUR + i;
  return { hour: h, label: `${fmtHour(h)} – ${fmtHour(h + 1)}` };
});

/**
 * Demo availability so the form shows some taken slots. Replace by passing
 * an `isBooked(dateKey, court, hour)` prop that checks your real bookings.
 */
function demoIsBooked(dateKey, court, hour) {
  const str = `${dateKey}-${court}-${hour}`;
  let hash = 0;
  for (let i = 0; i < str.length; i++)
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  return hash % 4 === 0;
}

export default function ReservationForm({ isBooked = demoIsBooked, onSubmit }) {
  const now = new Date();
  const todayKey = toKey(now);

  const [name, setName] = useState("");
  const [court, setCourt] = useState(1);
  const [players, setPlayers] = useState(2);
  const [date, setDate] = useState(todayKey);
  const [slot, setSlot] = useState(null); // hour number
  const [errors, setErrors] = useState({});
  const [confirmed, setConfirmed] = useState(null);

  const slotStates = useMemo(
    () =>
      SLOTS.map((s) => {
        const past = date === todayKey && s.hour <= now.getHours();
        const taken = isBooked(date, court, s.hour);
        return {
          ...s,
          disabled: past || taken,
          reason: past ? "Past" : taken ? "Booked" : null,
        };
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [date, court, isBooked],
  );

  const [slots, setSlots] = useState([]); // e.g. [9, 10]

  const toggleSlot = (hour) => {
    setSlots((prev) =>
      prev.includes(hour)
        ? prev.filter((h) => h !== hour)
        : [...prev, hour].sort((a, b) => a - b),
    );
  };

  const changeCourt = (c) => {
    setCourt(c);
    setSlot(null);
  };

  const changeDate = (value) => {
    setDate(value);
    setSlot(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!name.trim()) next.name = "Enter the client's name.";
    if (slot === null) next.slot = "Choose a time slot.";
    setErrors(next);
    if (Object.keys(next).length) return;

    const booking = {
      name: name.trim(),
      court,
      players,
      date,
      startHour: slot,
      slotLabel: SLOTS.find((s) => s.hour === slot).label,
    };
    onSubmit?.(booking);
    setConfirmed(booking);
  };

  const reset = () => {
    setName("");
    setCourt(1);
    setPlayers(2);
    setDate(todayKey);
    setSlot(null);
    setErrors({});
    setConfirmed(null);
  };

  if (confirmed) {
    const [y, m, d] = confirmed.date.split("-").map(Number);
    const pretty = new Date(y, m - 1, d).toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
    return (
      <section className="klc-book-section">
        <Container className="klc-book-container">
          <div className="klc-book-card klc-confirm" role="status">
            <h2 className="klc-book-title">Court booked</h2>
            <dl className="klc-confirm-list">
              <div>
                <dt>Name</dt>
                <dd>{confirmed.name}</dd>
              </div>
              <div>
                <dt>Court</dt>
                <dd>Court {confirmed.court}</dd>
              </div>
              <div>
                <dt>Players</dt>
                <dd>{confirmed.players}</dd>
              </div>
              <div>
                <dt>Date</dt>
                <dd>{pretty}</dd>
              </div>
              <div>
                <dt>Time</dt>
                <dd>{confirmed.slotLabel}</dd>
              </div>
              <div>
                <dt>Reference No.</dt>
                <dd></dd>
              </div>
            </dl>
            <button type="button" className="klc-submit" onClick={reset}>
              Book another court
            </button>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="klc-book-section">
      <Container className="klc-book-container">
        <form className="klc-book-card" onSubmit={handleSubmit} noValidate>
          <h2 className="klc-book-title">Book a court</h2>

          {/* Name */}
          <div className="klc-field">
            <label htmlFor="klc-name" className="klc-label">
              Client name
            </label>
            <input
              id="klc-name"
              type="text"
              className={`klc-input ${errors.name ? "is-invalid" : ""}`}
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "klc-name-err" : undefined}
            />
            {errors.name && (
              <div id="klc-name-err" className="klc-error">
                {errors.name}
              </div>
            )}
          </div>

          {/* Court + players */}
          <div className="klc-row">
            <fieldset className="klc-field">
              <legend className="klc-label">Court number</legend>
              <div className="klc-segment">
                {COURTS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className={`klc-seg-btn ${court === c ? "is-active" : ""}`}
                    onClick={() => changeCourt(c)}
                    aria-pressed={court === c}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="klc-field">
              <span className="klc-label" id="klc-players-label">
                Number of players
              </span>
              <div
                className="klc-stepper"
                role="group"
                aria-labelledby="klc-players-label"
              >
                <button
                  type="button"
                  className="klc-step-btn"
                  onClick={() => setPlayers((p) => Math.max(1, p - 1))}
                  disabled={players <= 1}
                  aria-label="Remove a player"
                >
                  −
                </button>
                <input
                  type="number"
                  className="klc-step-value"
                  min={1}
                  max={MAX_PLAYERS}
                  value={players}
                  aria-label="Number of players"
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val === "") {
                      setPlayers("");
                      return;
                    }
                    const num = Number(val);
                    if (!Number.isNaN(num)) {
                      setPlayers(Math.max(1, Math.min(MAX_PLAYERS, num)));
                    }
                  }}
                  onBlur={() => {
                    if (players === "" || players < 1) {
                      setPlayers(1);
                    }
                  }}
                />
                <button
                  type="button"
                  className="klc-step-btn"
                  onClick={() =>
                    setPlayers((p) => Math.min(MAX_PLAYERS, p + 1))
                  }
                  disabled={players >= MAX_PLAYERS}
                  aria-label="Add a player"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Date */}
          <div className="klc-field">
            <label htmlFor="klc-date" className="klc-label">
              Date
            </label>
            <input
              id="klc-date"
              type="date"
              className="klc-input klc-date"
              value={date}
              min={todayKey}
              onChange={(e) => e.target.value && changeDate(e.target.value)}
            />
          </div>

          {/* Slots */}
          <fieldset className="klc-field">
            <legend className="klc-label">Time slot · Court {court}</legend>
            <div className="klc-slots">
              {slotStates.map((s) => {
                const isSelected = slots.includes(s.hour);
                return (
                  <button
                    key={s.hour}
                    type="button"
                    className={`klc-slot ${isSelected ? "is-active" : ""}`}
                    disabled={s.disabled}
                    onClick={() => toggleSlot(s.hour)}
                    aria-pressed={isSelected}
                  >
                    <span className="klc-slot-time">{s.label}</span>
                    {s.reason && (
                      <span className="klc-slot-note">{s.reason}</span>
                    )}
                  </button>
                );
              })}
            </div>
            {errors.slots && <div className="klc-error">{errors.slots}</div>}
          </fieldset>

          <button type="submit" className="klc-submit">
            Confirm booking
          </button>
        </form>
      </Container>
    </section>
  );
}

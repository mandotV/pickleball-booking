import React from "react";
import "./css/Calendar.css";

function BookingDetails() {
  return (
    <div className="klc-detail" aria-live="polite">
      <h3 className="klc-detail-title">
        Client Name
      </h3>

      {selectedEvents.length === 0 ? (
        <div className="klc-empty">
          <p className="mb-2">
            No bookings yet, Be the first one to book.
          </p>
          <a href="/reservation" className="klc-detail-cta">
            Book a court
          </a>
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
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default BookingDetails;

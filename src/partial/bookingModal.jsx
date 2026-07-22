import React from 'react';

function BookingModal({ isOpen, onClose, booking }) {
  if (!isOpen || !booking) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div className="grid grid-cols-6 gap-1">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600 col-start-1 col-span-4">
              Booking details
            </p>
            <h2 className="mt-3 text-2xl font-bold text-slate-900 text-center col-start-1 col-span-2">{booking.court}</h2>
          </div>
        </div>

        <div className="mt-6 space-y-4 bg-slate-50 grid grid-cols-4">
          <div className="rounded-xl p-4 col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Date
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-800">{booking.date}</p>
          </div>

          <div className="rounded-xl p-4 col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Guest name
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-800">{booking.guestName}</p>
          </div>

          <div className="rounded-xl p-4 col-start-1 col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Number Of Players
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-800">{booking.numberOfPlayers}</p>
          </div>

          <div className="rounded-xl p-4 col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Time slot
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-800">{booking.time}</p>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookingModal;

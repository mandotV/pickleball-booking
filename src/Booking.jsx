import React, { useState } from 'react';
import BookingModal from './partial/bookingModal';

const bookingsSampleList = [
  { id: 1, court: 'Court 1', time: '8:00 PM - 9:00 PM', user: 'John Doe', date: 'July 24, 2026', guestName: 'John Doe', numberOfPlayers: 4, status: 'Paid' },
  { id: 2, court: 'Court 2', time: '9:00 PM - 10:00 PM', user: 'Jane Smith', date: 'July 25, 2026', guestName: 'Jane Smith', numberOfPlayers: 2, status: 'Pending' },
  { id: 3, court: 'Court 3', time: '10:00 PM - 11:00 PM', user: 'Alice Brown', date: 'July 26, 2026', guestName: 'Alice Brown', numberOfPlayers: 3, status: 'Confirmed' },
  { id: 4, court: 'Court 1', time: '11:00 PM - 12:00 AM', user: 'Bob Wilson', date: 'July 27, 2026', guestName: 'Bob Wilson', numberOfPlayers: 4, status: 'Paid' },
  { id: 5, court: 'Court 2', time: '12:00 AM - 1:00 AM', user: 'Charlie Davis', date: 'July 28, 2026', guestName: 'Charlie Davis', numberOfPlayers: 2, status: 'Pending' },
  { id: 6, court: 'Court 3', time: '1:00 AM - 2:00 AM', user: 'Eve Miller', date: 'July 29, 2026', guestName: 'Eve Miller', numberOfPlayers: 3, status: 'Confirmed' },
];

function Bookings() {
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openBookingModal = (booking) => {
    setSelectedBooking(booking);
    setIsModalOpen(true);
  };

  const closeBookingModal = () => {
    setIsModalOpen(false);
    setSelectedBooking(null);
  };

  const statusColors = {
    Confirmed: 'text-indigo-600',
    Pending: 'text-amber-500',
    Paid: 'text-emerald-600'
  };

  return (
    <section className="relative pt-12 pb-24 px-6">
      <div className="w-full h-[2px] bg-gray-300 my-4"></div>
      <div className="flex flex-col">
        <div className="flex flex-row">
        <h1>Track Booking</h1>
        <div className="group relative flex items-center justify-center mx-3 cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" className="size-6 text-yellow-500" fill="currentColor" viewBox="0 0 24 24">
            <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm11.378-3.917c-.89-.777-2.366-.777-3.255 0a.75.75 0 0 1-.988-1.129c1.454-1.272 3.776-1.272 5.23 0 1.513 1.324 1.513 3.518 0 4.842a3.75 3.75 0 0 1-.837.552c-.676.328-1.028.774-1.028 1.152v.75a.75.75 0 0 1-1.5 0v-.75c0-1.279 1.06-2.107 1.875-2.502.182-.088.351-.199.503-.331.83-.727.83-1.857 0-2.584ZM12 18a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" clipRule="evenodd" />
          </svg>
          <div className="absolute left-full ml-2 w-48 rounded bg-slate-800 p-2 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100 shadow-lg z-10 pointer-events-none">
            Enter your booking ID to track the real-time status of your reservation.
          </div>
        </div>

        </div>

        <div className="max-w-2xl">
          <div className="lg:col-span-3 text-left space-y-8">
            <div className="bg-white p-4 rounded-lg shadow-xl shadow-slate-100 border border-slate-100 max-w-sm space-y-4 sm:space-y-0 sm:flex sm:items-center sm:space-x-3">
              <div className="flex-3">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">Dates</label>
                <input
                  type="text"
                  placeholder="Select dates"
                  className="w-full text-slate-800 placeholder-slate-400 font-medium focus:outline-none text-sm bg-transparent"
                  onFocus={(e) => (e.target.type = 'date')}
                  onBlur={(e) => (e.target.type = 'text')}
                />
              </div>
            </div>
          </div>
        </div>

      </div>
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
        {bookingsSampleList.map((booking) => (
          <button
            key={booking.id}
            type="button"
            onClick={() => openBookingModal(booking)}
            className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 m-5 text-left transition-shadow hover:shadow-md cursor-pointer"
          >
            <div className="flex flex-col gap-1">
              <h3 className="text-lg font-bold text-slate-800">{booking.court}</h3>
              <div className="w-full h-px bg-slate-100 my-2"></div>
              <div className="flex flex-row justify-between text-sm text-slate-600 gap-1">
                <div className="flex flex-col">
                  <p className="font-medium text-blue-600">🕒 {booking.time}</p>
                  <p className="text-slate-500">
                    👤 Booked by: <span className="font-medium text-slate-700">{booking.user}</span>
                  </p>
                </div>
                <p className={`font-medium ${statusColors[booking.status] || 'text-slate-600'}`}>
                  {booking.status}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <BookingModal
        isOpen={isModalOpen}
        booking={selectedBooking}
        onClose={closeBookingModal}
      />
    </section>
  );
}

export default Bookings;
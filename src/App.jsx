import { BrowserRouter, Routes, Route, Navigate } from 'react-router'
import { useState } from 'react'
import './App.css'
import Home from './LandingPage.jsx'
import Booking from './Booking.jsx'
import HeaderPage from './Header.jsx'
import Calendar from './Calendar.jsx'
import ReservationForm from './ReservationForm.jsx'


function App() {
  return (
    <BrowserRouter>
      <div className="flex-grow-1 d-flex flex-column min-width-0">
        <HeaderPage />

        <main className="flex-grow-1 p-0">
          <Routes>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/home" element={<Home />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/reservation" element={<ReservationForm />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App

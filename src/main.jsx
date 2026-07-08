import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
//import App from './App.jsx'
import Header from './Header.jsx'
import HeroSection from './LandingPage.jsx'
import Bookings from './Booking.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header />
    <HeroSection />
    <Bookings />
  </StrictMode>,
)

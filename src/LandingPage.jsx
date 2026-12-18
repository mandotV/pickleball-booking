import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Carousel from "react-bootstrap/Carousel";
import "./css/LandingPage.css";

/**
 * Slides without an `image` show a pickleball court drawing instead.
 * Replace the placeholder copy and add your own photos as you like.
 */
const SLIDES = [
  {
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS90rQc06WOmV1KWOYjatCbi3wPw-rd7OtMa-K8ltxesd4hcZmcOcYqeXF_&s=10",
    alt: "Kitchen Lane Club courts",
    title: "Your court is ready when you are",
    text: "Pick a court, choose a slot and play.",
  },
  {
    title: "Book by the hour",
    text: "Open every day from 6 AM to 10 PM.",
  },
  {
    title: "Bring the whole crew",
    text: "Up to four players on each court.",
  },
];

function CourtArt() {
  return (
    <svg
      className="klc-court-svg"
      viewBox="0 0 400 300"
      role="img"
      aria-label="Pickleball court drawing"
    >
      <g fill="none" stroke="#a9cdbb" strokeWidth="3" strokeLinecap="round">
        <rect x="40" y="30" width="320" height="240" rx="4" />
        {/* kitchen (non-volley zone) lines */}
        <line x1="149" y1="30" x2="149" y2="270" />
        <line x1="251" y1="30" x2="251" y2="270" />
        {/* service center lines */}
        <line x1="40" y1="150" x2="149" y2="150" />
        <line x1="251" y1="150" x2="360" y2="150" />
        {/* net */}
        <line x1="200" y1="18" x2="200" y2="282" strokeWidth="5" stroke="#e4eeeb" />
      </g>
    </svg>
  );
}

export default function LandingPage() {
  return (
    <section className="klc-hero">
      <div className="klc-blob klc-blob-a" aria-hidden />
      <div className="klc-blob klc-blob-b" aria-hidden />

      <Container className="klc-hero-container">
        <Row className="align-items-center gy-5">
          <Col lg={6}>
            <h1 className="klc-hero-title">
              Book your court now!
              <span className="klc-hero-accent">
                Quality time with friends and family
              </span>
            </h1>

            {/* <div className="klc-hero-actions">
              <a href="/reservation" className="klc-hero-cta">
                Book a court
              </a>
              <a href="/calendar" className="klc-hero-link">
                See the calendar
              </a>
            </div> */}

            <div className="klc-hero-actions">
              <a href="/message" className="klc-hero-cta">
                Message Us
              </a>
            </div>
          </Col>

          <Col lg={6}>
            <Carousel
              fade
              interval={5000}
              className="klc-carousel"
              prevIcon={<span className="klc-arrow" aria-hidden>‹</span>}
              nextIcon={<span className="klc-arrow" aria-hidden>›</span>}
            >
              {SLIDES.map((s) => (
                <Carousel.Item key={s.title}>
                  <div className="klc-slide">
                    {s.image ? (
                      <img className="klc-slide-img" src={s.image} alt={s.alt} />
                    ) : (
                      <div className="klc-slide-art">
                        <CourtArt />
                      </div>
                    )}
                    <Carousel.Caption>
                      <h2 className="klc-caption-title">{s.title}</h2>
                      <p className="klc-caption-text">{s.text}</p>
                    </Carousel.Caption>
                  </div>
                </Carousel.Item>
              ))}
            </Carousel>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
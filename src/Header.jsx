import { Navbar, Nav, Container } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "./css/Header.css";

export default function Header() {
  const path = typeof window !== "undefined" ? window.location.pathname : "";

  return (
    <Navbar expand="sm" sticky="top" variant="dark" className="klc-header">
      <Container className="klc-container">
        <Navbar.Brand href="/" className="d-flex align-items-center gap-2">
          <span className="klc-title">Kitchen Lane Club</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="klc-nav" className="klc-toggler" />

        <Navbar.Collapse id="klc-nav">
          <Nav className="ms-auto align-items-sm-center gap-2 gap-sm-3 pt-3 pt-sm-0">
            <Nav.Link
              href="/calendar"
              className={`klc-link ${path === "/calendar" ? "active" : ""}`}
            >
              Calendar
            </Nav.Link>
            <Nav.Link href="/reservation" className="klc-cta">
              Book a court
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
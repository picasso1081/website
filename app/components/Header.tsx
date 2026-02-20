'use client';

import { Navbar, Nav, Container } from 'react-bootstrap';
import { TelephoneFill } from 'react-bootstrap-icons';

const Header = () => {
  return (
    <Navbar bg="white" expand="lg" fixed="top" className="border-bottom">
      <Container>
        <a href="/" className="navbar-brand">
          Dan&apos;s Paint & GC
        </a>
        <Nav className="ms-auto">
          <a href="tel:+18577629752" className="nav-link fw-bold">
            <TelephoneFill className="me-2" />
            <span className="visually-hidden">Call us at</span>
            (857) 762-9752
          </a>
        </Nav>
      </Container>
    </Navbar>
  );
};

export default Header;

'use client';

import React from 'react';
import { Container, Row, Col, Button, Nav } from 'react-bootstrap';

const Footer = () => {
    const gmbLink = "https://share.google/XyJXAd4BFOcL6hRoK";
    const currentYear = new Date().getFullYear();

    return (
        <Container as="footer" className="py-3 my-4">
            <div className="p-5 text-center bg-white rounded-3 border shadow-lg">
                <h1 className="display-4 fw-bold lh-1">Contact us for a free quote</h1>
                <p className="lead">New customers always receive a 10% discount!</p>
                <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
                    <Button
                        href={gmbLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="primary"
                        size="lg"
                        className="px-4 fw-bold"
                    >
                        Contact Us on Google
                    </Button>
                </div>
            </div>
            <Nav className="justify-content-center border-bottom pb-3 mb-3">
                <Nav.Item>
                    <a href="/terms-of-service" className="nav-link">Terms of Service</a>
                </Nav.Item>
                <Nav.Item>
                    <a href="/privacy-policy" className="nav-link">Privacy Policy</a>
                </Nav.Item>
                <Nav.Item>
                    <a href="/disclaimer" className="nav-link">Disclaimer</a>
                </Nav.Item>
            </Nav>
            <p className="text-center text-muted">© {currentYear} Dans Painting and General Contracting LLC</p>
        </Container>
    );
};

export default Footer;

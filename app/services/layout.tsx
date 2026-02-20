import React from 'react';
import Breadcrumb from '../components/Breadcrumb';
import Container from 'react-bootstrap/Container';

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
    return (
        <Container className="py-4">
            <Breadcrumb />
            {children}
        </Container>
    );
}

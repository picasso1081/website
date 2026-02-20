import React from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

const About = () => {
    return (
        <Container as="section" id="about" className="px-4 py-5">
            <Row>
                <Col lg={12} className="text-center">
                    <h2 className="pb-2 border-bottom">About Us</h2>
                </Col>
            </Row>
            <Row className="justify-content-center py-5">
                <Col lg={8}>
                    <p className="lead">
                        At Dan&apos;s Paint and General Contracting, we have been proudly serving the Middlesex area and beyond for over eight years, delivering exceptional quality workmanship and unparalleled customer service. Our team is dedicated to transforming your vision into reality, whether its a fresh paint job or a comprehensive renovation. We prioritize your satisfaction above all, ensuring a seamless experience from start to finish. With a commitment to excellence and attention to detail, we strive to exceed your expectations on every project. Your home deserves the best and thats exactly what we deliver.
                    </p>
                    <p className="lead">
                        Our wide range of services includes interior and exterior painting, bathroom and kitchen remodeling, deck building, basement finishing, flooring installation, siding, custom staircases and railings, and beautiful sunrooms and additions. No matter the project, we have the expertise to get the job done right.
                    </p>
                </Col>
            </Row>
        </Container>
    );
};

export default About;

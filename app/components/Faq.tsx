'use client';
import { FC } from "react";
import { Container, Row, Col, Accordion } from 'react-bootstrap';

const faqData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "When is the best time for exterior painting in Boston?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The ideal time for exterior painting in the Boston area is during the late spring, summer, and early fall (typically May through October). We need consistent temperatures above 50°F and low humidity for the paint to cure properly. We avoid painting during the winter months due to cold, wet weather.",
      },
    },
    {
      "@type": "Question",
      name: "Is it possible to do interior remodeling during the winter?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Absolutely! Winter is a great time for interior projects like kitchen and bathroom remodeling or interior painting. Since all the work is done indoors, we are not affected by the weather. It can also be a slower season for contractors, which can sometimes mean more scheduling flexibility.",
      },
    },
    {
        "@type": "Question",
        name: "What materials do you use for staircases and railings?",
        acceptedAnswer: {
            "@type": "Answer",
            text: "We work with a variety of materials to suit your style and budget, including wood, metal, and glass. We can help you choose the best option for your home and create a custom design that is both beautiful and functional."
        }
    },
    {
        "@type": "Question",
        name: "How long does it take to build a sunroom or addition?",
        acceptedAnswer: {
            "@type": "Answer",
            text: "The timeline for a sunroom or addition can vary depending on the size and complexity of the project. We will provide you with a detailed timeline before we begin construction, but a typical project can take anywhere from 4 to 12 weeks from start to finish."
        }
    },
    {
        "@type": "Question",
        name: "What are the benefits of new siding?",
        acceptedAnswer: {
            "@type": "Answer",
            text: "New siding can dramatically improve the curb appeal and value of your home. It can also improve energy efficiency and protect your home from the elements. We offer a variety of siding options to choose from, including vinyl, wood, and fiber cement."
        }
    },
    {
      "@type": "Question",
      name: "How can I prepare my home for a Boston winter?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We can help with a variety of winterization services, including ensuring proper insulation, checking for and sealing air leaks around windows and doors, and inspecting your roof and gutters to help prevent ice dams, which are a common issue in New England.",
      },
    },
    {
      "@type": "Question",
      name: "Do you handle all permits required for a remodeling project?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, we handle all necessary permits for the projects we manage. We are familiar with the permitting process in Boston and surrounding municipalities, ensuring your project is fully compliant with local building codes.",
      },
    },
    {
      "@type": "Question",
      name: "How long does a typical kitchen or bathroom remodel take?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The timeline can vary significantly based on the scope of the project. A simple bathroom update might take 1-2 weeks, while a full kitchen gut renovation could take 6-8 weeks or more. We provide a detailed project timeline with our quote so you know exactly what to expect.",
      },
    },
  ],
};

const Faq: FC = () => {
  return (
    <Container as="section" id="faq" className="px-4 py-5">
      <Row className="justify-content-center">
        <Col lg={10}>
          <h2 className="pb-2 border-bottom text-center">Frequently Asked Questions</h2>
          <Accordion defaultActiveKey="0" flush>
            {faqData.mainEntity.map((item, index) => (
              <Accordion.Item eventKey={index.toString()} key={index}>
                <Accordion.Header>{item.name}</Accordion.Header>
                <Accordion.Body>
                  {item.acceptedAnswer.text}
                </Accordion.Body>
              </Accordion.Item>
            ))}
          </Accordion>
          <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }}
          />
        </Col>
      </Row>
    </Container>
  );
};

export default Faq;

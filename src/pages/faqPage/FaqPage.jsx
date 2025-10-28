import React, { useState } from "react";
import { Container, Row, Col, Accordion, Form } from "react-bootstrap";
import "./FaqPage.scss";

const FaqPage = () => {
  const [search, setSearch] = useState("");

  const faqs = [
    {
      id: 1,
      question: "What is an FAQ section?",
      answer:
        'An FAQ section can be used to quickly answer common questions about your business like "Where do you ship to?", "What are your opening hours?", or "How can I book a service?".',
    },
    {
      id: 2,
      question: "Why do FAQs matter?",
      answer:
        "FAQs save time for customers and businesses by providing quick access to important information without needing direct support.",
    },
    {
      id: 3,
      question: "Where can I add my FAQs?",
      answer:
        "You can add FAQs on your website’s support or about page. Keep them updated regularly for clarity and transparency.",
    },
    {
      id: 4,
      question: "Do you offer international shipping?",
      answer:
        "Yes, we ship worldwide. Shipping times and costs vary depending on location.",
    },
  ];

  const filteredFaqs = faqs.filter((faq) =>
    faq.question.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="faq-page">
      <Container>
        <Row className="align-items-center mb-5">
          <Col md={8}>
            <h1 className="faq-title">FAQ</h1>
            <p className="faq-subtitle">Frequently asked questions</p>
          </Col>
          <Col md={4} className="search-bar">
            <Form.Control
              type="text"
              placeholder="Looking for something?"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </Col>
        </Row>

        <Row>
          <Col md={12}>
            <div className="faq-tabs">
              <button className="active">General</button>
              <button>Setting up FAQs</button>
            </div>

            <Accordion defaultActiveKey="0" flush className="faq-accordion">
              {filteredFaqs.map((faq, index) => (
                <Accordion.Item eventKey={index.toString()} key={faq.id}>
                  <Accordion.Header>{faq.question}</Accordion.Header>
                  <Accordion.Body>{faq.answer}</Accordion.Body>
                </Accordion.Item>
              ))}
            </Accordion>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default FaqPage;

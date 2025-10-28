import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import "./ContactPage.scss";

const ContactPage = () => {
  return (
    <section className="contact-section">
      <Container>
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <h1 className="page-title">Contact Us</h1>
            <p className="subtitle">
              We'd love to hear from you! Please fill out the form below or reach us at{" "}
              <a href="mailto:info@tote.com">info@tote.com</a>.
            </p>

            <Form className="contact-form">
              <Form.Group className="mb-3" controlId="name">
                <Form.Label>Full Name</Form.Label>
                <Form.Control type="text" placeholder="Enter your name" required />
              </Form.Group>

              <Form.Group className="mb-3" controlId="email">
                <Form.Label>Email address</Form.Label>
                <Form.Control type="email" placeholder="Enter your email" required />
              </Form.Group>

              <Form.Group className="mb-3" controlId="subject">
                <Form.Label>Subject</Form.Label>
                <Form.Control type="text" placeholder="Subject" />
              </Form.Group>

              <Form.Group className="mb-3" controlId="message">
                <Form.Label>Message</Form.Label>
                <Form.Control as="textarea" rows={4} placeholder="Write your message..." />
              </Form.Group>

              <div className="button-wrap">
                <Button type="submit" className="submit-btn">
                  Send Message
                </Button>
              </div>
            </Form>

            <div className="contact-details mt-5">
              <h5>Our Store</h5>
              <p>123 Main Street, Chennai, India</p>
              <p>📞 +91 98765 43210</p>
              <p>✉️ info@tote.com</p>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default ContactPage;

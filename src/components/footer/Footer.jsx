import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import "./Footer.scss";

const Footer = () => {
  return (
    <footer className="footer mt-5">
      <Container className="py-5 text-white">
        <Row className="gy-4">
          {/* Left Column */}
          <Col md={3}>
            <h6 className="fw-bold mb-3">Shipping & Returns</h6>
            <ul className="list-unstyled">
              <li>Store Policy</li>
              <li>Payment Methods</li>
            </ul>
          </Col>

          {/* Middle Column */}
          <Col md={3}>
            <h6 className="fw-bold mb-3">Contact</h6>
            <p className="mb-1">Tel: 123-456-7890</p>
            <p>
              <a href="mailto:info@mysite.com" className="email-link">
                info@mysite.com
              </a>
            </p>
          </Col>

          {/* Right Column */}
          <Col md={3}>
            <h6 className="fw-bold mb-3">Follow Us</h6>
            <ul className="list-unstyled">
              <li>Facebook</li>
              <li>Instagram</li>
              <li>Pinterest</li>
            </ul>
          </Col>

          {/* Newsletter Section */}
          <Col md={3}>
            <h6 className="fw-normal mb-3">
              Join our mailing list and never miss an update
            </h6>
            <Form className="newsletter-form">
              <Form.Group controlId="formEmail">
                <Form.Label>Email *</Form.Label>
                <Form.Control
                  type="email"
                  placeholder=""
                  className="email-input"
                />
              </Form.Group>
              <Button variant="light" type="submit" className="subscribe-btn">
                Subscribe Now
              </Button>
              <Form.Check
                type="checkbox"
                label="Yes, subscribe me to your newsletter. *"
                className="mt-3"
              />
            </Form>
          </Col>
        </Row>
      </Container>

      {/* Bottom bar */}
      <div className="footer-bottom text-center py-3">
        © 2025 by Supereme. Powered and secured by{" "}
        <a href="#" className="footer-link">
          Wix
        </a>
      </div>
    </footer>
  );
};

export default Footer;

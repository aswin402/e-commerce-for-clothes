import React, { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import "./GiftCardPage.scss";

const GiftCardPage = () => {
  const [recipientType, setRecipientType] = useState("someone");
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    date: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section className="giftcard-section">
      <Container>
        <Row className="justify-content-center">
          <Col md={6}>
            <h1 className="page-title">E-Gift Card</h1>
            <p className="subtitle">Send a digital gift instantly — simple and elegant.</p>

            <Form>
              {/* Gift For Toggle */}
              <Form.Group className="mb-4">
                <Form.Label>Who is the gift card for?</Form.Label>
                <div className="toggle-group">
                  <Button
                    type="button"
                    className={recipientType === "someone" ? "active" : ""}
                    onClick={() => setRecipientType("someone")}
                  >
                    For someone else
                  </Button>
                  <Button
                    type="button"
                    className={recipientType === "myself" ? "active" : ""}
                    onClick={() => setRecipientType("myself")}
                  >
                    For myself
                  </Button>
                </div>
              </Form.Group>

              {/* Recipient Email */}
              {recipientType === "someone" && (
                <>
                  <Form.Group className="mb-3">
                    <Form.Label>Recipient email *</Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="Enter recipient email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Recipient name</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Enter recipient name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </Form.Group>
                </>
              )}

              {/* Delivery Date */}
              <Form.Group className="mb-3">
                <Form.Label>Delivery date</Form.Label>
                <Form.Control
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                />
              </Form.Group>

              {/* Message */}
              <Form.Group className="mb-4">
                <Form.Label>Message</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  placeholder="Add a personal message (optional)"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                />
              </Form.Group>

              {/* Buttons */}
              <div className="button-group">
                <Button className="add-to-cart">Add to Cart</Button>
                <Button variant="outline-dark" className="buy-now">
                  Buy Now
                </Button>
              </div>
            </Form>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default GiftCardPage;

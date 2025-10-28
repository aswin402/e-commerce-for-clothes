import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import "./AboutPage.scss";

const AboutPage = () => {
  return (
    <div className="about-page">
      {/* ================= HERO SECTION ================= */}
      <section className="about-hero">
        <Container>
          <h1>About Us</h1>
          <p>
            We believe in quality, sustainability, and timeless design.
          </p>
        </Container>
      </section>

      {/* ================= BRAND STORY ================= */}
      <section className="brand-story">
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <img
                src="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
                alt="Our Story"
                className="img-fluid story-img"
              />
            </Col>
            <Col md={6}>
              <div className="story-text">
                <h2>Our Story</h2>
                <p>
                  Founded in 2020, we started with a mission to bring
                  eco-friendly and stylish products to modern consumers. Every
                  item we create reflects our passion for craftsmanship and
                  sustainability.
                </p>
                <p>
                  From humble beginnings to a growing community of happy
                  customers, our journey is powered by love for design and
                  respect for our planet.
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ================= OUR VALUES ================= */}
      <section className="our-values">
        <Container>
          <h2>Our Values</h2>
          <Row>
            <Col md={4}>
              <Card className="value-card">
                <Card.Body>
                  <h5>🌱 Sustainability</h5>
                  <p>
                    We care deeply about the environment and use eco-friendly
                    materials in our production process.
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="value-card">
                <Card.Body>
                  <h5>✨ Quality</h5>
                  <p>
                    Each product is designed and crafted with precision and
                    detail to ensure long-lasting value.
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="value-card">
                <Card.Body>
                  <h5>🤝 Integrity</h5>
                  <p>
                    We believe in transparent processes and ethical sourcing
                    that customers can trust.
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ================= CTA SECTION ================= */}
      <section className="about-cta">
        <Container>
          <h3>Join Our Journey</h3>
          <p>
            Be part of our story. Discover more sustainable choices with us.
          </p>
          <button className="cta-btn">Shop Now</button>
        </Container>
      </section>
    </div>
  );
};

export default AboutPage;

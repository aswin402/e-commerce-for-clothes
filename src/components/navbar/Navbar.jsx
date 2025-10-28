import React from "react";
import { Container, Nav, Navbar, Form, FormControl } from "react-bootstrap";
import { FaSearch, FaUser, FaShoppingBag } from "react-icons/fa";
import { Link } from "react-router-dom";
import "./Navbar.scss";

const Header = () => {
  return (
    <Navbar expand="lg" bg="white" className="shadow-sm py-3">
      <Container
        fluid
        className="px-5 d-flex justify-content-between align-items-center"
      >
        {/* Left - Logo */}
        <Link to="/" className="navbar-brand fw-bold fs-3 text-dark text-decoration-none">
          Supreme
          <div className="small text-muted fw-semibold">Fancy clothes collections</div>
        </Link>

        {/* Center - Nav Links */}
        <Nav className="mx-auto d-none d-lg-flex">
          <Nav.Link as={Link} to="/" className="text-muted me-3 fw-semibold">
            Home
          </Nav.Link>
          <Nav.Link as={Link} to="/about" className="fw-bold me-3">
            About
          </Nav.Link>
          <Nav.Link as={Link} to="/faq" className="fw-bold me-3">
            FAQ
          </Nav.Link>
          <Nav.Link as={Link} to="/gift-card" className="fw-bold me-3">
            Gift Card
          </Nav.Link>
          <Nav.Link as={Link} to="/contact" className="fw-bold">
            Contact
          </Nav.Link>
        </Nav>

        {/* Right - Search, Login, Cart */}
        <div className="d-flex align-items-center gap-4">
          <div className="search-box d-flex align-items-center">
            <FaSearch className="me-2 text-muted" />
            <Form className="d-flex align-items-center">
              <FormControl
                type="search"
                placeholder="Search"
                className="border-0 border-bottom"
                style={{
                  width: "100px",
                  borderRadius: 0,
                  boxShadow: "none",
                }}
              />
            </Form>
          </div>

          <Link
            to="/login"
            className="d-flex align-items-center gap-1 fw-semibold text-dark text-decoration-none"
          >
            <FaUser /> <span>Log In</span>
          </Link>

          <Link to="/cart" className="text-dark">
            <FaShoppingBag size={18} />
          </Link>
        </div>
      </Container>
    </Navbar>
  );
};

export default Header;

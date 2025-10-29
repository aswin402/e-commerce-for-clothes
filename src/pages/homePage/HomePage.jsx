// src/pages/HomePage.jsx
import React, { useEffect, useState } from "react";
import { getProducts } from "../../api/Api";
import ProductCard from "../../components/productCard/ProductCard";
import { Container, Row, Col, Spinner, Alert } from "react-bootstrap";
import AlertMessage from "../../components/alertMessage/AlertMessage";

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getProducts();

       //Filter the clothing products only=======================================
        const clothes = data.filter(
        (p) => p.category === "men's clothing" || p.category === "women's clothing"
      );


        setProducts(clothes);
      } catch (err) {
        console.error("❌ Fetch Error:", err);
        setError("Failed to load products. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);


// Render loading, error, or product list based on state==============================
  if (loading)
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" variant="dark" />
        <p>Loading products...</p>
      </div>
    );


// Render error message if any=======================================================
  if (error)
    return (
     <AlertMessage />
    );



  return (
    <Container className="my-5">
      <Row>
        {products.length > 0 ? (
          products.map((product) => (
            <Col key={product.id} xs={12} sm={6} md={4} lg={3}>
              <ProductCard product={product} />
            </Col>
          ))
        ) : (
          <p className="text-center">No clothing items found.</p>
        )}
      </Row>
    </Container>
  );
};

export default HomePage;

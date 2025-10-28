import React from "react";
import { Link } from "react-router-dom";
import "./ProductCard.scss";

const ProductCard = ({ product }) => (
  <div className="product-card card shadow-sm mb-4">
    <img
      src={product.images?.[0]}
      className="card-img-top"
      alt={product.title}
    />
    <div className="card-body text-center">
      <h5 className="card-title">{product.title}</h5>
      <div className="underline"></div>
       <div className="card-bottom">
        <p className="card-text">${product.price}</p>
        <button className="btn btn-dark btn-sm">Add to Cart</button>
      </div>
    </div>
  </div>
);

export default ProductCard;
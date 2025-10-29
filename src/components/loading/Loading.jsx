import React from "react";
import "./Loading.scss";

const ModernTextLoader = ({ text = "Loading..." }) => {
  return(
    <>
    <div className="loading-container">
        <div className="modern-text-loader">{text}</div>
    </div>
    </>
  );
};

export default ModernTextLoader;

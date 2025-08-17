import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Header({ onSearch }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
      <div className="container">
        <a className="navbar-brand fw-bold" href="#">CHASING CHAPATERS</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><a className="nav-link active" href="#">Home</a></li>
            <li className="nav-item"><a className="nav-link" href="#">Featured</a></li>
            <li className="nav-item"><a className="nav-link" href="#">Popular</a></li>
            <li className="nav-item"><a className="nav-link" href="#">Offers</a></li>
          </ul>
          <input
            type="text"
            placeholder="Search..."
            className="form-control ms-3"
            onChange={(e) => onSearch(e.target.value)}
            style={{ width: "200px" }}
          />
        </div>
      </div>
    </nav>
  );
}

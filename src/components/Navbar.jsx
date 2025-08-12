// Navbar.jsx
import React from 'react';
// import css from './navbar.css'; // Assuming you have a CSS file for styling
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">
        <a className="navbar-brand" href="#"><img src="src\image\brand_04.png" alt=""  style={{width:"70px"}}/></a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarTogglerDemo02" aria-controls="navbarTogglerDemo02" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarTogglerDemo02">
         <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
            <li className="nav-item ms-lg-5">
              <a className="nav-link active" aria-current="page" href="#">Home</a>
            </li>
            <li className="nav-item ms-lg-5 ">
              <a className="nav-link" href="#">Collection!</a>
            </li>
            <li className="nav-item ms-lg-5 ">
              <a className="nav-link" aria-disabled="true">Review!</a>
            </li>
          </ul>
          <form className="d-flex" role="search">
            <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
            <button className="btn btn-outline-danger" type="submit">Search</button>
          </form>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
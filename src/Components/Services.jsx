import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';

function offer() {
  return (
    <>
      
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor: 'rgb(197, 101, 11)' }}
      
      >
        <div className="container-fluid">
          {/* Brand Logo + Text */}
          <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              loading="eager"
              style={{ width: "45px", height: "45px", borderRadius: "8px" }}
            />
       AGRO SEEDS
          </Link>
      
          {/* Toggler */}
          <button
            className="navbar-toggler bg-white mx-2"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
      
          {/* Menu Items */}
          <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
            <ul className="navbar-nav align-items-lg-center">
              <li className="nav-item mx-2">
                <Link to="/" className="nav-link text-black d-flex align-items-center">Home</Link>
              </li>
           <li className="nav-item mx-2">
                <Link to="/Products" className="nav-link text-black d-flex align-items-center">products</Link>
              </li>
              <li className="nav-item mx-2">
                <Link to="/About" className="nav-link text-black d-flex align-items-center">About</Link>
              </li>
              <li className="nav-item mx-2">
                                            <Link to="/Services" className="nav-link text-black d-flex align-items-center">Services</Link>
                                          </li>
              <li className="nav-item mx-2">
                <Link to="/Contact" className="nav-link text-black d-flex align-items-center">Contact</Link>
              </li>
               
      
              <li className="nav-item mx-2 px-2">
                <form className="d-flex" role="search">
                  <input
                    className="form-control"
                    type="search"
                    placeholder="Search..."
                    aria-label="Search"
                  />
                 
                </form>
              
      </li>
      <li className="nav-item mx-2 py-2">
           <a href="tel:+91 9953467892" className="btn btn-success">
            📞 Call Us: +91 9953467892
          </a>
        </li>
              
      
              {/* Login Button */}
              <li className="nav-item mx-2">
                <Link
                  to="/login"
                  className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
                >
                  Login
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

<section class="py-5">
<h2 class="text-center fw-bold mb-3">Our Irrigation Services</h2>
<div className=" mt-2 mb-2 ">
      <img src={image16} className="d-block w-100" alt="watch"/>
    </div>

<div class="container">
<div class="row g-4">

  <div class="col-md-4">
    <div class="card border-0 shadow-sm h-100 p-4 text-center">
      <i class="bi bi-diagram-3 fs-1 text-success"></i>
      <h5 class="mt-3 fw-bold">Irrigation Planning</h5>
      <p>We design irrigation layouts based on land size, soil type, and crop requirements to ensure maximum water efficiency.</p>
    </div>
  </div>

  
  <div class="col-md-4">
    <div class="card border-0 shadow-sm h-100 p-4 text-center">
      <i class="bi bi-tools fs-1 text-success"></i>
      <h5 class="mt-3 fw-bold">System Installation</h5>
      <p>Professional installation of drip and sprinkler systems with proper pressure setup and pipe alignment.</p>
    </div>
  </div>


  <div class="col-md-4">
    <div class="card border-0 shadow-sm h-100 p-4 text-center">
      <i class="bi bi-wrench fs-1 text-success"></i>
      <h5 class="mt-3 fw-bold">Maintenance & Repair</h5>
      <p>We repair leaks, replace damaged pipes, clean filters, and maintain pumps to keep systems running smoothly.</p>
    </div>
  </div>

  
  <div class="col-md-4">
    <div class="card border-0 shadow-sm h-100 p-4 text-center">
      <i class="bi bi-droplet-half fs-1 text-success"></i>
      <h5 class="mt-3 fw-bold">Water Saving Consultation</h5>
      <p>Expert guidance to reduce water wastage and improve irrigation efficiency for better crop yield.</p>
    </div>
  </div>

  
  <div class="col-md-4">
    <div class="card border-0 shadow-sm h-100 p-4 text-center">
      <i class="bi bi-sun fs-1 text-success"></i>
      <h5 class="mt-3 fw-bold">Solar Pump Setup</h5>
      <p>Installation of solar powered water pumps to reduce electricity costs and support sustainable farming.</p>
    </div>
  </div>

  
  <div class="col-md-4">
    <div class="card border-0 shadow-sm h-100 p-4 text-center">
      <i class="bi bi-moisture fs-1 text-success"></i>
      <h5 class="mt-3 fw-bold">Soil Moisture Monitoring</h5>
      <p>Smart sensors help farmers irrigate only when needed, preventing overwatering and saving water.</p>
    </div>
  </div>

</div>
</div>
</section>
<section class="py-5 bg-light">
<div class="container">

<h2 class="text-center fw-bold mb-5">Latest Irrigation Tips & Guides</h2>

<div class="row g-4">

  
  <div class="col-md-4">
    <div class="card h-100 shadow-sm border-0">
      <img src={image13} class="card-img-top"/>
      <div class="card-body">
        <h5 class="fw-bold">Drip vs Sprinkler Irrigation</h5>
        <p>Learn which irrigation system is best for your crops and how to save up to 60% water usage.</p>
        <a href="#" class="text-success fw-semibold">Read More →</a>
      </div>
    </div>
  </div>


  <div class="col-md-4">
    <div class="card h-100 shadow-sm border-0">
      <img src={image14} class="card-img-top"/>
      <div class="card-body">
        <h5 class="fw-bold">Rainwater Harvesting Guide</h5>
        <p>Simple methods farmers can use to store rainwater and overcome water shortages during summer.</p>
        <a href="#" class="text-success fw-semibold">Read More →</a>
      </div>
    </div>
  </div>

  
  <div class="col-md-4">
    <div class="card h-100 shadow-sm border-0">
      <img src={image15} class="card-img-top"/>
      <div class="card-body">
        <h5 class="fw-bold">How to Improve Crop Yield</h5>
        <p>Smart irrigation scheduling techniques to increase crop production and reduce electricity cost.</p>
        <a href="#" class="text-success fw-semibold">Read More →</a>
      </div>
    </div>
  </div>

</div>
</div>
</section>



<footer class="bg-dark text-light pt-5">
  <div class="container">
    <div class="row">

     
      <div class="col-md-3 mb-4">
        <h5 class="fw-bold">About Us</h5>
        <ul class="list-unstyled">
          <li><a href="#" class="text-light text-decoration-none">Our Products</a></li>
          <li><a href="#" class="text-light text-decoration-none">Quality Assurance</a></li>
          <li><a href="#" class="text-light text-decoration-none">Farming Solutions</a></li>
          <li><a href="#" class="text-light text-decoration-none">Customers</a></li>
          <li><a href="#" class="text-light text-decoration-none">Careers</a></li>
        </ul>
      </div>

      
      <div class="col-md-3 mb-4">
        <h5 class="fw-bold">Resources</h5>
        <ul class="list-unstyled">
          <li><a href="#" class="text-light text-decoration-none">Crop Guide</a></li>
          <li><a href="#" class="text-light text-decoration-none">Fertilizer Tips</a></li>
          <li><a href="#" class="text-light text-decoration-none">Organic Farming</a></li>
          <li><a href="#" class="text-light text-decoration-none">Agri Blog</a></li>
        </ul>
      </div>

  
      <div class="col-md-3 mb-4">
        <h5 class="fw-bold">Contact</h5>
        <ul class="list-unstyled">
          <li><i class="bi bi-geo-alt"></i> 123 Green Farm Road</li>
          <li><i class="bi bi-telephone"></i> +91 98765 43210</li>
          <li><i class="bi bi-envelope"></i> info@greenagro.com</li>
          <li><a href="#" class="text-light text-decoration-none">Support</a></li>
        </ul>
      </div>


      <div class="col-md-3 mb-4">
        <h5 class="fw-bold">Stay Updated</h5>
        <p class="small">Subscribe for latest farming tips and product updates.</p>
        <div class="input-group">
          <input type="email" class="form-control" placeholder="Enter email"/>
          <button class="btn btn-success">Subscribe</button>
        </div>
      </div>

    </div>

    <div class="text-center border-top pt-4 mt-3">
      <a href="#" class="text-light me-3"><i class="bi bi-facebook"></i></a>
      <a href="#" class="text-light me-3"><i class="bi bi-twitter"></i></a>
      <a href="#" class="text-light me-3"><i class="bi bi-instagram"></i></a>
      <a href="#" class="text-light me-3"><i class="bi bi-linkedin"></i></a>
      <a href="#" class="text-light"><i class="bi bi-youtube"></i></a>
    </div>
  </div>

 
  <div class="bg-secondary text-center py-3 mt-4">
    <small>
      <a href="#" class="text-light text-decoration-none me-3">Terms & Conditions</a>
      <a href="#" class="text-light text-decoration-none">Privacy Policy</a>
    </small>
    <p class="mb-0 small text-light mt-2">
      © 2026 Green Agro Seeds & Fertilizers. All Rights Reserved.
    </p>
  </div>

</footer>


       </>
  );
}

export default offer;
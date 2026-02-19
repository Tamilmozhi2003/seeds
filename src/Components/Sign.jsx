import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';

function Contact() {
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
      <div class="container mt-3 mb-3">
  <div class="row justify-content-center">
    <div class="col-md-6 col-lg-5">

      <div class="card shadow-lg p-4 signin-card">

        <div class="text-center mb-4">
          <h3 class="fw-bold"> AgroSeeds </h3>
          <p class="text-muted small">Enter your details to continue</p>
        </div>

        <form>

        
          <div class="row">
            <div class="col-md-6 mb-3">
              <label class="form-label">First Name</label>
              <input type="text" class="form-control" placeholder="First name" required/>
            </div>

            <div class="col-md-6 mb-3">
              <label class="form-label">Last Name</label>
              <input type="text" class="form-control" placeholder="Last name" required/>
            </div>
          </div>

       
          <div class="mb-3">
            <label class="form-label">Email Address</label>
            <input type="email" class="form-control" placeholder="Enter your email" required/>
          </div>

          
          <div class="mb-3">
            <label class="form-label">Password</label>
            <input type="password" class="form-control" placeholder="Enter your password" required/>
          </div>

          <div class="d-flex justify-content-between mb-3">
            <div class="form-check">
              <input class="form-check-input" type="checkbox" id="remember"/>
              <label class="form-check-label small" for="remember">
                Remember Me
              </label>
            </div>
            <a href="#" class="small text-decoration-none">Forgot Password?</a>
          </div>

          <button type="submit" class="btn btn-primary w-100 rounded-pill">
            Sign In
          </button>

        </form>

        <div class="text-center mt-3">
          <small>
            Don’t have an account? 
            <a href="#" class="fw-bold text-decoration-none">Register</a>
          </small>
        </div>

      </div>

    </div>
  </div>
</div>
    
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

export default Contact;
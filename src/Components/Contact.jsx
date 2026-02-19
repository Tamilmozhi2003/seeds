import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import image18 from "../assets/images/cont.jpg";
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
    
<h2 className="mt-2">Contact</h2>
<p className="fw-bold">
  Have questions about seeds, fertilizers, or crop nutrition?  
  Our agricultural experts are ready to help you choose the right products for better yield.
</p>

<div className="mt-3 mb-3">
  <img src={image18} className="d-block w-100" alt="Seeds and Fertilizer Shop" />
</div>


<div className="container py-5">
  <div className="row g-4 align-items-stretch">

 
    <div className="col-12 col-md-6">
      <div className="card border-0 shadow-sm p-4 h-100">

        <h4 className="fw-bold mb-3 text-success">Contact GreenGrow Seeds & Fertilizers</h4>
        <p className="text-muted small">
          Need guidance on crop selection, soil nutrition, or fertilizer usage?  
          Our farming specialists will assist you with the best solutions.
        </p>

        <form>

          <div className="mb-3">
            <label className="form-label">Farmer Name</label>
            <input type="text" className="form-control" placeholder="Enter your name" required />
          </div>

          <div className="mb-3">
            <label className="form-label">Phone Number</label>
            <input type="tel" className="form-control" placeholder="Enter mobile number" required />
          </div>

          <div className="mb-3">
            <label className="form-label">Crop Type</label>
            <input type="text" className="form-control" placeholder="Example: Paddy / Wheat / Cotton / Vegetables" />
          </div>

          <div className="mb-3">
            <label className="form-label">Land Size (Acres)</label>
            <input type="text" className="form-control" placeholder="Enter land size" />
          </div>

          <div className="mb-3">
            <label className="form-label">Message</label>
            <textarea className="form-control" rows="4" placeholder="Ask about seeds, fertilizers, or crop care..." required></textarea>
          </div>

          <button type="submit" className="btn btn-success w-100 rounded-pill">
            Request Agricultural Support
          </button>

        </form>

        {/* WhatsApp */}
        <a
          href="https://wa.me/9952646012"
          target="_blank"
          rel="noreferrer"
          className="btn btn-primary w-100 mt-3 rounded-pill"
        >
          Chat on WhatsApp
        </a>

      </div>
    </div>


    {/* RIGHT : GOOGLE MAP */}
    <div className="col-12 col-md-6">
      <div className="card border-0 shadow-sm h-100">

        <div className="ratio ratio-4x3 rounded">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.020567392582!2d-122.41941538468158!3d37.77492967975945!2m3!1f0!3f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085808c2c99e1ff%3A0x9c47f5f59c3b3e36!2sAgriculture%20Supply%20Store!5e0!3m2!1sen!2sus!4v1700000000000"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            title="Shop Location"
          ></iframe>
        </div>

        <div className="p-3 text-center">
          <h6 className="fw-bold mb-1 text-success">Visit Our Agricultural Store</h6>
          <small className="text-muted">
            Seeds, fertilizers & farming tools available at our retail outlet
          </small>
        </div>

      </div>
    </div>

  </div>
</div>
<section class="py-5 bg-light">
  <div class="container">


    <div class="text-center mb-5">
      <h2 class="fw-bold text-success">Why Choose GreenGrow Seeds & Fertilizers?</h2>
      <p class="text-muted">
        Trusted by farmers for quality seeds, effective fertilizers, and reliable agricultural support.
      </p>
    </div>

    <div class="row g-4">

      
      <div class="col-md-6 col-lg-4">
        <div class="card border-0 shadow-sm h-100 text-center p-4">
          <div class="mb-3 fs-1 text-success">🌱</div>
          <h5 class="fw-bold">Premium Quality Seeds</h5>
          <p class="text-muted small">
            We supply certified, high-germination seeds suitable for all major crops 
            ensuring healthy growth and better yield.
          </p>
        </div>
      </div>

    
      <div class="col-md-6 col-lg-4">
        <div class="card border-0 shadow-sm h-100 text-center p-4">
          <div class="mb-3 fs-1 text-success">🧪</div>
          <h5 class="fw-bold">Advanced Fertilizer Solutions</h5>
          <p class="text-muted small">
            Organic and chemical fertilizers formulated to improve soil fertility, 
            plant nutrition, and crop productivity.
          </p>
        </div>
      </div>

      
      <div class="col-md-6 col-lg-4">
        <div class="card border-0 shadow-sm h-100 text-center p-4">
          <div class="mb-3 fs-1 text-success">👨‍🌾</div>
          <h5 class="fw-bold">Expert Farming Guidance</h5>
          <p class="text-muted small">
            Our agricultural experts provide advice on crop planning, soil testing, 
            pest control, and nutrient management.
          </p>
        </div>
      </div>

   
      <div class="col-md-6 col-lg-4">
        <div class="card border-0 shadow-sm h-100 text-center p-4">
          <div class="mb-3 fs-1 text-success">🚚</div>
          <h5 class="fw-bold">Fast & Reliable Supply</h5>
          <p class="text-muted small">
            Timely product availability with bulk supply options for farmers, 
            dealers, and agricultural institutions.
          </p>
        </div>
      </div>

  
      <div class="col-md-6 col-lg-4">
        <div class="card border-0 shadow-sm h-100 text-center p-4">
          <div class="mb-3 fs-1 text-success">🌍</div>
          <h5 class="fw-bold">Eco-Friendly Products</h5>
          <p class="text-muted small">
            Promoting sustainable farming with bio-fertilizers, organic compost, 
            and environmentally safe crop solutions.
          </p>
        </div>
      </div>

    
      <div class="col-md-6 col-lg-4">
        <div class="card border-0 shadow-sm h-100 text-center p-4">
          <div class="mb-3 fs-1 text-success">⭐</div>
          <h5 class="fw-bold">Trusted by Farmers</h5>
          <p class="text-muted small">
            Hundreds of satisfied farmers rely on our products for consistent 
            performance and improved harvest quality.
          </p>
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

export default Contact;
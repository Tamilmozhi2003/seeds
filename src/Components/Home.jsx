import React from "react";
import { Link } from "react-router-dom";
import "../assets/style/style.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import icon from "../assets/images/icon.jpg";
import image1 from "../assets/images/img1.jpg";
import image2 from "../assets/images/img2.jpg";

function Home() {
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

<div className="text-dark">
        <section
          className="text-center  d-flex align-items-center justify-content-center"
          style={{
            backgroundImage: `url(${image2})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            height: '90vh',
          }}
        >
          <div className="p-5 rounded bg-light">
  <h1 className="display-4 fw-bold mb-3 text-success">
    🌱 GreenGrow Agro & Better Harvest
  </h1>

  <p className="lead mb-4 text-dark">
    High-germination seeds and balanced fertilization solutions
    to improve soil health and increase crop productivity.
  </p>

  <Link to="/products" className="btn btn-success btn-lg rounded-pill px-4">
    Explore Seeds
  </Link>
</div>
</section>

</div>



<section className="py-5">
  <div className="container">
    <div className="row align-items-center">

      
      <div className="col-md-6">
        <h2 className="fw-bold text-success mb-3">
          🌾 Quality Seeds & Smart Fertilization
        </h2>

        <p className="text-muted">
          High-quality seeds combined with proper fertilization techniques
          ensure better germination, strong root development, and higher crop yield.
          We provide certified seeds and balanced fertilizers for sustainable farming.
        </p>

        <div className="mt-4">
          <div className="d-flex mb-3">
            <div className="me-3 text-success fs-4">✔</div>
            <div>
              <h6 className="fw-bold mb-1">Certified Hybrid & Organic Seeds</h6>
              <small className="text-muted">High germination rate and disease resistance.</small>
            </div>
          </div>

          <div className="d-flex mb-3">
            <div className="me-3 text-success fs-4">✔</div>
            <div>
              <h6 className="fw-bold mb-1">Balanced Fertilizer Solutions</h6>
              <small className="text-muted">NPK, organic compost, and bio-fertilizers.</small>
            </div>
          </div>

          <div className="d-flex mb-3">
            <div className="me-3 text-success fs-4">✔</div>
            <div>
              <h6 className="fw-bold mb-1">Improved Soil Health</h6>
              <small className="text-muted">Enhances nutrient absorption and productivity.</small>
            </div>
          </div>
        </div>

         <Link to="/About" className="btn btn-success btn-lg rounded-pill px-4">
    Explore products
  </Link>
      </div>

      
      <div className="col-md-6 text-center mt-3">
        <img src={image1}
             className="img-fluid rounded shadow-lg"
             alt="Seeds and Fertilization"/>
      </div>

    </div>
  </div>
</section>
<section class="py-5 bg-light">
  <div class="container">
    <h2 class="text-center fw-bold text-success mb-3">Our Services</h2>
    <p class="text-center text-muted mb-5">
      We provide complete agricultural solutions to improve crop yield,
      soil fertility, and sustainable farming practices.
    </p>

    <div class="row g-4">

      
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card border-0 shadow-sm p-4 text-center h-100">
          <h5 class="fw-bold">🌾 Seed Supply</h5>
          <p class="text-muted">
            Certified hybrid, vegetable, and crop seeds with high germination rate.
          </p>
        </div>
      </div>

      
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card border-0 shadow-sm p-4 text-center h-100">
          <h5 class="fw-bold">🧪 Soil Testing</h5>
          <p class="text-muted">
            Professional soil nutrient analysis for balanced fertilization.
          </p>
        </div>
      </div>

     
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card border-0 shadow-sm p-4 text-center h-100">
          <h5 class="fw-bold">🌿 Organic Fertilizers</h5>
          <p class="text-muted">
            Eco-friendly fertilizers that enhance soil structure and fertility.
          </p>
        </div>
      </div>

      
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card border-0 shadow-sm p-4 text-center h-100">
          <h5 class="fw-bold">💧 Irrigation Support</h5>
          <p class="text-muted">
            Guidance for drip irrigation and water management systems.
          </p>
        </div>
      </div>

    
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card border-0 shadow-sm p-4 text-center h-100">
          <h5 class="fw-bold">🛡 Pest Control Solutions</h5>
          <p class="text-muted">
            Safe pesticides and crop protection products.
          </p>
        </div>
      </div>

      
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card border-0 shadow-sm p-4 text-center h-100">
          <h5 class="fw-bold">📚 Farmer Training</h5>
          <p class="text-muted">
            Workshops and modern farming technique guidance.
          </p>
        </div>
      </div>

    </div>
  </div>
</section>
<section class="py-5 text-center bg-success text-white">
  <div class="container">

    <h2 class="fw-bold mb-3">Our Mission</h2>
    <p class="lead">
      To provide farmers with high-quality certified seeds, advanced fertilizers,
      and modern agricultural solutions that increase crop productivity
      and improve soil health.
    </p>

    <p class="mb-4">
      We are committed to supporting sustainable farming practices,
      promoting balanced nutrient management, and guiding farmers
      with expert advice to achieve better harvests every season.
      Our mission is to empower farming communities through innovation,
      education, and reliable agricultural products.
    </p>

    <div class="row mt-4">
      <div class="col-md-4">
        <h5 class="fw-bold">🌱 Quality Products</h5>
        <p class="small">
          Supplying certified seeds and effective fertilizers
          that ensure strong crop growth.
        </p>
      </div>
      <div class="col-md-4">
        <h5 class="fw-bold">🌾 Farmer Support</h5>
        <p class="small">
          Providing expert guidance and training programs
          for modern farming techniques.
        </p>
      </div>
      <div class="col-md-4">
        <h5 class="fw-bold">🌿 Sustainability</h5>
        <p class="small">
          Promoting eco-friendly and soil-friendly
          agricultural practices.
        </p>
      </div>
    </div>

    <hr class="my-5 border-light"/>

    <h2 class="fw-bold mb-3">Our Vision</h2>
    <p class="lead">
      To become the most trusted agricultural partner by delivering
      innovative seed and fertilization solutions that ensure
      long-term soil fertility and food security.
    </p>

    <p>
      We envision a future where farmers have access to advanced
      agricultural technologies, improved crop varieties, and
      sustainable farming systems that protect the environment
      while maximizing productivity.
    </p>

  </div>
</section>

<br></br>
<section class="py-5">
  <div class="container">
    <h2 class="text-center fw-bold text-success mb-5">Our Farmers Network</h2>

    <div class="row g-4 text-center">

      <div class="col-md-4">
        <div class="card p-4 shadow-sm">
          <h5>500+ Farmers</h5>
          <p>Trusted by farmers across the region.</p>
        </div>
      </div>

      <div class="col-md-4">
        <div class="card p-4 shadow-sm">
          <h5>Training Programs</h5>
          <p>Workshops on soil & crop management.</p>
        </div>
      </div>

      <div class="col-md-4">
        <div class="card p-4 shadow-sm">
          <h5>Modern Farming</h5>
          <p>Promoting smart irrigation & sustainable agriculture.</p>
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

export default Home;
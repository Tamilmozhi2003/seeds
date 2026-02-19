import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import image11 from "../assets/images/about.jpg";
import image12 from "../assets/images/c1.jpg";
import image13 from "../assets/images/c2.jpg";
import image14 from "../assets/images/c3.jpg";
import image15 from "../assets/images/c4.jpg";
import image16 from "../assets/images/c5.jpg";
import image17 from "../assets/images/c6.jpg";
function About() {
  return (
    <>
      
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor: 'rgb(197, 101, 11) ' }}
      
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

    

   <section class="py-5">
  <div class="container">
    <div class="row align-items-center g-5">

      
      <div class="col-lg-6 text-center">
        <img src={image11}
             class="img-fluid rounded shadow"
             alt="Irrigation Service"/>
      </div>

  
      <div class="col-lg-6">

        <h2 class="fw-bold mb-3">
          ABOUT <span class="text-success">Our Seeds & Fertilizer Shop</span>
        </h2>
<p class="text-muted mb-4">
          Welcome to AgroSeed Fertilizers, your trusted partner in modern agriculture. 
          We specialize in providing high-quality certified seeds and advanced fertilization solutions 
          to help farmers achieve better productivity and sustainable growth.
        </p>

        <p class="text-muted mb-4">
          Our products include hybrid crop seeds, vegetable seeds, organic compost, 
          bio-fertilizers, and essential nutrients like NPK and micronutrients. 
          Each product is carefully selected to improve soil fertility, strengthen root systems, 
          and maximize crop yield.
        </p>

        <p class="text-muted mb-4">
          With years of agricultural expertise, we guide farmers in soil management, 
          balanced fertilization techniques, and eco-friendly farming practices. 
          Our mission is to support healthy soil, healthy crops, and a better harvest season.
        </p>
</div>
        </div>
        </div>
</section>
<section class="py-5 bg-light">
  <div class="container">

    <h2 class="text-center fw-bold text-success mb-3">
      Agriculture Blog
    </h2>
    <p class="text-center text-muted mb-5">
      Explore expert tips, modern farming techniques, soil management guides,
      and seed selection advice to improve your agricultural productivity.
    </p>

    <div class="row g-4">

      <div class="col-12 col-md-6 col-lg-4">
        <div class="card shadow-sm h-100 border-0">
          <img src={image12}
               class="card-img-top" alt="Soil Health"/>
          <div class="card-body">
            <h5 class="fw-bold">Importance of Soil Health</h5>
            <p class="text-muted">
              Healthy soil improves nutrient absorption, increases yield,
              and supports sustainable farming practices.
            </p>
            <button class="btn btn-outline-success btn-sm">Read More</button>
          </div>
        </div>
      </div>

    
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card shadow-sm h-100 border-0">
          <img src={image13}
               class="card-img-top" alt="Fertilizer"/>
          <div class="card-body">
            <h5 class="fw-bold">Choosing the Right Fertilizer</h5>
            <p class="text-muted">
              Understand NPK balance and micronutrients to ensure
              proper plant growth and higher productivity.
            </p>
            <button class="btn btn-outline-success btn-sm">Read More</button>
          </div>
        </div>
      </div>

     
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card shadow-sm h-100 border-0">
          <img src={image14}
               class="card-img-top" alt="Hybrid Seeds"/>
          <div class="card-body">
            <h5 class="fw-bold">Benefits of Hybrid Seeds</h5>
            <p class="text-muted">
              Hybrid seeds offer better disease resistance,
              faster growth, and improved crop yield.
            </p>
            <button class="btn btn-outline-success btn-sm">Read More</button>
          </div>
        </div>
      </div>

    
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card shadow-sm h-100 border-0">
          <img src={image15}
               class="card-img-top" alt="Organic Farming"/>
          <div class="card-body">
            <h5 class="fw-bold">Organic Farming Practices</h5>
            <p class="text-muted">
              Learn eco-friendly farming techniques to maintain
              soil fertility and protect the environment.
            </p>
            <button class="btn btn-outline-success btn-sm">Read More</button>
          </div>
        </div>
      </div>

      <div class="col-12 col-md-6 col-lg-4">
        <div class="card shadow-sm h-100 border-0">
          <img src={image16}
               class="card-img-top" alt="Water Management"/>
          <div class="card-body">
            <h5 class="fw-bold">Efficient Water Management</h5>
            <p class="text-muted">
              Discover drip irrigation and smart watering
              methods for maximum crop efficiency.
            </p>
            <button class="btn btn-outline-success btn-sm">Read More</button>
          </div>
        </div>
      </div>

    
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card shadow-sm h-100 border-0">
          <img src={image17}
               class="card-img-top" alt="Pest Control"/>
          <div class="card-body">
            <h5 class="fw-bold">Natural Pest Control Methods</h5>
            <p class="text-muted">
              Protect crops using safe and sustainable pest
              management techniques.
            </p>
            <button class="btn btn-outline-success btn-sm">Read More</button>
          </div>
        </div>
      </div>

    </div>

  </div>
</section>
<section class="py-5 bg-light">
  <div class="container">
    <h2 class="text-center fw-bold text-success mb-5">Farmer Reviews</h2>

    <div class="row g-4">

      <div class="col-md-6">
        <div class="card p-4 shadow-sm">
          <p>"Best quality seeds! My harvest increased by 25%."</p>
          <h6 class="text-success fw-bold">– Ramesh</h6>
        </div>
      </div>

      <div class="col-md-6">
        <div class="card p-4 shadow-sm">
          <p>"Excellent fertilizer quality and fast delivery."</p>
          <h6 class="text-success fw-bold">– Lakshmi</h6>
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

export default About;
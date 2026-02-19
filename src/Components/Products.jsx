import React,{useEffect} from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import Aos from 'aos';
import 'Aos/dist/aos.css';
import image3 from "../assets/images/p1.jpg";
import image4 from "../assets/images/p2.jpg";
import image5 from "../assets/images/p3.jpg";
import image6 from "../assets/images/p4.jpg";
import image7 from "../assets/images/p5.jpg";
import image8 from "../assets/images/p6.jpg";
import image9 from "../assets/images/p7.jpg";
import image10 from "../assets/images/p8.jpg";
function product() {
useEffect(() => {
    Aos.init({
      duration: 800,
      once: true,
    });
  }, []);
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
     <div className="container py-5">
  <h3 className="text-center fw-bold text-success mb-4">
    🌾 Seeds & Fertilizer Products
  </h3>

  <div className="row justify-content-center g-4">

    {/* Product 1 */}
    <div className="col-6 col-md-3" data-aos="flip-right">
      <div className="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image3} className="img-fluid rounded mb-2" alt="Hybrid Paddy Seeds" />
        <h6 className="fw-bold">Hybrid Paddy Seeds</h6>
        <p className="small text-muted">
          High-yield rice seeds with strong disease resistance.
        </p>
      </div>
    </div>

    {/* Product 2 */}
    <div className="col-6 col-md-3" data-aos="flip-right">
      <div className="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image4} className="img-fluid rounded mb-2" alt="Organic Compost" />
        <h6 className="fw-bold">Organic Compost</h6>
        <p className="small text-muted">
          Natural fertilizer that improves soil fertility.
        </p>
      </div>
    </div>

    {/* Product 3 */}
    <div className="col-6 col-md-3" data-aos="flip-right">
      <div className="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image5} className="img-fluid rounded mb-2" alt="DAP Fertilizer" />
        <h6 className="fw-bold">DAP Fertilizer</h6>
        <p className="small text-muted">
          Provides essential nutrients for crop growth.
        </p>
      </div>
    </div>

    {/* Product 4 */}
    <div className="col-6 col-md-3" data-aos="flip-right">
      <div className="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image6} className="img-fluid rounded mb-2" alt="Vegetable Seeds" />
        <h6 className="fw-bold">Vegetable Seeds</h6>
        <p className="small text-muted">
          Fresh, certified seeds for healthy vegetables.
        </p>
      </div>
    </div>

  </div>

  {/* Second Row – More Products */}
  <div className="row justify-content-center g-4 mt-2">

    <div className="col-6 col-md-3">
      <div className="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image7} className="img-fluid rounded mb-2" alt="Urea Fertilizer" />
        <h6 className="fw-bold">Urea Fertilizer</h6>
        <p className="small text-muted">
          Boosts plant growth with nitrogen enrichment.
        </p>
      </div>
    </div>

    <div className="col-6 col-md-3">
      <div className="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image8} className="img-fluid rounded mb-2" alt="Chilli Seeds" />
        <h6 className="fw-bold">Chilli Seeds</h6>
        <p className="small text-muted">
          High germination seeds for spicy harvest.
        </p>
      </div>
    </div>

    <div className="col-6 col-md-3">
      <div className="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image9} className="img-fluid rounded mb-2" alt="Bio Fertilizer" />
        <h6 className="fw-bold">Bio Fertilizer</h6>
        <p className="small text-muted">
          Eco-friendly nutrients for sustainable farming.
        </p>
      </div>
    </div>

    <div className="col-6 col-md-3">
      <div className="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image10} className="img-fluid rounded mb-2" alt="Wheat Seeds" />
        <h6 className="fw-bold">Wheat Seeds</h6>
        <p className="small text-muted">
          Premium quality seeds for higher wheat yield.
        </p>
      </div>
    </div>

  </div>
</div>

<section class="py-5 text-center bg-success text-white">
  <div class="container">
    <h3 class="fw-bold">Growing Together for a Better Harvest</h3>
    <p class="lead">
      At GreenGrow Seeds & Fertilizers, we believe in empowering farmers with 
      innovative agricultural solutions, quality products, and dedicated support.
    </p>
   <Link to="/Contact" className="btn btn-danger btn-lg rounded-pill px-4">
       Contact our expets
     </Link>
  </div>
</section>

<section class="py-5 bg-light">
  <div class="container">
    
    <h2 class="text-center fw-bold text-success mb-3">
      Product Categories
    </h2>
    <p class="text-center text-muted mb-5">
      Explore our wide range of certified seeds, fertilizers,
      and agricultural products designed to improve crop yield
      and maintain soil fertility.
    </p>

    <div class="row g-4 text-center">

   
      <div class="col-6 col-md-3">
        <div class="card p-4 shadow-sm h-100 border-0">
          <h6 class="fw-bold">🌾 Crop Seeds</h6>
          <p class="small text-muted">
            Paddy, wheat, maize & other field crop seeds.
          </p>
        </div>
      </div>

    
      <div class="col-6 col-md-3">
        <div class="card p-4 shadow-sm h-100 border-0">
          <h6 class="fw-bold">🌱 Vegetable Seeds</h6>
          <p class="small text-muted">
            Tomato, chilli, brinjal & garden seeds.
          </p>
        </div>
      </div>

      
      <div class="col-6 col-md-3">
        <div class="card p-4 shadow-sm h-100 border-0">
          <h6 class="fw-bold">🧪 Chemical Fertilizers</h6>
          <p class="small text-muted">
            Urea, DAP, NPK & micronutrients.
          </p>
        </div>
      </div>

     
      <div class="col-6 col-md-3">
        <div class="card p-4 shadow-sm h-100 border-0">
          <h6 class="fw-bold">🌿 Organic Fertilizers</h6>
          <p class="small text-muted">
            Compost, vermicompost & bio fertilizers.
          </p>
        </div>
      </div>

     
      <div class="col-6 col-md-3">
        <div class="card p-4 shadow-sm h-100 border-0">
          <h6 class="fw-bold">🛡 Pesticides</h6>
          <p class="small text-muted">
            Safe crop protection solutions.
          </p>
        </div>
      </div>

     
      <div class="col-6 col-md-3">
        <div class="card p-4 shadow-sm h-100 border-0">
          <h6 class="fw-bold">💧 Irrigation Products</h6>
          <p class="small text-muted">
            Drip systems & water management tools.
          </p>
        </div>
      </div>

    
      <div class="col-6 col-md-3">
        <div class="card p-4 shadow-sm h-100 border-0">
          <h6 class="fw-bold">🌼 Flower Seeds</h6>
          <p class="small text-muted">
            Seasonal & decorative flower seeds.
          </p>
        </div>
      </div>

      <div class="col-6 col-md-3">
        <div class="card p-4 shadow-sm h-100 border-0">
          <h6 class="fw-bold">🌳 Plant Growth Boosters</h6>
          <p class="small text-muted">
            Growth regulators & plant supplements.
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

export default product;
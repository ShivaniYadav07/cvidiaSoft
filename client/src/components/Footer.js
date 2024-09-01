import React from "react";
import footerLogo from '../img/header-logo.png'
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { animateScroll as scroll } from "react-scroll";


const Footer = () => {

  const toTop = () => {
    scroll.scrollToTop({ delay: 0, duration: 0 });
  };

  return (
    <>
      <footer id="footer" className="footer">
        <div className="footer-content">
          <div className="container">
            <div className="row gy-12">
              <div className="col-lg-2 col-md-12 footer-info">
                <Link to="/" className="logo d-flex align-items-center">
                  <img src={footerLogo} alt="" title="" />
                </Link>
                <p>
                Embark on a journey where virtual dreams seamlessly blend with digital realities, as we unleash the pinnacle of web excellence.
                </p>
                <div className="social-links d-flex  mt-3">
                  <Link to="#" className="twitter">
                    <i className="bi bi-twitter"></i>
                  </Link>

                  <Link to="#" className="facebook">
                    <i className="bi bi-facebook"></i>
                  </Link>
                  
                  <Link to ="#" className="linkedin">
                    <i className="bi bi-linkedin"></i>
                  </Link>
                </div>
              </div>
              <div className="col-lg-2 col-6 footer-links">
                <h4>Useful Links</h4>
                <ul>
                  <li>
                    <i className="bi bi-dash"></i>
                    <Link to ="/" onClick={toTop}>Home</Link>
                  </li>
                  <li>
                    <i className="bi bi-dash"></i>
                    <Link to="/about" onClick={toTop}>About Us</Link>
                  </li>
                  <li>
                    <i className="bi bi-dash"></i>
                    <Link to ="/services" onClick={toTop}>Services</Link>
                  </li>
                  <li>
                    <i className="bi bi-dash"></i>
                    <Link to ="/blogs" onClick={toTop}>Blog</Link>
                  </li>
                  <li>
                    <i className="bi bi-dash"></i>
                    <Link to="/careers" onClick={toTop}>Careers</Link>
                  </li>
                  <li>
                    <i className="bi bi-dash"></i>
                    <Link to ="/contact" onClick={toTop}>Contact Us</Link>
                  </li>
                </ul>
              </div>
              <div className="col-lg-2 col-6 footer-links">
                <h4>Our Services</h4>
                <ul>
                  <li>
                    <i className="bi bi-dash"></i>
                    <HashLink smooth to ="/services/#services-list">
                      Web Development
                    </HashLink>
                  </li>
                  <li>
                    <i className="bi bi-dash"></i>
                    <HashLink smooth to ="/services/#VR-content">
                      Virtual Reality
                    </HashLink>
                  </li>
                  <li>
                    <i className="bi bi-dash"></i>
                    <HashLink smooth to="/services/#animation">Animations</HashLink>
                  </li>
                  <li>
                    <i className="bi bi-dash"></i>
                    <HashLink smooth to ="/services/#hosting">Hosting</HashLink>
                  </li>
                  <li>
                    <i className="bi bi-dash"></i>
                    <HashLink smooth to ="/services/#appdevelopment">App Development</HashLink>
                  </li>
                  <li>
                    <i className="bi bi-dash"></i>
                    <HashLink smooth to ="/services/#softwaredevelopment">Software Development</HashLink>
                  </li>
                  <li>
                    <i className="bi bi-dash"></i>
                    <HashLink smooth to ="/services/#seo">
                      SEO
                    </HashLink>
                  </li>
                </ul>
                
              </div>
              <div className="col-lg-2 col-6 footer-links">
                <h4>Our Services</h4>
                <ul>
                  <li>
                    <i className="bi bi-dash"></i>
                    <HashLink smooth to ="/services/#vfx">
                      VFX
                    </HashLink>
                  </li>
                  
                  <li>
                    <i className="bi bi-dash"></i>
                    <HashLink smooth to="/services/#motiongraphics">Motion Graphics</HashLink>
                  </li>
                  <li>
                    <i className="bi bi-dash"></i>
                    <HashLink smooth to ="/services/#databasemanagement">Database Management</HashLink>
                  </li>
                  <li>
                    <i className="bi bi-dash"></i>
                    <HashLink smooth to ="/services/#consultancy">Consultancy</HashLink>
                  </li>
                  <li>
                    <i className="bi bi-dash"></i>
                    <HashLink smooth to ="/services/#cloudservices">Cloud Services</HashLink>
                  </li>
                  <li>
                    <i className="bi bi-dash"></i>
                    <HashLink smooth to ="/services/#networksecurity">
                      Network Security
                    </HashLink>
                  </li>
                  <li>
                    <i className="bi bi-dash"></i>
                    <HashLink smooth to ="/services/#emailservices">
                      Email Services
                    </HashLink>
                  </li>
                </ul>
                
              </div>
              <div className="col-lg-2 col-6 footer-links">
                <h4>Our Services</h4>
                <ul>
                  <li>
                    <i className="bi bi-dash"></i>
                    <HashLink smooth to="/services/#remotesupport">Remote Support</HashLink>
                  </li>
                  <li>
                    <i className="bi bi-dash"></i>
                    <HashLink smooth to ="/services/#analytics">Analytics</HashLink>
                  </li>
                 
                  <li>
                    <i className="bi bi-dash"></i>
                    <HashLink smooth to ="/services/#iot">Internet of Things (IoT)</HashLink>
                  </li>
                  <li>
                    <i className="bi bi-dash"></i>
                    <HashLink smooth to ="/services/#3dmodeling">3d modeling</HashLink>
                  </li>
                  <li>
                    <i className="bi bi-dash"></i>
                    <HashLink smooth to ="/services/#videoediting">Video Editing</HashLink>
                  </li>
                  <li>
                    <i className="bi bi-dash"></i>
                    <HashLink smooth to ="/services/#photoediting">Photo Editing</HashLink>
                  </li>
                  <li>
                    <i className="bi bi-dash"></i>
                    <HashLink smooth to ="/services/#wordpress">WordPress</HashLink>
                  </li>
                  <li>
                    <i className="bi bi-dash"></i>
                    <HashLink smooth to ="/blogs/#main">FAQ</HashLink>
                  </li>
                </ul>
                
              </div>
              
              <div className="col-lg-2 col-md-12 footer-contact text-center text-md-start">
                <h4>Contact Us</h4>
                <address>
                 
               Office No. 44, Ground Floor, <br/> Aithal buzurg <br />Laksar, Haridwar, <br/> Uttarakhand - 247663.
                  <br />
                  <strong>Phone:</strong> 
<a href="tel:+918126537626">+91 8126537626</a>
<br />

                  <strong>Email: </strong>
                  <a href="mailto:info@cvidia.com">                  
                     info@cvidia.com
                  </a> 
                  <br />
                </address>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-legal">
          <div className="container">
            <div className="copyright">
              <span id="copyright">
                <script>
                  document.getElementById('copyright').appendChild(document.createTextNode(new
                  Date().getFullYear()) )
                </script>
              </span>
              &copy;  Copyright
              <span> Cvidia </span>. All Rights Reserved
            </div>
          </div>
        </div>
      </footer>
      
    </>
  )
  
};

export default Footer;

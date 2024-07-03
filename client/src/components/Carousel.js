import React from "react";
import shapeImg from "../img/cvidiahero.mp4";
// import heroImg1 from "../img/header/hero-image-1.jpeg";
// import heroImg2 from "../img/header/hero-image-2.jpeg";
// import heroImg3 from "../img/header/hero-image-3.jpeg";
// import heroImg4 from "../img/header/hero-image-4.jpeg";
import { Link } from "react-router-dom";
import '../../node_modules/react-modal-video/css/modal-video.css';

const Carousel = () => {
  // const [isOpen, setOpen] = useState(false)
  return (
    <>
      <section id="hero" className="hero d-flex">
        <video src={shapeImg} type="video/mp4" autoPlay className="shape" loop muted>
        </video>

        <div className="container">
          <div
            className="row align-items-center"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <div className="col-lg-7 col-md-12 col-12">
              <h2 data-aos="fade-up">
                Comprehensive Digital Solutions by Cvidia
              </h2>
              <blockquote data-aos="fade-up" data-aos-delay="100">
                <p>
                  In the realm of digital services, Cvidia stands as
                  a beacon of innovation and expertise. Our
                  comprehensive solutions range from web
                  development and virtual reality to animation,
                  hosting, app development, SEO, and beyond. We
                  are committed to crafting bespoke online
                  experiences that captivate audiences and drive
                  business growth. Explore our diverse services
                  below and discover how we can help you achieve
                  your digital vision.
                </p>
              </blockquote>
              <div className="d-flex align-items-center">
                <Link to="/about" className="btn-get-started">
                  Read More
                </Link>
                {/* <ModalVideo channel='youtube' autoplay='true' isOpen={isOpen} videoId="yqWX86uT5jM" onClose={() => setOpen(false)} />
              <span className="btn-watch-video d-flex align-items-center pointer" onClick={()=> setOpen(true)}> <i className="bi bi-play-circle-fill"></i>
                <span>Watch Intro</span>
              </span> */}
              </div>
            </div>
            {/* <div className="col-lg-5 col-md-12 col-12">
              <div className="header-image ">
                <div
                  id="carouselExampleFade"
                  className="carousel slide carousel-fade"
                  data-bs-ride="carousel"
                >
                  <div className="carousel-indicators">
                    <button
                      type="button"
                      data-bs-target="#carouselExampleFade"
                      data-bs-slide-to="0"
                      className="active"
                      aria-current="true"
                      aria-label="Slide 1"
                    ></button>
                    <button
                      type="button"
                      data-bs-target="#carouselExampleFade"
                      data-bs-slide-to="1"
                      aria-label="Slide 2"
                    ></button>
                    <button
                      type="button"
                      data-bs-target="#carouselExampleFade"
                      data-bs-slide-to="2"
                      aria-label="Slide 3"
                    ></button>
                    <button
                      type="button"
                      data-bs-target="#carouselExampleFade"
                      data-bs-slide-to="3"
                      aria-label="Slide 3"
                    ></button>
                  </div>
                  <div className="carousel-inner">
                    <div className="carousel-item active">
                      <img src={heroImg1} className="d-block w-100" alt="..." />
                    </div>
                    <div className="carousel-item">
                      <img src={heroImg2} className="d-block w-100" alt="..." />
                    </div>
                    <div className="carousel-item">
                      <img src={heroImg3} className="d-block w-100" alt="..." />
                    </div>
                    <div className="carousel-item">
                      <img src={heroImg4} className="d-block w-100" alt="..." />
                    </div>
                  </div>
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </section>
    </>
  );
};

export default Carousel;

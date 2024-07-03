import React from "react";
import { HashLink } from "react-router-hash-link";
import { animateScroll as scroll } from "react-scroll";

const ServiceList = () => {
  const toTop = () => {
    scroll.scrollToTop({ delay: 0, duration: 0 });
  };
  return (
    <>
     <section id="services-list" className="services-list">
  <div className="container" data-aos="fade-up">
    <div className="section-header">
      <h2>What we do? </h2>
      <p>Empowering businesses through cutting-edge website development and immersive 3D VR experiences.</p>
    </div>
    <div className="row gy-5">
      <div className="col-lg-4 col-md-6 service-item d-flex" data-aos="fade-up" data-aos-delay="100">
        <div className="single-service">
          <div className="icon flex-shrink-0">
            <i className="bi bi-laptop-fill" style={{ color: "#f57813" }}></i>
          </div>
          <div>
            <h4 className="title">
              <HashLink smooth to="/services/#webdevelopment" className="stretched-link" id="webdevelopment">
                Web Development and Design
              </HashLink>
            </h4>
            <p className="description">
              Our team of seasoned developers combines technical prowess with creative flair to design and develop websites that not only look stunning but also function flawlessly across devices and platforms.
            </p>
            <HashLink smooth to="/services/#webdevelopment" className="btn-get-started common-btn">
              Read More
            </HashLink>
          </div>
        </div>
      </div>

      <div className="col-lg-4 col-md-6 service-item d-flex" data-aos="fade-up" data-aos-delay="300">
        <div className="single-service">
          <div className="icon flex-shrink-0">
            <i className="bi bi-app" style={{ color: "#13d9f5" }}></i>
          </div>
          <div>
            <h4 className="title">
              <HashLink to="/services/#seo" className="stretched-link">
                SEO and Analytics Services
              </HashLink>
            </h4>
            <p className="description">
              Our SEO services ensure your website ranks high on search engine results pages, driving organic traffic and increasing visibility. We provide advanced analytics to help you make data-driven decisions.
            </p>
            <HashLink to="/services/#seo" className="btn-get-started common-btn">
              Read More
            </HashLink>
          </div>
        </div>
      </div>

      <div className="col-lg-4 col-md-6 service-item d-flex" data-aos="fade-up" data-aos-delay="200">
        <div className="single-service">
          <div className="icon flex-shrink-0">
            <i className="bi bi-people-fill" style={{ color: "#1566a0" }}></i>
          </div>
          <div>
            <h4 className="title">
              <HashLink to="/services/#appdevelopment" className="stretched-link" id="appdevelopment">
                App and Software Development
              </HashLink>
            </h4>
            <p className="description">
              With a team of seasoned developers proficient in various technologies, we deliver top-notch app and software solutions tailored to your specific requirements.
            </p>
            <HashLink to="/services/#appdevelopment" className="btn-get-started common-btn">
              Read More
            </HashLink>
          </div>
        </div>
      </div>

      <div className="col-lg-4 col-md-6 service-item d-flex" data-aos="fade-up" data-aos-delay="300">
        <div className="single-service">
          <div className="icon flex-shrink-0">
            <i className="bi bi-circle-half" style={{ color: "#f5cf13" }}></i>
          </div>
          <div>
            <h4 className="title">
              <HashLink to="/services/#animation" className="stretched-link" id="animation">
                Animation and VFX Services
              </HashLink>
            </h4>
            <p className="description">
              At Cvidia, animation is more than just moving images—it's a powerful storytelling tool. Our VFX services bring your visions to life with captivating visuals that resonate with audiences.
            </p>
            <HashLink to="/services/#animation" className="btn-get-started common-btn">
              Read More
            </HashLink>
          </div>
        </div>
      </div>

      <div className="col-lg-4 col-md-6 service-item d-flex" data-aos="fade-up" data-aos-delay="400">
        <div className="single-service">
          <div className="icon flex-shrink-0">
            <i className="bi bi-wordpress" style={{ color: "#1335f5" }}></i>
          </div>
          <div>
            <h4 className="title">
              <HashLink to="/services/#wordpress" className="stretched-link" id="wordpress">
                WordPress Development
              </HashLink>
            </h4>
            <p className="description">
              Looking to build your online presence with a stunning website? Cvidia specializes in WordPress services tailored to meet your unique needs.
            </p>
            <HashLink to="/services/#wordpress" className="btn-get-started common-btn">
              Read More
            </HashLink>
          </div>
        </div>
      </div>

      <div className="col-lg-4 col-md-6 service-item d-flex" data-aos="fade-up" data-aos-delay="400">
        <div className="single-service">
          <div className="icon flex-shrink-0">
            <i className="bi bi-cloud" style={{ color: "#eb0f0f" }}></i>
          </div>
          <div>
            <h4 className="title">
              <HashLink to="/services/#hosting" className="stretched-link" id="hosting">
                Hosting and Cloud Services
              </HashLink>
            </h4>
            <p className="description">
              Reliable hosting is the backbone of a successful online presence. Our hosting solutions ensure lightning-fast load times, optimal performance, and maximum uptime for your website or application.
            </p>
            <HashLink to="/services/#hosting" className="btn-get-started common-btn">
              Read More
            </HashLink>
          </div>
        </div>
      </div>

      <div className="col-lg-4 col-md-6 service-item d-flex" data-aos="fade-up" data-aos-delay="400">
        <div className="single-service">
          <div className="icon flex-shrink-0">
            <i className="bi bi-align-center" style={{ color: "#adf513" }}></i>
          </div>
          <div>
            <h4 className="title">
              <HashLink to="/services/#videoediting" className="stretched-link" id="videoediting">
                Video and Photo Editing
              </HashLink>
            </h4>
            <p className="description">
              We excel in social media content creation, crafting engaging videos and enhancing photos to bring your creative visions to life.
            </p>
            <HashLink to="/services/#videoediting" className="btn-get-started common-btn">
              Read More
            </HashLink>
          </div>
        </div>
      </div>

      <div className="col-lg-4 col-md-6 service-item d-flex" data-aos="fade-up" data-aos-delay="200">
        <div className="single-service">
          <div className="icon flex-shrink-0">
            <i className="bi bi-reception-4" style={{ color: "#15a04a" }}></i>
          </div>
          <div>
            <h4 className="title">
              <HashLink to="/services/#networksecurity" className="stretched-link" id="networksecurity">
                Database and Network Security:
              </HashLink>
            </h4>
            <p className="description" style={{ marginBottom: "2.2rem" }}>
              In today's data-driven world, effective database management and robust network security are paramount. Our solutions help businesses streamline their data infrastructure and safeguard against cyber threats.
            </p>
            <HashLink to="/services/networksecurity" className="btn-get-started common-btn">
              Read More
            </HashLink>
          </div>
        </div>
      </div>
    </div>

    <div className="centre">
      <HashLink to="/services" onClick={toTop} className="btn-get-started">
        See More...
      </HashLink>
    </div>
  </div>
</section>

    </>
  );
};

export default ServiceList;

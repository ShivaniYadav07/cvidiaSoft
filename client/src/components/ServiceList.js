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
            <h2 className="section-h2">What We Do</h2>
            <h2 className="service-heading"> Empowering Businesses through Cutting-Edge Digital Solutions
              <br />
              At Cvidia, we specialize in delivering innovative digital solutions that drive business growth and
              enhance user engagement. Our team of experts combines technical expertise with creative flair
              to provide bespoke services tailored to your unique needs.
            </h2>
          </div>
          <div className="row gy-5">
            <div className="col-lg-4 col-md-6 service-item d-flex" data-aos="fade-up" data-aos-delay="100">
              <div className="single-service">
                <div className="icon flex-shrink-0">
                  <i className="bi bi-laptop-fill" style={{ color: "#f57813" }}></i>
                </div>
                <div>
                  <h3 className="title">
                    <HashLink smooth to="/services/#webdevelopment" className="stretched-link" id="webdevelopment">
                      Web Development
                    </HashLink>
                  </h3>
                  <p className="description">
                    Our team of seasoned developers excels in crafting websites that are not only visually stunning
                    but also function flawlessly across devices and platforms. From intuitive user interfaces to
                    seamless navigation, we ensure that every aspect of your website is optimized for performance
                    and user engagement.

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
                  <h3 className="title">
                    <HashLink to="/services/#softwaredevelopment" className="stretched-link">
                      Software Development
                    </HashLink>
                  </h3>
                  <p className="description">
                    In today's digital age, bespoke software solutions can set your business apart. At Cvidia, we
                    specialize in creating tailored software solutions that align perfectly with your unique needs and
                    objectives, using a wide range of programming languages and frameworks.

                  </p>
                  <HashLink to="/services/#softwaredevelopment" className="btn-get-started common-btn">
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
                  <h3 className="title">
                    <HashLink to="/services/#appdevelopment" className="stretched-link" id="appdevelopment">
                      App Development

                    </HashLink>
                  </h3>
                  <p className="description">
                    With extensive experience in iOS, Android, and cross-platform development, our app
                    development team delivers top-notch solutions tailored to your specific requirements. We
                    prioritize captivating design and seamless user experiences, ensuring that your app delights
                    users with intuitive navigation and interaction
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
                  <h3 className="title">
                    <HashLink to="/services/#animation" className="stretched-link" id="animation">
                      Animations
                    </HashLink>
                  </h3>
                  <p className="description">
                    Our animation team brings ideas to life with captivating visuals that resonate with audiences of
                    all ages. From character animation to motion graphics, we offer a wide range of animation
                    services that combine creativity with technical excellence.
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
                  <h3 className="title">
                    <HashLink to="/services/#wordpress" className="stretched-link" id="wordpress">
                      WordPress Development
                    </HashLink>
                  </h3>
                  <p className="description">
                    Crafting an impactful online presence begins with a website that speaks volumes about your
                    brand. Our WordPress development services transform your vision into a stunning reality,
                    ensuring your website functions seamlessly across all devices.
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
                  <h3 className="title">
                    <HashLink to="/services/#cloudservices" className="stretched-link" id="hosting">
                      Cloud Services
                    </HashLink>
                  </h3>
                  <p className="description">
                    Our innovative cloud solutions empower organizations to streamline operations, drive
                    innovation, and accelerate growth. We offer a comprehensive range of cloud services, including
                    public, private, and hybrid solutions, tailored to your specific requirements.

                  </p>
                  <HashLink to="/services/#cloudservices" className="btn-get-started common-btn">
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
                  <h3 className="title">
                    <HashLink to="/services/#motiongraphics" className="stretched-link" id="videoediting">
                      Motion Graphics
                    </HashLink>
                  </h3>
                  <p className="description">
                    At Cvidia, we specialize in creating stunning motion graphics that captivate your audience and
                    leave a lasting impression. Our talented designers and animators push the boundaries of
                    creativity and innovation, delivering visually striking animations for various purposes.
                  </p>
                  <HashLink to="/services/#motiongraphics" className="btn-get-started common-btn">
                    Read More
                  </HashLink>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 service-item d-flex" data-aos="fade-up" data-aos-delay="200">
              <div className="single-service">
                <div className="icon flex-shrink-0">
                  <i className="bi bi-tv-fill" style={{ color: "#1c4b71" }}></i>
                </div>
                <div>
                  <h3 className="title">
                    <HashLink to="/services/#vfx" className="stretched-link" id="networksecurity">
                      VFX
                    </HashLink>
                  </h3>
                  <p className="description" style={{ marginBottom: "2.2rem" }}>
                    Our VFX services ensure lightning-fast load times, optimal performance, and maximum uptime
                    for your website or application. With scalable hosting plans designed to grow with your
                    business, we offer flexibility and peace of mind.
                  </p>
                  <HashLink to="/services/vfx" className="btn-get-started common-btn">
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
                  <h3 className="title">
                    <HashLink to="/services/#networksecurity" className="stretched-link" id="networksecurity">
                      Network Security
                    </HashLink>
                  </h3>
                  <p className="description" style={{ marginBottom: "2.2rem" }}>
                    In an increasingly interconnected world, safeguarding your network against cyber threats is
                    crucial. Our comprehensive network security solutions help organizations mitigate risks, detect
                    threats, and ensure the integrity and confidentiality of their data.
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

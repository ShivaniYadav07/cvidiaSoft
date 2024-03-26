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
            <p>
            Empowering businesses through cutting-edge website development and immersive 3D VR experiences.{" "}
            </p>
          </div>
          <div className="row gy-5">
            <div
              className="col-lg-6 col-md-6 service-item d-flex"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <div className="single-service">
                <div className="icon flex-shrink-0">
                  <i  className="bi bi-laptop-fill" style={{ color: "#f57813" }}></i>
                </div>
                <div>
                  <h4 className="title">
                    <HashLink smooth to="/services/#webdevelopment" className="stretched-link">
                      Web Development{" "}
                    </HashLink>
                  </h4>
                  <p className="description">
                  Our team of seasoned developers combines technical prowess with creative flair to design and develop websites that not only look stunning but also function flawlessly across devices and platforms. From intuitive user interfaces to seamless navigation, we ensure that every aspect of your website is optimized for performance and user engagement...
                  </p>
                  <HashLink smooth to="/services/#webdevelopment" className="btn-get-started">
                    Read More
                  </HashLink>
                </div>
              </div>
            </div>

            <div
              className="col-lg-6 col-md-6 service-item d-flex"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <div className="single-service">
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-headset-vr"
                    style={{ color: "#15a04a" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title">
                    <HashLink to="/services/#VR-content" className="stretched-link">
                      Virtual Reality
                    </HashLink>
                  </h4>
                  <p className="description">
                  As pioneers in immersive technology, we are dedicated to revolutionizing the way we experience and interact with digital content. Through cutting-edge VR experiences, we transport users to captivating virtual environments where they can explore, learn, and engage like never before...
                  </p>
                  <HashLink to="/services/#VR-content" className="btn-get-started">
                    Read More
                  </HashLink>
                </div>
              </div>
            </div>

            <div
              className="col-lg-6 col-md-6 service-item d-flex"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <div className="single-service">
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-circle-half"
                    style={{ color: "#f5cf13" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title">
                    <HashLink to="/services/#animation" className="stretched-link">
                      Animations{" "}
                    </HashLink>
                  </h4>
                  <p className="description">
                  With a passion for creativity and a dedication to craftsmanship, our team of animators specializes in creating captivating visuals that resonate with audiences of all ages. From character animation that evokes emotions to mesmerizing motion graphics that convey complex information with clarity, our animation services span a wide range of styles and techniques...
                  </p>
                  <HashLink to="/services/#animation" className="btn-get-started">
                    Read More
                  </HashLink>
                </div>
              </div>
            </div>

            <div
              className="col-lg-6 col-md-6 service-item d-flex"
              data-aos="fade-up"
              data-aos-delay="400">
              <div className="single-service">
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-h-circle"
                    style={{ color: "#1335f5" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title">
                    <HashLink to="/services/#hosting" className="stretched-link" id="hosting">
                      Hosting{" "}
                    </HashLink>
                  </h4>
                  <p className="description">
                  Our robust infrastructure and cutting-edge technology ensure lightning-fast load times, optimal performance, and maximum uptime for your website or application. With scalable hosting plans designed to grow with your business, we offer flexibility and peace of mind, allowing you to focus on what matters most—delivering exceptional experiences to your users...{" "}
                  </p>
                  <HashLink to="/services/#hosting" className="btn-get-started">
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

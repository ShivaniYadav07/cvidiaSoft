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
              className="col-lg-4 col-md-6 service-item d-flex"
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
              className="col-lg-4 col-md-6 service-item d-flex"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <div className="single-service">
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-app"
                    style={{ color: "#13d9f5" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title">
                    <HashLink to="/services/#appdevelopment" className="stretched-link">
                      App Development{" "}
                    </HashLink>
                  </h4>
                  <p className="description">
                  With a team of seasoned developers proficient in a myriad of technologies and frameworks, we bring years of experience to the table. Whether it's iOS, Android, or cross-platform development, we have the skills to deliver top-notch solutions tailored to your specific requirements.We understand the importance of captivating design and seamless user experience...
                  </p>
                  <HashLink to="/services/#appdevelopment" className="btn-get-started">
                    Read More
                  </HashLink>
                </div>
              </div>
            </div>
            <div
              className="col-lg-4 col-md-6 service-item d-flex"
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
              className="col-lg-4 col-md-6 service-item d-flex"
              data-aos="fade-up"
              data-aos-delay="400">
              <div className="single-service">
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-wordpress"
                    style={{ color: "#1335f5" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title">
                    <HashLink to="/services/#wordpress" className="stretched-link" id="hosting">
                      WordPress{" "}
                    </HashLink>
                  </h4>
                  <p className="description">
                  Crafting an impactful online presence begins with a website that speaks volumes about your brand. With my expertise in WordPress development, We offer tailored solutions that transform your vision into a stunning reality.We specialize in creating custom WordPress websites that not only look exceptional but also function seamlessly across all devices...{" "}
                  </p>
                  <HashLink to="/services/#wordpress" className="btn-get-started">
                    Read More
                  </HashLink>
                </div>
              </div>
            </div>
            <div
              className="col-lg-4 col-md-6 service-item d-flex"
              data-aos="fade-up"
              data-aos-delay="400">
              <div className="single-service">
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-search-heart-fill"
                    style={{ color: "#eb0f0f" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title">
                    <HashLink to="/services/#seo" className="stretched-link" id="hosting">
                      SEO{" "}
                    </HashLink>
                  </h4>
                  <p className="description">
                  Our robust infrastructure and cutting-edge technology ensure lightning-fast load times, optimal performance, and maximum uptime for your website or application. With scalable hosting plans designed to grow with your business, we offer flexibility and peace of mind, allowing you to focus on what matters most—delivering exceptional experiences to your users...{" "}
                  </p>
                  <HashLink to="/services/#seo" className="btn-get-started">
                    Read More
                  </HashLink>
                </div>
              </div>
            </div>
            <div
              className="col-lg-4 col-md-6 service-item d-flex"
              data-aos="fade-up"
              data-aos-delay="400">
              <div className="single-service">
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-align-center"
                    style={{ color: "#adf513" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title">
                    <HashLink to="/services/#motiongraphics" className="stretched-link" id="hosting">
                      Motion Graphics{" "}
                    </HashLink>
                  </h4>
                  <p className="description">
                  At Cvidia, we specialize in creating stunning motion graphics that bring your vision to life and leave a lasting impression.
                  Our team of talented designers and animators are masters at pushing the boundaries of creativity and innovation. Whether you need eye-catching title sequences, animated logos, explainer videos, or promotional animations...{" "}
                  </p>
                  <HashLink to="/services/#motiongraphics" className="btn-get-started">
                    Read More
                  </HashLink>
                </div>
              </div>
            </div>
            <div
              className="col-lg-4 col-md-6 service-item d-flex"
              data-aos="fade-up"
              data-aos-delay="400">
              <div className="single-service">
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-film"
                    style={{ color: "#1335f5" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title">
                    <HashLink to="/services/#vfx" className="stretched-link" id="hosting">
                      VFX{" "}
                    </HashLink>
                  </h4>
                  <p className="description">
                  Our robust infrastructure and cutting-edge technology ensure lightning-fast load times, optimal performance, and maximum uptime for your website or application. With scalable hosting plans designed to grow with your business, we offer flexibility and peace of mind, allowing you to focus on what matters most—delivering exceptional experiences to your users...{" "}
                  </p>
                  <HashLink to="/services/#vfx" className="btn-get-started">
                    Read More
                  </HashLink>
                </div>
              </div>
            </div>
            <div
              className="col-lg-4 col-md-6 service-item d-flex"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <div className="single-service">
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-people-fill"
                    style={{ color: "#1566a0" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title">
                    <HashLink to="/services/#consultancy" className="stretched-link">
                      Consultancy
                    </HashLink>
                  </h4>
                  <p className="description">
                  In an ever-evolving business landscape, navigating challenges and seizing opportunities requires strategic insight and expertise. At Cvidia, we offer comprehensive consultancy services to help businesses thrive, innovate, and achieve sustainable growth.With a diverse team of season consultants spanning various industries and disciplines...
                  </p>
                  <HashLink to="/services/#consultancy" className="btn-get-started">
                    Read More
                  </HashLink>
                </div>
              </div>
            </div>
            <div
              className="col-lg-4 col-md-6 service-item d-flex"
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
                  <p className="description" style={{marginBottom: '2.2rem'}}>
                  As pioneers in immersive technology, we are dedicated to revolutionizing the way we experience and interact with digital content. Through cutting-edge VR experiences, we transport users to captivating virtual environments where they can explore, learn, and engage like never before...
                  </p>
                  <HashLink to="/services/#VR-content" className="btn-get-started">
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

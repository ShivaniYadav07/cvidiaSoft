import React from "react";
import education from "../img/service1.png";
import entertainment from "../img/vr1.png";
import games from "../img/anim.jpeg";
import sports from "../img/hosting.png";

import InnerHeaderBanner from "../components/InnerHeaderBanner.js";
import InnerHeader from "../components/InnerHeader.js";
import Footer from "../components/Footer.js";
import serviceHeader from '../img/services-header.jpg'

const Service = () => {
  return (
    <>
      <InnerHeader />
      <InnerHeaderBanner name={"Services"} img = {serviceHeader}/>
      <main id="main">
        <section id="services-list" className="services-list" >
          <div className="container" data-aos="fade-up" >
            <div className="section-header">
              <h2>
                We are a
                <span style={{ color: "#155bd5" }}> GLOBAL LEADER</span> in
                Embark on a journey where virtual dreams seamlessly blend with digital realities, as we unleash the pinnacle of web excellence.
              </h2>
            </div>

            <div
              className="row gy-5 pt-5 align-items-center"
            >
              <div
                className="col-lg-5 col-md-6 service-item"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <img
                  src={education}
                  className="img-fluid"
                  alt=""
                  title="webdevelopment-content"
                />
              </div>

              <div
                className="col-lg-7 col-md-6 service-item"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <div className="icon flex-shrink-0">
                  <i className="bi bi-laptop-fill" style={{ color: "#f57813" }}></i>
                </div>
                <div>
                  <h4 className="title"> Web Development </h4>
                  <p className="description">
                  In the realm of web development, Cvidia stands as a beacon of innovation and expertise. With a keen understanding of the ever-evolving digital landscape, we are committed to crafting bespoke online experiences that captivate audiences and drive business growth. Our team of seasoned developers combines technical prowess with creative flair to design and develop websites that not only look stunning but also function flawlessly across devices and platforms.
                  </p>
                 
                  <p className="description">
                  
                    and more..
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="services-list light-bg" id="VR-content">
          <div className="container" data-aos="fade-up">
            <div className="row gy-5 align-items-center ">
              <div
                className="col-lg-7 col-md-6 service-item "
                data-aos="fade-up"
                data-aos-delay="200"
              >
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-headset-vr"
                    style={{ color: "#15a04a" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title"> Virtual Reality </h4>
                  <p className="description">
                  Step into a world where reality transcends boundaries and imagination knows no limits with Cvidia's virtual reality (VR) solutions. As pioneers in immersive technology, we are dedicated to revolutionizing the way we experience and interact with digital content. Through cutting-edge VR experiences,
                    <span className="fw-bold">
                     we transport users to captivating virtual environments where they can explore, learn, and engage like never before...
                    </span>
                    and many more...
                  </p>
                </div>
              </div>

              <div
                className="col-lg-5 col-md-6 service-item order-first order-sm-last"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <img src={entertainment} className="img-fluid" alt="" />
              </div>
            </div>
          </div>
        </section>

        <section className="services-list ">
          <div className="container" id="animation">
            <div className="row gy-5  align-items-center">
              <div
                className="col-lg-5 col-md-6 service-item "
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <img src={games} className="img-fluid" alt="" />
              </div>

              <div
                className="col-lg-7 col-md-6 service-item"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-circle-half"
                    style={{ color: "#f5cf13" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title"> Animations </h4>
                  <p className="description">
                  At Cvidia, animation is more than just moving images—it's a powerful storytelling tool that breathes life into ideas and concepts. With a passion for creativity and a dedication to craftsmanship, our team of animators specializes in creating captivating visuals that resonate with audiences of all ages.
                  </p>
                  <p className="description">
                  From character animation that evokes emotions to mesmerizing motion graphics that convey complex information with clarity, our animation services span a wide range of styles and techniques...
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="services-list light-bg" id="hosting">
          <div className="container">
            <div className="row gy-5 align-items-center">
              <div
                className="col-lg-7 col-md-6 service-item"
                data-aos="fade-up"
                data-aos-delay="400"
              >
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-h-circle"
                    style={{ color: "#1335f5" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title"> Hosting </h4>
                  <p className="description">
                  In today's digital landscape, reliable hosting is the backbone of a successful online presence, and at Cvidia, we specialize in providing seamless hosting solutions tailored to meet your needs. Our robust infrastructure and cutting-edge technology ensure lightning-fast load times, optimal performance, and maximum uptime for your website or application...
                  </p>
                </div>
              </div>

              <div
                className="col-lg-5 col-md-6 service-item order-first order-sm-last"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <img src={sports} className="img-fluid" alt="" />
              </div>
            </div>
          </div>
        </section>

        <section className="services-list ">
          <div className="container" id="animation">
            <div className="row gy-5  align-items-center">
              <div
                className="col-lg-5 col-md-6 service-item "
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <img src={games} className="img-fluid" alt="" />
              </div>

              <div
                className="col-lg-7 col-md-6 service-item"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-circle-half"
                    style={{ color: "#f5cf13" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title"> Animations </h4>
                  <p className="description">
                  At Cvidia, animation is more than just moving images—it's a powerful storytelling tool that breathes life into ideas and concepts. With a passion for creativity and a dedication to craftsmanship, our team of animators specializes in creating captivating visuals that resonate with audiences of all ages.
                  </p>
                  <p className="description">
                  From character animation that evokes emotions to mesmerizing motion graphics that convey complex information with clarity, our animation services span a wide range of styles and techniques...
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="services-list light-bg" id="hosting">
          <div className="container">
            <div className="row gy-5 align-items-center">
              <div
                className="col-lg-7 col-md-6 service-item"
                data-aos="fade-up"
                data-aos-delay="400"
              >
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-h-circle"
                    style={{ color: "#1335f5" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title"> Hosting </h4>
                  <p className="description">
                  In today's digital landscape, reliable hosting is the backbone of a successful online presence, and at Cvidia, we specialize in providing seamless hosting solutions tailored to meet your needs. Our robust infrastructure and cutting-edge technology ensure lightning-fast load times, optimal performance, and maximum uptime for your website or application...
                  </p>
                </div>
              </div>

              <div
                className="col-lg-5 col-md-6 service-item order-first order-sm-last"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <img src={sports} className="img-fluid" alt="" />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Service;

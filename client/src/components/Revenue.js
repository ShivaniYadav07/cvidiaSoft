import React from 'react'
// import { Link } from 'react-router-dom'

import dashboard from '../img/service1.png'
import { HashLink } from 'react-router-hash-link'
import { animateScroll as scroll } from "react-scroll";

const Revenue = () => {
  const toTop = () => {
    scroll.scrollToTop({ delay: 0, duration: 0 });
  };
  return (
    <>
        <section id="features" className="features">
        <div className="details">
          <div className="container" data-aos="fade-up" data-aos-delay="300">
            <div className="row">
              <div className="col-md-7">
                <h4> Embracing the Future: Expanding Horizons in Web Development and VFX</h4>
                <p>At Cvidia, we are excited to embark on a journey of growth and innovation as we expand our horizons in web development and VFX (Visual Effects). Our vision for the future is fueled by a passion for creativity and a commitment to pushing the boundaries of digital excellence.</p>
                <p> In the coming months, we will be introducing new services that harness the latest technologies and trends, allowing us to deliver even more dynamic and immersive experiences for our clients. From cutting-edge web development solutions tailored to meet the diverse needs of modern businesses to captivating visual effects that bring stories to life on screen, our expanded offerings will empower clients to elevate their online presence and captivate their audiences like never before. </p>
                <p>With a dedicated team of experts, a relentless pursuit of innovation, and a focus on client satisfaction, we are poised to redefine the standards of excellence in the digital landscape. Join us as we embrace the future and embark on this exciting new chapter of growth and success... </p>
                <HashLink to="/about" onClick={toTop} className="btn-get-started">Read More</HashLink>
              </div>
              <div className="col-lg-5 position-relative" data-aos="fade-up" data-aos-delay="200">
                <div className="phone-wrap">
                  <img src={dashboard} alt="" className="img-fluid" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Revenue
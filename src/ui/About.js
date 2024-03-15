import React from 'react'
import AOS from "aos";
import '../../node_modules/aos/dist/aos.css'
import about_img from '../img/OIP.jpeg'
import manag_photo1 from '../img/team/R.png';
import manag_photo2 from '../img/team/women.png';
import InnerHeaderBanner from '../components/InnerHeaderBanner.js';
import InnerHeader from '../components/InnerHeader.js';
import Footer from '../components/Footer.js';
import { Link } from 'react-router-dom';
import abtHeader from '../img/about-header.jpg'
import { useEffect } from 'react';

const About = () => {
   useEffect(() => {
      AOS.init();
      AOS.refresh();
    }, []);
  return (
    <>
   <InnerHeader />
   <InnerHeaderBanner name={"About Us"} img = {abtHeader}/>

     <main id="main">   
      <section id="about" className="about">
         <div className="container" data-aos="fade-up">
            <div className="section-header">
               <h2>Helping Clients ACHIEVE their Vision</h2>
            </div>
            <div className="row gy-4 align-items-center" data-aos="fade-up">
               <div className="col-lg-6">
                  <img src={about_img} className="img-fluid" alt="Helping Clients achieve their Vision" title="Helping Clients achieve their Vision" />
               </div>
               <div className="col-lg-6">
                  <p> Cvidia can offer custom website development services tailored to the unique needs of each client. Whether it's creating a professional portfolio site for freelancers or designing an e-commerce platform for businesses, Cvidia's expertise ensures that clients receive a visually stunning and user-friendly website that aligns with their brand identity and objectives.</p>
                  <p> Leveraging their expertise in VFX and graphics, Cvidia can enhance clients' websites with captivating visual elements, animations, and multimedia content. From dynamic hero banners to immersive user interfaces, Cvidia's creative solutions elevate the overall look and feel of clients' websites, leaving a lasting impression on visitors.</p>
                  <p>Cvidia ensures that clients' websites are optimized for seamless viewing across various devices and screen sizes. By implementing responsive design principles, Cvidia guarantees a consistent and engaging user experience, whether visitors are accessing the website on desktops, tablets, or smartphones.</p>
                  <p> Cvidia offers training and ongoing support to clients, empowering them to manage and update their websites independently. Whether it's providing tutorials on using the CMS or offering technical assistance, Cvidia ensures that clients have the knowledge and resources they need to succeed.
</p>
               </div>
            </div>
         </div>
      </section>
    
      <div id="vision" className="vision aos-init" data-aos="fade-up" data-aos-delay="300">
         <div className="container">
            <div className="row gy-4">
               <div className="col-lg-4 aos-init">
                  <div className="card-item">
                     <div className="row">
                        <div className="col-xl-12">
                           <div className="card-body">
                              <h4 className="card-title"> Vision</h4>
                              <p> Our vision is to be the premier platform where individuals and organizations can turn their ideas into reality, showcase their talents, and connect with opportunities.</p>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
              
               <div className="col-lg-4 aos-init">
                  <div className="card-item">
                     <div className="row">
                        <div className="col-xl-12">
                           <div className="card-body">
                              <h4 className="card-title"> Mission</h4>
                              <p>Our mission at Cvidia is to empower freelancers, businesses, and creatives by providing them with exceptional website development, VFX, and graphics solutions.</p>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
              
               <div className="col-lg-4 aos-init" data-aos="fade-up" data-aos-delay="300">
                  <div className="card-item">
                     <div className="row">
                        <div className="col-xl-12">
                           <div className="card-body">
                              <h4 className="card-title">Our Values</h4>
                              <p> Our business is driven by our excellence, focus, creativity,  integrity,collaboration, and innovation. We are an inspired diverse team, we respect and value everyone's contribution.</p>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
              
            </div>
         </div>
      </div>
  
      <section id="management" className="management light-bg aos-init" data-aos="fade-up" data-aos-delay="300">
         <div className="container">
            <div className="section-header">
               <h2>Our Team</h2>
               <p>At Cvidia, our team is the heart and soul of our organization, comprised of talented individuals who are passionate about technology, creativity, and innovation. With diverse backgrounds and expertise in web development, VFX, and graphics, our team brings a wealth of knowledge and experience to every project we undertake.</p>
            </div>
            <div className="row member d-flex align-items-center ">
               <div className="col-md-2">
                  <div className="pic">
                     <img src={manag_photo1} alt='team'/>
                  </div>
               </div>
               <div className="col-md-10">
                  <div className="member-info">
                     <h4>Aasif</h4>
                     <span>Co-Founder</span>
                     <p>Aasif is a visionary and entrepreneur in his own right. He has worked with IT and Engineering majors before. He has over 5 years of management experience with IT & Engineering majors and has significant outstanding experience and also an expert in corporate alliance.
                     </p>
                     <div className="social">
                     <Link to ="https://www.google.com"><i className="bi bi-twitter"></i></Link>                
                     <Link to ="https://www.google.com"> <i className="bi bi-linkedin"></i> </Link>
                     </div>
                  </div>
               </div>
            </div>
            <div className="row member d-flex align-items-center mt-4 ">
               <div className="col-md-2">
                  <div className="pic">
                  <img src={manag_photo1} alt='team' />
                  </div>
               </div>
               <div className="col-md-10">
                  <div className="member-info">
                     <h4>Aatif</h4>
                     <span>Graphic Designer</span>
                     <p>Aatif is a passionate graphic designer with the experience of ... years.
                     </p>
                     <div className="social">
                     <Link to ="https://www.google.com"><i className="bi bi-twitter"></i></Link>                
                     <Link to ="https://www.google.com"> <i className="bi bi-linkedin"></i> </Link>
                     </div>
                  </div>
               </div>
            </div>
            <div className="row member d-flex align-items-center mt-4">
               <div className="col-md-2">
                  <div className="pic">
                     <img src={manag_photo2} alt='team'/>
                  </div>
               </div>
               <div className="col-md-10">
                  <div className="member-info">
                     <h4>Shivani Yadav</h4>
                     <span>Web Developer</span>
                     <p>Shivani is a visionary and a web developer in her own right with the experience of 2 years.</p>
                     {/* <p> Sundar has extensive multi-functional management experience in marketing, sales, business and corporate development and holds a Bachelors degree in  Electrical & Electronic Engineering.</p> */}
                     <div className="social">
                        <Link to ="https://www.google.com"><i className="bi bi-twitter"></i></Link>                
                        <Link to ="https://www.google.com"> <i className="bi bi-linkedin" target="_blank"></i> </Link>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>
   
   </main>
   <Footer/>
    
    </>
  )
}

export default About
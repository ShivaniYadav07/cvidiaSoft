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
import t1 from '../img/team/t1.png'
import t2 from '../img/team/t2.png'
import MetaData from '../components/MetaData.js';


const About = () => {
   useEffect(() => {
      AOS.init();
      AOS.refresh();
    }, []);
  return (
    <>
     <MetaData title="Cvidia - About Us" />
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
                     <h4>Aasif Ansari</h4>
                     <span>Founder & CEO</span>
                     <p>As the founder and CEO of Cvidia, Aasif Ansari stands at the forefront of both entrepreneurship and software development. Through his leadership, Cvidia has not only become a beacon for freelancers seeking meaningful opportunities but also a platform that leverages cutting-edge technology to streamline the hiring process for businesses. Aasif's commitment to excellence in software development and his unwavering dedication to empowering freelancers have positioned Cvidia as a trailblazer in the digital marketplace. With Aasif, Cvidia continues to innovate, disrupt, and redefine the future of work in the digital age.
                     </p>
                     <div className="social">
                     <Link to ="#"><i className="bi bi-twitter"></i></Link>                
                     <Link to ="#"> <i className="bi bi-linkedin"></i> </Link>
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
                     <span>Chief Technology Officer (CTO)</span>
                     <p>Shivani Yadav, the Chief Technology Officer (CTO) of Cvidia, is a visionary leader whose expertise in technology and innovation has been instrumental in driving the company's success. As CTO, Shivani leads the company's technical strategy, overseeing the development of innovative solutions that enhance the platform's performance and user experience.</p>
                     <div className="social">
                        <Link to ="#"><i className="bi bi-twitter"></i></Link>                
                        <Link to ="#"> <i className="bi bi-linkedin" target="_blank"></i> </Link>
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
                     <h4>Ayan Ansari</h4>
                     <span>Graphic Designer</span>
                     <p>Ayan Ansari, the Chief Creative Officer (CCO) of Cvidia, is a visionary leader whose creative flair and strategic acumen have been pivotal in shaping the company's brand identity and user experience. Over the years, Ayan has cultivated a diverse skill set, ranging from graphic design and multimedia production to brand development and user experience design. As CCO, Ayan leads the company's creative strategy, ensuring that every aspect of the brand, from visual aesthetics to user interface design, resonates with the company's values and mission.
                     </p>
                     <div className="social">
                     <Link to ="#"><i className="bi bi-twitter"></i></Link>                
                     <Link to ="#"> <i className="bi bi-linkedin"></i> </Link>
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
                     <h4>Abdul Khalik</h4>
                     <span>Chief Financial Officer (CFO)</span>
                     <p>Abdul Khalik, the Chief Financial Officer (CFO) of Cvidia, is a seasoned financial strategist whose expertise in fiscal management and prudent decision-making has been instrumental in driving the company's financial success. Over the years, Mr. Abdul has honed his skills in financial planning, budgeting, and risk management, establishing himself as a trusted advisor and steward of financial resources. As CFO, Mr. Abdul Khalik oversees the company's financial operations, implementing strategies to optimize revenue, manage expenses, and mitigate risks.
                     </p>
                     <div className="social">
                     <Link to ="#"><i className="bi bi-twitter"></i></Link>                
                     <Link to ="#"> <i className="bi bi-linkedin"></i> </Link>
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
                     <h4>Tanya Sharma</h4>
                     <span>Head of Human Recources (HR)</span>
                     <p>Tanya Sharma, the Head of Human Resources (HR) at Cvidia, is a compassionate leader whose commitment to nurturing talent and fostering a positive workplace culture has been pivotal in driving the company's success. Over the years, Tanya has honed her skills in talent acquisition, employee development, and conflict resolution, establishing herself as a trusted advocate for both the company and its employees. Under Tanya's leadership, the HR team operates with integrity and empathy, fostering open communication and collaboration across the organization. With Tanya Sharma at the helm of HR, Cvidia is well-positioned to continue its trajectory of growth and innovation, building a team of passionate professionals dedicated to shaping the future of the freelance industry.</p>
                     <div className="social">
                        <Link to ="#"><i className="bi bi-twitter"></i></Link>                
                        <Link to ="#"> <i className="bi bi-linkedin" target="_blank"></i> </Link>
                     </div>
                  </div>
               </div>
            </div>
            <div className="row member d-flex align-items-center mt-4">
               <div className="col-md-2">
                  <div className="pic">
                     <img src={t2} alt='team'/>
                  </div>
               </div>
               <div className="col-md-10">
                  <div className="member-info">
                     <h4>Meharban Ali</h4>
                     <span>Human Recources (HR)</span>
                     <p>Meharban Ali, Human Resources (HR) at Cvidia, is a compassionate HR whose commitment to nurturing talent and fostering a positive workplace culture has been pivotal in driving the company's success. Over the years, Meharban  has honed his skills in talent acquisition, employee development, and conflict resolution, establishing himself as a trusted advocate for both the company and its employees.With Meharban at the helm of HR, Cvidia is well-positioned to continue its trajectory of growth and innovation.</p>
                     <div className="social">
                        <Link to ="#"><i className="bi bi-twitter"></i></Link>                
                        <Link to ="#"> <i className="bi bi-linkedin" target="_blank"></i> </Link>
                     </div>
                  </div>
               </div>
            </div>
            <div className="row member d-flex align-items-center mt-4">
               <div className="col-md-2">
                  <div className="pic">
                     <img src={t1} alt='team'/>
                  </div>
               </div>
               <div className="col-md-10">
                  <div className="member-info">
                     <h4>Pooja Tyagi</h4>
                     <span>Chief Marketing Officer (CMO)</span>
                     <p>Pooja Tyagi, the Chief Marketing Officer (CMO) of Cvidia, is a dynamic leader whose innovative marketing strategies and keen understanding of consumer behavior have been instrumental in driving the company's brand awareness and growth. With a passion for storytelling and a deep appreciation for the power of digital media, Pooja brings a wealth of experience and creativity to her role.</p>
                     <div className="social">
                        <Link to ="#"><i className="bi bi-twitter"></i></Link>                
                        <Link to ="https://www.linkedin.com/in/pooja-tyagi-1a1b51179"> <i className="bi bi-linkedin" target="_blank"></i> </Link>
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
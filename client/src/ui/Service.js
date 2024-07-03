import React from "react";
import web from "../img/service1.png";
import vr from "../img/vr1.png";
import anim from "../img/anim.jpeg";
import host from "../img/hosting.png";
import InnerHeaderBanner from "../components/InnerHeaderBanner.js";
import InnerHeader from "../components/InnerHeader.js";
import Footer from "../components/Footer.js";
import serviceHeader from '../img/services-header.jpg'
import s1 from '../img/services/s1.png'
import s2 from '../img/services/s2.png'
import s3 from '../img/services/s3.jpg'
import s4 from '../img/services/vfxbanner.svg'
import s5 from '../img/services/s5.jpg'
import s6 from '../img/services/s6.png'
import s7 from '../img/services/s4.png'
import s8 from '../img/services/s8.png'
import s9 from '../img/services/s9.png'
import s10 from '../img/services/s10.png'
import s11 from '../img/services/s11.png'
import s12 from '../img/services/s12.png'
import s13 from '../img/services/s13.png'
import s14 from '../img/services/s14.png'
import s15 from '../img/services/s15.png'
import s16 from '../img/services/s16.png'
import s17 from '../img/services/s17.jpg'

const Service = () => {
  return (
    <>
      <InnerHeader />
      <InnerHeaderBanner name={"Services"} img={serviceHeader} />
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
          </div>
        </section>

        <section className="services-list ">
          <div className="container" id="webdevelopment">
            <div className="row gy-5  align-items-center">
              <div
                className="col-lg-5 col-md-6 service-item "
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <img src={web} className="img-fluid" alt="" />
              </div>

              <div
                className="col-lg-7 col-md-6 service-item"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-laptop-fill"
                    style={{ color: "#f5cf13" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title"> Web Development </h4>
                  <p className="description">
                    In the realm of web development, Cvidia stands as a beacon of innovation and expertise. With a keen understanding of the ever-evolving digital landscape, we are committed to crafting bespoke online experiences that captivate audiences and drive business growth. Our team of seasoned developers combines technical prowess with creative flair to design and develop websites that not only look stunning but also function flawlessly across devices and platforms...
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
                <img src={vr} className="img-fluid" alt="" />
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
                <img src={anim} className="img-fluid" alt="" />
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

        <section className="services-list light-bg" id="vfx">
          <div className="container">
            <div className="row gy-5 align-items-center">
              <div
                className="col-lg-7 col-md-6 service-item"
                data-aos="fade-up"
                data-aos-delay="400"
              >
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-film"
                    style={{ color: "#1335f5" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title"> VFX </h4>
                  <p className="description">
                    As a versatile VFX team, we utilize a suite of multiple software tools to breathe life into our
                    creations. Our toolkit includes industry-standard software such as After Effects, Blender,
                    Premiere Pro, CapCut, and DaVinci Resolve.
                    In the realm of color grading, we manipulate colors using DaVinci Resolve and Premiere Pro to
                    set the mood and tone of the scenes, enhancing the visual storytelling and guiding the audience’s
                    emotional response.
                    We also work with sound design in After Effects and Premiere Pro, carefully crafting sounds to
                    complement the visuals and add depth to the scenes.
                    Furthermore, we incorporate 3D elements into our projects using Blender to make the content
                    more engaging. These elements, whether they’re characters, objects, or environments, add a new
                    dimension to the scenes.

                  </p>
                </div>
              </div>

              <div
                className="col-lg-5 col-md-6 service-item order-first order-sm-last"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <img src={s4} className="img-fluid" alt="" />
              </div>
            </div>
          </div>
        </section>


        <section className="services-list ">
          <div className="container" id="appdevelopment">
            <div className="row gy-5  align-items-center">
              <div
                className="col-lg-5 col-md-6 service-item "
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <img src={s1} className="img-fluid" alt="" />
              </div>

              <div
                className="col-lg-7 col-md-6 service-item"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-app"
                    style={{ color: "#f5cf13" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title"> Application Development </h4>
                  <p className="description">
                    With a team of seasoned developers proficient in a myriad of technologies and frameworks, we bring years of experience to the table. Whether it's iOS, Android, or cross-platform development, we have the skills to deliver top-notch solutions tailored to your specific requirements.We understand the importance of captivating design and seamless user experience. Our UI/UX designers work hand-in-hand with developers to ensure your app not only looks stunning but also delights users with intuitive navigation and interaction.
                  </p>
                  <p className="description">
                    Our dedication to quality extends beyond just code. Rigorous testing and QA procedures are integrated into our workflow to identify and resolve issues early, ensuring your app launches bug-free and performs flawlessly across devices and platforms...
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="services-list light-bg" id="softwaredevelopment">
          <div className="container">
            <div className="row gy-5 align-items-center">
              <div
                className="col-lg-7 col-md-6 service-item"
                data-aos="fade-up"
                data-aos-delay="400"
              >
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-file-code"
                    style={{ color: "#1335f5" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title"> Software Devlopment </h4>
                  <p className="description">
                    In a digital age where innovation drives success, having bespoke software solutions can be the key differentiator for your business. At Cvidia, we specialize in crafting tailored software solutions that align perfectly with your unique needs and objectives.With a team of seasoned developers proficient in a wide range of programming languages, frameworks, and platforms, we have the expertise to tackle projects of any size or complexity. From front-end development to back-end integration, we have you covered...
                  </p>
                </div>
              </div>

              <div
                className="col-lg-5 col-md-6 service-item order-first order-sm-last"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <img src={s2} className="img-fluid" alt="" />
              </div>
            </div>
          </div>
        </section>

        <section className="services-list ">
          <div className="container" id="seo">
            <div className="row gy-5  align-items-center">
              <div
                className="col-lg-5 col-md-6 service-item "
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <img src={s3} className="img-fluid" alt="" />
              </div>

              <div
                className="col-lg-7 col-md-6 service-item"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-search-heart-fill"
                    style={{ color: "#f5cf13" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title"> SEO </h4>
                  <p className="description">
                    In today's digital landscape, having a strong online presence is crucial for the success of any business. Search Engine Optimization (SEO) plays a pivotal role in ensuring your website ranks high on search engine results pages (SERPs), driving organic traffic and increasing visibility. At Cvidia, we specialize in providing comprehensive SEO services to help businesses like yours dominate the digital space.
                  </p>
                  <p className="description">
                    We understand that every business is unique, which is why we develop customized SEO strategies tailored to your specific goals, industry, and target audience. Whether you're looking to increase website traffic, generate leads, or boost sales, we have the expertise to deliver measurable results...
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="services-list light-bg" id="motiongraphics">
          <div className="container" >
            <div className="row gy-5  align-items-center">


              <div
                className="col-lg-7 col-md-6 service-item"
                data-aos="fade-up"
                data-aos-delay="400"
              >
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-align-center"
                    style={{ color: "#f5cf13" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title"> Motion Graphics </h4>
                  <p className="description">
                    In today's visually-driven world, captivating your audience's attention is essential to conveying your message effectively. Motion graphics offer a dynamic and engaging way to communicate ideas, tell stories, and showcase products or services. At Cvidia, we specialize in creating stunning motion graphics that bring your vision to life and leave a lasting impression.
                  </p>
                  <p className="description">
                    Our team of talented designers and animators are masters at pushing the boundaries of creativity and innovation. Whether you need eye-catching title sequences, animated logos, explainer videos, or promotional animations, we have the expertise to deliver visually striking motion graphics that captivate your audience and leave a lasting impression...
                  </p>
                </div>
              </div>
              <div
                className="col-lg-5 col-md-6 service-item "
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <img src={s5} className="img-fluid" alt="" />
              </div>
            </div>
          </div>
        </section>
        <section className="services-list" >
          <div className="container" id="databasemanagement">
            <div className="row gy-5 align-items-center">
              <div
                className="col-lg-5 col-md-6 service-item "
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <img src={s6} className="img-fluid" alt="" />
              </div>
              <div
                className="col-lg-7 col-md-6 service-item"
                data-aos="fade-up"
                data-aos-delay="400"
              >
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-database-add"
                    style={{ color: "#1335f5" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title"> Database Management </h4>
                  <p className="description">
                    In today's data-driven world, managing and leveraging your organization's data effectively is paramount to success. At Cvidia, we specialize in providing comprehensive database management services to help businesses streamline their data infrastructure, improve efficiency, and unlock valuable insights. With a team of experienced database administrators proficient in a wide range of database platforms and technologies, we have the expertise to handle projects of any size or complexity. Whether you're using relational databases like MySQL, PostgreSQL, or SQL Server, or NoSQL databases like MongoDB or Cassandra, we have you covered...


                  </p>
                </div>
              </div>


            </div>
          </div>
        </section>
        <section className="services-list light-bg" id="consultancy">
          <div className="container" >
            <div className="row gy-5  align-items-center">


              <div
                className="col-lg-7 col-md-6 service-item"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-people-fill"
                    style={{ color: "#f5cf13" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title"> Consultancy </h4>
                  <p className="description">
                    In an ever-evolving business landscape, navigating challenges and seizing opportunities requires strategic insight and expertise. At Cvidia, we offer comprehensive consultancy services to help businesses thrive, innovate, and achieve sustainable growth.With a diverse team of seasoned consultants spanning various industries and disciplines, we bring a wealth of knowledge and experience to the table. Whether you're in technology, healthcare, finance, manufacturing, or any other sector, we have the expertise to provide tailored solutions that drive results.
                  </p>
                  <p className="description">
                    Whether you're a startup looking to scale, an established enterprise seeking innovation, or a nonprofit organization aiming to maximize impact, our consultancy services can help you unlock your full potential and achieve your goals.

                    Contact us today to schedule a consultation and discover how our expertise can drive positive change and propel your business forward...
                  </p>
                </div>
              </div>
              <div
                className="col-lg-5 col-md-6 service-item "
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <img src={s7} className="img-fluid" alt="" />
              </div>
            </div>
          </div>
        </section>
        <section className="services-list">
          <div className="container" id="hosting">
            <div className="row gy-5 align-items-center">
            <div
                  className="col-lg-5 col-md-6 service-item"
                  data-aos="fade-up"
                  data-aos-delay="100"
                >
                  <img src={host} className="img-fluid" alt="" />
                </div>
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


            </div>
          </div>
        </section>
        <section className="services-list light-bg" id="cloudservices">
          <div className="container">
            <div className="row gy-5 align-items-center">
              <div
                className="col-lg-7 col-md-6 service-item"
                data-aos="fade-up"
                data-aos-delay="400"
              >
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-cloud"
                    style={{ color: "#1335f5" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title"> Cloud Services </h4>
                  <p className="description">
                    In today's digital age, harnessing the power of the cloud is essential for businesses to stay competitive and agile. At Cvidia, we specialize in providing innovative cloud solutions that empower organizations to streamline operations, drive innovation, and accelerate growth.Whether you're looking to migrate to the cloud, optimize existing cloud infrastructure, or develop cloud-native applications, we offer a comprehensive range of cloud services tailored to your specific requirements. From public, private, and hybrid cloud solutions to Infrastructure as a Service (IaaS), Platform as a Service (PaaS), and Software as a Service (SaaS), we have the expertise to meet your needs...
                  </p>
                </div>
              </div>

              <div
                className="col-lg-5 col-md-6 service-item order-first order-sm-last"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <img src={s8} className="img-fluid" alt="" />
              </div>
            </div>
          </div>
        </section>
        <section className="services-list ">
          <div className="container" id="networksecurity">
            <div className="row gy-5  align-items-center">
              <div
                className="col-lg-5 col-md-6 service-item "
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <img src={s9} className="img-fluid" alt="" />
              </div>

              <div
                className="col-lg-7 col-md-6 service-item"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-reception-4"
                    style={{ color: "#f5cf13" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title"> Network Security </h4>
                  <p className="description">
                    In an increasingly interconnected world, safeguarding your network against cyber threats is paramount to protecting your business and maintaining customer trust. At Cvidia, we specialize in providing comprehensive network security solutions that help organizations mitigate risks, detect threats, and ensure the integrity and confidentiality of their data.
                  </p>
                  <p className="description">
                    Our network security solutions are designed to proactively identify and mitigate potential threats before they can cause harm. From intrusion detection and prevention systems (IDPS) to advanced threat intelligence and behavioral analytics, we employ cutting-edge technologies and methodologies to keep your network secure 24/7...
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="services-list light-bg" id="databasemanagement">
          <div className="container">
            <div className="row gy-5 align-items-center">
              <div
                className="col-lg-7 col-md-6 service-item"
                data-aos="fade-up"
                data-aos-delay="400"
              >
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-database-add"
                    style={{ color: "#1335f5" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title"> Database Management </h4>
                  <p className="description">
                    In today's data-driven world, managing and leveraging your organization's data effectively is paramount to success. At Cvidia, we specialize in providing comprehensive database management services to help businesses streamline their data infrastructure, improve efficiency, and unlock valuable insights. With a team of experienced database administrators proficient in a wide range of database platforms and technologies, we have the expertise to handle projects of any size or complexity. Whether you're using relational databases like MySQL, PostgreSQL, or SQL Server, or NoSQL databases like MongoDB or Cassandra, we have you covered...


                  </p>
                </div>
              </div>

              <div
                className="col-lg-5 col-md-6 service-item order-first order-sm-last"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <img src={s6} className="img-fluid" alt="" />
              </div>
            </div>
          </div>
        </section>
        <section className="services-list " >
          <div className="container" id="emailservices">
            <div className="row gy-5 align-items-center">
            <div
                className="col-lg-5 col-md-6 service-item"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <img src={s10} className="img-fluid" alt="" />
              </div>
              <div
                className="col-lg-7 col-md-6 service-item"
                data-aos="fade-up"
                data-aos-delay="400"
              >
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-envelope-check-fill"
                    style={{ color: "#1335f5" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title"> Emai Services </h4>
                  <p className="description">
                    In today's digital age, email remains one of the most reliable and efficient means of communication for businesses and individuals. At Cvidia, we offer professional email services designed to meet the diverse needs of our clients. We understand that every business has unique requirements when it comes to email. Whether you're a small business, a startup, or a large corporation, we offer customized email solutions tailored to your specific needs and budget. From basic email hosting to advanced email services with collaboration tools, security features, and more, we have the expertise to meet your needs...
                  </p>
                </div>
              </div>

             
            </div>
          </div>
        </section>
        <section className="services-list bg-light " id="remotesupport">
          <div className="container" >
            <div className="row gy-5  align-items-center">
             

              <div
                className="col-lg-7 col-md-6 service-item"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-file-minus"
                    style={{ color: "#f5cf13" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title"> Remote Support </h4>
                  <p className="description">
                    In today's digital world, technical issues can arise at any time, disrupting productivity and causing frustration. At Cvidia we offer efficient and reliable remote support services to address your IT challenges quickly and effectively, no matter where you are.With our remote support services, help is just a click away. Our team of skilled technicians is available to assist you remotely, promptly addressing your technical issues and minimizing downtime.
                  </p>
                  <p className="description">
                    From software troubleshooting and hardware diagnostics to system optimization and network configuration, our remote support services cover a wide range of technical issues. Whether you're experiencing slow performance, software glitches, or connectivity issues, we have the expertise to resolve them quickly and efficiently...
                  </p>
                </div>
              </div>
              <div
                className="col-lg-5 col-md-6 service-item "
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <img src={s11} className="img-fluid" alt="" />
              </div>
            </div>
          </div>
        </section>
        <section className="services-list" >
          <div className="container" id="analytics">
            <div className="row gy-5 align-items-center">
            <div
                className="col-lg-5 col-md-6 service-item "
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <img src={s12} className="img-fluid" alt="" />
              </div>
              <div
                className="col-lg-7 col-md-6 service-item"
                data-aos="fade-up"
                data-aos-delay="400"
              >
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-bar-chart-fill"
                    style={{ color: "#1335f5" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title"> Analytics </h4>
                  <p className="description">
                    At Cvidia, we specialize in providing advanced analytics services to help businesses harness the full potential of their data and make data-driven decisions that drive growth and innovation.Our team of data scientists and analysts are experts in extracting meaningful insights from complex datasets. Whether you're looking to understand customer behavior, optimize operations, or identify market trends, we have the expertise to analyze your data and provide actionable insights that drive results...
                  </p>
                </div>
              </div>

             
            </div>
          </div>
        </section>
        <section className="services-list light-bg " id="iot">
          <div className="container" >
            <div className="row gy-5  align-items-center">
             

              <div
                className="col-lg-7 col-md-6 service-item"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-router"
                    style={{ color: "#f5cf13" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title"> Internet of Things(IoT) </h4>
                  <p className="description">
                    In an increasingly interconnected world, the Internet of Things (IoT) is reshaping the way we live, work, and interact with technology. At Cvidia, we specialize in providing innovative IoT solutions that unlock new opportunities for businesses and individuals alike. From concept development to implementation and maintenance, we offer end-to-end IoT solutions tailored to your specific requirements. Whether you're looking to enhance operational efficiency, improve customer experiences, or drive innovation, we have the expertise to bring your IoT vision to life.
                  </p>
                  <p className="description">
                    IoT generates vast amounts of data that hold valuable insights waiting to be discovered. We help businesses harness the power of data analytics and machine learning to derive actionable insights from IoT-generated data. Whether it's predictive maintenance, asset tracking, or demand forecasting, our analytics solutions enable you to make informed decisions and drive business growth...
                  </p>
                </div>
              </div>
              <div
                className="col-lg-5 col-md-6 service-item "
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <img src={s13} className="img-fluid" alt="" />
              </div>
            </div>
          </div>
        </section>
        <section className="services-list" >
          <div className="container" id="3dmodeling">
            <div className="row gy-5 align-items-center">
            <div
                className="col-lg-5 col-md-6 service-item"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <img src={s14} className="img-fluid" alt="" />
              </div>
              <div
                className="col-lg-7 col-md-6 service-item"
                data-aos="fade-up"
                data-aos-delay="400"
              >
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-badge-3d-fill"
                    style={{ color: "#1335f5" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title"> 3d modeling and environment designing </h4>
                  <p className="description">
                    Our team specializes in 3D modeling and environment designing, creating intricate and
                    immersive digital worlds. We use a variety of software tools including Blender, Houdini, Cinema
                    4D, and EmberGen to bring our visions to life.
                    In the realm of 3D modeling, we use Blender and Cinema 4D to create detailed and realistic
                    models. These models range from simple objects to complex characters, each meticulously
                    crafted to ensure they ft seamlessly into our environments.

                  </p>
                </div>
              </div>

             
            </div>
          </div>
        </section>
        <section className="services-list light-bg" id="videoediting">
          <div className="container" >
            <div className="row gy-5  align-items-center">
             

              <div
                className="col-lg-7 col-md-6 service-item"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-camera-video-fill"
                    style={{ color: "#f5cf13" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title"> Video Editing </h4>
                  <p className="description">
                    Our team excels in social media content creation, crafting engaging and dynamic content for
                    platforms such as YouTube, TikTok, Instagram, and more. We specialize in creating motion
                    graphics that bring our content to life, capturing the attention of viewers and enhancing user
                    engagement.
                    We understand the unique requirements of each social media platform and tailor our content to
                    suit these needs. From short, catchy videos for TikTok to longer, more detailed content for
                    YouTube, we adapt our approach based on the platform and the target audience.
                  </p>
                  <p className="description">
                    Our motion graphics are designed to be eye-catching and engaging, adding a dynamic element to
                    our content. These graphics can range from basic animations to advanced 3D effects, depending
                    on the client’s needs...
                  </p>
                </div>
              </div>
              <div
                className="col-lg-5 col-md-6 service-item "
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <img src={s15} className="img-fluid" alt="" />
              </div>
            </div>
          </div>
        </section>
        <section className="services-list" >
          <div className="container" id="photoediting">
            <div className="row gy-5 align-items-center">
            <div
                className="col-lg-5 col-md-6 service-item order-first order-sm-last"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <img src={s16} className="img-fluid" alt="" />
              </div>
              <div
                className="col-lg-7 col-md-6 service-item"
                data-aos="fade-up"
                data-aos-delay="400"
              >
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-file-earmark-image-fill"
                    style={{ color: "#1335f5" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title"> Photo Editing </h4>
                  <p className="description">
                    Our team is profcient in photo editing, utilizing a range of software tools including Photoshop,
                    PicsArt, and Adobe Lightroom. We leverage these tools to enhance photos, correct
                    imperfections, and bring our creative visions to life.
                    With Photoshop, we perform advanced edits, manipulate images, and create stunning visual
                    effects. PicsArt allows us to add artistic touches and playful elements, while Adobe Lightroom is
                    used for color correction, exposure adjustment, and other essential edits...
                  </p>
                </div>
              </div>

            
            </div>
          </div>
        </section>
        <section className="services-list light-bg"  id="wordpress">
          <div className="container">
            <div className="row gy-5  align-items-center">
             

              <div
                className="col-lg-7 col-md-6 service-item"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <div className="icon flex-shrink-0">
                  <i
                    className="bi bi-wordpress"
                    style={{ color: "#f5cf13" }}
                  ></i>
                </div>
                <div>
                  <h4 className="title"> Wordpress </h4>
                  <p className="description">
                    Looking to build your online presence with a stunning website that captivates your audience? Look no further! Cvidia specializes in WordPress services tailored to meet your unique needs. Whether you're a small business, entrepreneur, or creative professional, we're here to bring your vision to life. With our expertise in WordPress customization, responsive design, and seamless functionality, we ensure that your website not only looks exceptional but also performs effortlessly across all devices...
                  </p>

                </div>
              </div>
              <div
                className="col-lg-5 col-md-6 service-item "
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <img src={s17} className="img-fluid" alt="" />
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

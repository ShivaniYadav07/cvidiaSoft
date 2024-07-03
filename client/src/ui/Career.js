import React from "react";
import career from "../img/careers_banner.png";
import careerHeader from "../img/careers.jpg";
import InnerHeaderBanner from "../components/InnerHeaderBanner.js";
import InnerHeader from "../components/InnerHeader.js";
import Footer from "../components/Footer.js";
import MetaData from "../components/MetaData.js";

const Career = () => {
  return (
    <>
     <MetaData title="Cvidia - Careers" />
      <InnerHeader />
      <InnerHeaderBanner name={"Careers"} img={careerHeader} 
      
      />

      <main id="main">
        <section id="blog" className="blog">
          <div className="container" data-aos="fade-up">
            <div className="section-header">
              <h2>
              Join Our Team: Explore Career Opportunities at Cvidia, Inviting you to build a great future with us
              </h2>
            </div>

            <div className="row gy-4 blog-details">
              <div className="col-lg-6">
                <img
                  src={career}
                  className="img-fluid"
                  alt="Do what you LOVE, Inviting you to build a great future with us"
                  title="Do what you LOVE, Inviting you to build a great future with us"
                />
              </div>
              <div className="col-lg-6">
                <p>
                  At Cvidia, we're always on the lookout for talented individuals who are passionate about technology, creativity, and making a difference in the digital world. Whether you're an experienced professional or just starting your career, we offer a dynamic and supportive work environment where you can thrive and grow.
                </p>
                <p>
                  Innovative Projects: Join a team that's at the forefront of web development, VFX, and graphics, working on exciting projects that push the boundaries of creativity and technology.
</p>
<p>


                  Collaborative Culture: At Cvidia, we believe in the power of teamwork and collaboration. You'll have the opportunity to work with talented individuals from diverse backgrounds, sharing ideas, and learning from each other.
                  </p>
                  <p>

                 
                  Professional Growth: We're committed to helping our team members reach their full potential. Whether it's through mentorship, training programs, or opportunities for advancement, we'll support you every step of the way in your career journey.
                  </p>
                  <p>
                  Impactful Work: At Cvidia, your work will have a real impact. Whether you're designing a website for a small business or creating visual effects for a blockbuster film, you'll be part of projects that make a difference and leave a lasting impression.
                </p>
                <div className="content">
                  <blockquote>
                    <p> Please send your resumes to <a href="mailto:info@cvidia.com"> info@cvidia.com
                      </a>
                    </p>
                  </blockquote>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};
export default Career;

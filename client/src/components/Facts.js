import React from 'react'

const Facts = () => {
  return (
    <>
      <section id="facts" className="facts">
        <div className="container" data-aos="fade-up">
          <div className="row justify-content-center">
            <div className="col-lg-12 text-center">
              <div className="section-header">
                <h2 className="text-white">Our Footprints</h2>
                <p>Delivering service excellence to over 50+ happy customers across India, we pride ourselves on
                the quality and reliability of our digital solutions.</p>
              </div>
              <div className="row counters">
                <div className="col-lg-4 col-6 text-center">
                  <span  className="purecounter">India</span>
                  <h3> 50 + </h3>
                  <p> Client Served </p>
                </div>
                <div className="col-lg-4 col-6 text-center">
                  <span className="purecounter">50 +</span>
                  <h3> Projects </h3>
                  <p>Completed</p>
                </div>
                <div className="col-lg-4 col-6 text-center">
                  <span  className="purecounter">Multiple</span>
                  <h3> Freelance</h3>
                  <p>Onboarded </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Facts
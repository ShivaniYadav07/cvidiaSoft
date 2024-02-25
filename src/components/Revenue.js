import React from 'react'
import { Link } from 'react-router-dom'

import dashboard from '../img/revenue-dashboard.jpg'

const Revenue = () => {
  return (
    <>
        <section id="features" className="features">
        <div className="details">
          <div className="container" data-aos="fade-up" data-aos-delay="300">
            <div className="row">
              <div className="col-md-7">
                <h4>Drive revenue and optimise your Business</h4>
                <p>In the ever-evolving landscape of technology, our company has flourished, generating a robust revenue of $5 million in the last fiscal year. Our diversified portfolio, combining website development and 3D VR services, has proven successful, with a 20% increase in revenue compared to the previous year.</p>
                <p>This growth is attributed to our commitment to innovation, client satisfaction, and a forward-thinking approach in meeting the demands of the digital era.</p>
                <p> As we continue to expand our client base and push the boundaries of creativity, we anticipate further revenue growth in the coming years, solidifying our position as a leader in the dynamic realms of virtual dreams and web excellence. </p>
                <Link to="/about" className="btn-get-started">Read More</Link>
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
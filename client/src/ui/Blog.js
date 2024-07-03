import React from 'react'
import Footer from '../components/Footer.js';
import InnerHeaderBanner from '../components/InnerHeaderBanner.js';
import InnerHeader from '../components/InnerHeader.js';
import Blog_Img from "../img/blog.jpg"
import MetaData from '../components/MetaData.js';
const Blog = () => {
  return (
<>
<MetaData title="Cvidia - Blog" />
<InnerHeader />
   <InnerHeaderBanner name={"Blog"} img={Blog_Img} />
<div id='main'>
    <section>
        <div className='blog' id='blog'>
        <div className="container" data-aos="fade-up">
        <div className="section-header">
    <h2>Blogs will Coming Soon...</h2>

        </div>
        </div>
        </div>
    </section>
</div>

   <Footer/>
</>
  )
}

export default Blog
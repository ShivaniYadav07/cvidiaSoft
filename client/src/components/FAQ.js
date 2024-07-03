import React from 'react'
import Faq from 'react-faq-component';
import { HashLink } from 'react-router-hash-link';

const data = {
    title: "FAQ",
    rows: [
        {
            title: "What we provide?",
            content: "We provide comprehensive IT services, custom web development, VFX, software development, and custom graphic design to help your business thrive in the digital world."
          },
      {
        title: "What are IT services and how do they help my business?",
        content: "IT services include things like managing your computer networks, storing data, and keeping your systems secure. They help your business run smoothly and safely."
      },
      {
        title: " How is custom web development different from using website templates?",
        content: " Custom web development creates a unique website just for your business, while templates are pre-made designs that may not fit your specific needs. Custom sites offer better performance and flexibility."
      },
      {
        title: "What is VFX and why is it used in media?",
        content: "VFX, or visual effects, are digital enhancements used in movies, games, and ads to create stunning visuals. They make the content more engaging and realistic."
      },
      {
        title: "What are the main steps in software development?",
        content: "Software development includes planning, designing, coding, testing, and launching the software. Each step ensures the software works well and meets your needs."
      },
      {
        title: "How can custom graphic design help my brand?",
        content: "Custom graphic design creates unique visuals that represent your brand’s identity, making it stand out and look professional"
      },
      {
        title: "Can IT services improve my business’s security?",
        content: "Yes, IT services include cybersecurity measures that protect your business from online threats, keeping your data safe."
      },
      {
        title: "How can VFX enhance my marketing campaigns?",
        content: "VFX can add exciting visuals to your marketing materials, making them more attractive and engaging for your audience."
      },
      {
        title: "Why choose custom web development over pre-built solutions?",
        content: "Custom web development provides a website tailored to your business needs, offering better performance and room for growth."
      },
      {
        title: "How does software development make my business more efficient?",
        content: "Good software development creates tools that help automate tasks and streamline processes, making your business run more efficiently."
      },
      {
        title: "What is the role of custom graphic design in digital marketing?",
        content: "Custom graphic design makes your digital marketing content more visually appealing and consistent, helping to attract and retain customers."
      },
    ]
  }
const FAQ = () => {
  return (
    <div className="faq-wrapper">
    <Faq data={data}/>
    <div className="text-end">
                    <HashLink smooth to="/blogs/#main" className="stretched-link primary-btn btn">
                    view more{" "}
                    </HashLink>
                  </div>
  </div>
  )
}

export default FAQ

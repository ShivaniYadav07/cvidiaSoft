import React, { useState } from 'react';
import InnerHeaderBanner from '../components/InnerHeaderBanner.js';
import InnerHeader from '../components/InnerHeader.js';
import Footer from '../components/Footer.js';
import contactHeader from '../img/contact-header.jpg';
import axios from 'axios';
import MetaData from '../components/MetaData.js';

const Contact = () => {

  const [username, setUsername] = useState();
  const [email, setEmail] = useState();
  const [subject, setSubject] = useState();
  const [message, setMessage] = useState();
  const [successMessage, setSuccessMessage] = useState('');

  const [inputFields, setInputFields] = useState({
    username: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  // const usernameRef = React.createRef();
  // const emailRef = React.createRef();
  // const subjectRef = React.createRef();
  // const messageRef = React.createRef();

  const validateValues = (inputValues) => {
    let errors = {};

    if (inputValues.username.length < 3) {
      errors.username = 'Username should be at least 3 characters long';
    }
    if (inputValues.email.length < 5) {
      errors.email = 'Enter valid email id';
    }
    if (inputValues.subject.length < 5) {
      errors.subject = 'Subject should be at least 5 characters long';
    }
    if (inputValues.message.length < 10) {
      errors.message = 'Message should be at least 10 characters long';
    }

    return errors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setInputFields((prevInputFields) => ({
      ...prevInputFields,
      [name]: value,
    }));
  };

  const sendMail = (event) => {
    event.preventDefault();
    const errors = validateValues(inputFields);
    setErrors(errors);
    setSubmitting(true);
    axios
      .post("http://localhost:5000/sendemail", {
        username,
        email,
        subject,
        message,
      })
      .then(() => {
        setUsername('');
        setEmail('');
        setSubject('');
        setMessage('');
        setSubmitting(true);
        setSuccessMessage('Successfully submitted ✓');
                setTimeout(() => {
                    setSuccessMessage('');
                }, 3000);

        //success
        console.log("success");
      })
      .catch(() => {
        console.log("failure");
      });
  };
  


  // const { username, email, subject, message } = inputFields;

  return (
    <>
    <MetaData title="Cvidia - Contact" />
      <InnerHeader />
      <InnerHeaderBanner name={'Contact Us'} img={contactHeader} />
      <main id="main">
        <section id="contact" className="contact">
          <div className="container position-relative" data-aos="fade-up">
            <div className="section-header">
              <h2> Lets have a TALK </h2>
            </div>

            <div className="row gy-4 d-flex justify-content-end">
              <div className="col-lg-5" data-aos="fade-up" data-aos-delay="100">
                <div className="info-item d-flex">
                  <i className="bi bi-geo-alt flex-shrink-0"></i>
                  <div>
                    <h4>Location:</h4>
                    <h5>India:</h5>
                    <p>
                    Office No. 44, Ground Floor, <br/> Aithal buzurg <br />Laksar, Haridwar, Uttarakhand - 247663.
                    </p>
                  </div>
                </div>

                <div className="info-item d-flex">
                  <i className="bi bi-envelope flex-shrink-0"></i>
                  <div>
                    <h4>Email:</h4>
                    <p>
                      <a href="mailto:info@cvidia.com">info@cvidia.com</a>
                    </p>
                  </div>
                </div>

                <div className="info-item d-flex">
                  <i className="bi bi-phone flex-shrink-0"></i>
                  <div>
                    <h4>Call:</h4>
                    <p><a href="tel:+918126537626">+91 8126537626</a></p>
                  </div>
                </div>
              </div>

              <div className="col-lg-6" data-aos="fade-up" data-aos-delay="250">
                <form className="php-email-form" onSubmit={sendMail}>
                  <div className="row">
                    <div className="col-md-6 form-group">
                      <input
                        // ref={usernameRef}
                        onChange={(e) => {
                          setUsername(e.target.value);
                          handleChange(e);
                      }}
                        
                        value={username}
                        type="text"
                        name="username"
                        className="form-control"
                        placeholder="Your Name"

                        style={{
                          border: errors.username ? '1px solid red' : null,
                        }}
                      />
                      {errors.username ? (
                        <small className="error">Username should be at least 3 characters long</small>
                      ) : null}
                    </div>
                    <div className="col-md-6 form-group mt-3 mt-md-0">
                      <input
                        // ref={emailRef}
                        onChange={(e) => {setEmail(e.target.value);
                           handleChange(e);}}
                        value={email}
                        type="email"
                        className="form-control"
                        name="email"
                        placeholder="E-mail"
                        style={{
                          border: errors.email ? '1px solid red' : null,
                        }}
                      />
                      {errors.email ? <small className="error">Enter valid email id</small> : null}
                    </div>
                  </div>
                  <div className="form-group mt-3">
                    <input
                      // ref={subjectRef}
                      onChange={(e) => {setSubject(e.target.value);
                        handleChange(e);
                      }}
                      value={subject}
                      type="text"
                      className="form-control"
                      name="subject"
                      placeholder="Subject"
                      style={{ border: errors.message ? '1px solid red' : null }}
                    />
                    {errors.subject ? (
                      <small className="error">Subject should be at least 5 characters long</small>
                    ) : null}
                  </div>
                  <div className="form-group mt-3">
                    <textarea
                      // ref={messageRef}
                      onChange={(e) => {setMessage(e.target.value);
                        handleChange(e);
                      }}
                      value={message}
                      className="form-control"
                      name="message"
                      rows="5"
                      placeholder="Message"
                      style={{
                        border: errors.message ? '1px solid red' : null,
                      }}
                    ></textarea>
                    {errors.message ? (
                      <small className="error">Message should be at least 10 characters long</small>
                    ) : null}
                  </div>

                  <p className="text-center">
                    {successMessage && Object.keys(errors).length === 0 && submitting ? (
                      <div className="alert alert-success p-2">Successfully submitted ✓</div>
                    ) : null}
                  </p>

                  <div className="text-center">
                    <button className="btn btn-primary" type="submit">
                    {submitting ? "Submitting..." : "Send message"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Contact;

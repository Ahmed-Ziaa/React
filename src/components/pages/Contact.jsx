import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <section className="contact-section">
      <div className="container">

        <div className="row justify-content-center align-items-center g-5">

          {/* Left Side */}
          <div className="col-lg-5">
            <div className="contact-info">

              <h5 className="small-title">GET IN TOUCH</h5>

              <h1 className="main-title">
                Let’s Talk <span>With Us</span>
              </h1>

              <p className="info-text">
                Have questions or ideas? Fill out the form and our team
                will contact you soon.
              </p>

              <div className="info-box">
                <i className="bi bi-envelope-fill"></i>
                <span>support@gmail.com</span>
              </div>

              <div className="info-box">
                <i className="bi bi-telephone-fill"></i>
                <span>+92 300 1234567</span>
              </div>

              <div className="info-box">
                <i className="bi bi-geo-alt-fill"></i>
                <span>Jamshoro, Sindh Pakistan</span>
              </div>

            </div>
          </div>

          {/* Right Side Form */}
          <div className="col-lg-7">
            <div className="glass-card">

              <h2 className="form-title">Contact Us</h2>

              <form>

                <div className="row">

                  <div className="col-md-6 mb-4">
                    <input
                      type="text"
                      className="custom-input"
                      placeholder="Your Name"
                    />
                  </div>

                  <div className="col-md-6 mb-4">
                    <input
                      type="email"
                      className="custom-input"
                      placeholder="Your Email"
                    />
                  </div>

                </div>

                <div className="mb-4">
                  <input
                    type="text"
                    className="custom-input"
                    placeholder="Subject"
                  />
                </div>

                <div className="mb-4">
                  <textarea
                    rows="5"
                    className="custom-input"
                    placeholder="Write Your Message..."
                  ></textarea>
                </div>

                <button className="send-btn">
                  Send Message
                </button>

              </form>

            </div>
          </div>

        </div>

        {/* Map */}
<div className="map-wrapper mt-5">
  <iframe
    title="Google Map"
    src="https://maps.google.com/maps?q=Jamshoro%20Sindh%20Pakistan&t=&z=13&ie=UTF8&iwloc=&output=embed"
    width="100%"
    height="100%"
    style={{ border: 0 }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
</div>
      </div>
    </section>
  );
};

export default Contact;
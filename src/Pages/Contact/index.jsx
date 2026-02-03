import { useRef } from "react";
// import emailjs from "emailjs-com";
import emailjs from "@emailjs/browser";
import "./contact.css";
const Contact = () => {
  const formRef = useRef();
  const sendEmail = (e) => {
    e.preventDefault();
    emailjs
      .sendForm(
        "service_o6r7k0o",     
        "template_xtas2vb",   
        formRef.current,
        "f5EN5Bu2PHHJqgaBx"      
      )
      .then(
        () => {
          alert("Message sent successfully ✅");
          formRef.current.reset();
        },
        () => {
          alert("Something went wrong ❌");
        }
      );
  };
  return (
    <section className="contact-section">
      <h1 className="contact-title">Get In Touch</h1>
      <p className="contact-subtitle">
        Feel free to reach out for projects, collaborations, or opportunities.
      </p>
      <div className="contact-wrapper">
        {/* LEFT SIDE */}
        <div className="contact-info">
          <h3>Contact Information</h3>
          <p><strong>Email:</strong> ibtisamsalmanseo@gmail.com</p>
          <p><strong>Location:</strong> Pakistan</p>
          <div className="social-links">
            <a href="https://www.linkedin.com/in/muhammad-ibtisam-salman-617100362" target="_blank" rel="noreferrer"><strong>LinkedIn</strong></a>
          </div>
        </div>
        {/* RIGHT SIDE */}
        <form ref={formRef} className="contact-form" onSubmit={sendEmail}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            required
          ></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
};

export default Contact;

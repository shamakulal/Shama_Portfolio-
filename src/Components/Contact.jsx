import React from "react";
import "./Contact.css";
import msg_icon from "../assets/msg_icon.png";
import mail_icon from "../assets/mail_icon.png";
import phone_icon from "../assets/phone_icon.png";
import location_icon from "../assets/location_icon.png";
import linkin_icon from "../assets/linkedin_icon.png";
import github_icon from "../assets/github_icon.png";
const Contact = () => {
  //web3form---->https://web3forms.com/features

  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "6148c9a3-d6e1-4f71-9f1e-574447805d69");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <section id="contact">
      <h3 className="cont">Contact Me</h3>
      <div className="contact">
        <div className="contact-col">
          <h3>
            Get in Touch <img src={msg_icon} alt="msg_icon" />{" "}
          </h3>
          <p>
            Feel free to reach out through any of the following channels, and
            I'll get back to you as soon as possible.
          </p>
          <ul>
            <li>
              {" "}
              <img src={mail_icon} alt="" />
              Shamakulal10@gmail.com
            </li>
            <li>
              <img src={phone_icon} alt="" />
              +91 - 7411297973
            </li>

            <li>
              <a
                href="https://www.linkedin.com/in/shama-kulal-161807205/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <img src={linkin_icon} alt="LinkedIn" /> LinkedIn
              </a>
            </li>

            <li>
              <a
                href="https://github.com/shamakulal"
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <img src={github_icon} alt="GitHub" /> GitHub
              </a>
            </li>

            <li>
              <img src={location_icon} alt="" /> Karnataka, India
            </li>
          </ul>
        </div>
        <div className="contact-col">
          <form onSubmit={onSubmit}>
            <label> Name</label>
            <input type="text" name="name" placeholder="Enter name" required />
            <label> Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter mobile number"
              required
            />

            <label> Write your message here </label>
            <textarea
              name="message"
              rows="6"
              placeholder="message"
              required
            ></textarea>
            <button type="submit" className="btn dark-btn">
              {" "}
              Submit{" "}
            </button>
          </form>
          <span>{result}</span>
        </div>
      </div>
    </section>
  );
};

export default Contact;

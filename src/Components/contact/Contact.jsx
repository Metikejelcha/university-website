import React from "react";
import "./contact.css";
import icon from "../../assets/icon.png";
import email from "../../assets/email.png";
import phone from "../../assets/phone.png";
import gps from "../../assets/gps.png";

const Contact = () => {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "1de6859d-e9b7-49d4-a79c-ced7468108c8");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };
  return (
    <div className="contact">
      <div className="contact-col">
        <h3>
          Send us a message <img src={icon} alt="" />
        </h3>
        <p>
          Feel free to reach out through contact form of find our contact
          information below. Your feedback,questions,and suggestions are
          important to us as we strieve to provide exceptional service to our
          university community
        </p>
        <ul>
          <li>
            <img src={email} alt="" />
            metike400@gmail.com
          </li>
          <li>
            <img src={phone} alt="" />
            +251909323694
          </li>
          <li>
            <img src={gps} alt="" />
            Addis Ababa,Ethiopia
          </li>
        </ul>
      </div>
      <div className="contact-col">
        <form action="" onSubmit={onSubmit}>
          <label htmlFor="name">Your Name</label>
          <input
            type="text"
            className="name"
            name="name"
            placeholder="Enter your name"
            required
          />
          <label htmlFor="tel">Your phone number</label>
          <input
            type="tel"
            className="tel"
            name="phone"
            placeholder="Enter your phone number"
            required
          />
          <label htmlFor="">write your message here</label>
          <textarea
            name="message"
            id=""
            rows="6"
            placeholder="Enter your message"
            required
          ></textarea>
          <button type="sumbmit" className="btn dark-btn">
            submit now
          </button>
        </form>
        <span>{result}</span>
      </div>
    </div>
  );
};

export default Contact;

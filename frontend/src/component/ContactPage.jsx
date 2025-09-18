import React, { useState } from "react";
import emailjs from "emailjs-com";
import Navbar from "../component/navbar";
import Footer from "../component/Footer";
function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("Sending...");

    emailjs
      .send(
        "your_service_id",    // 🔹 Replace with EmailJS Service ID
        "your_template_id",   // 🔹 Replace with EmailJS Template ID
        formData,
        "your_public_key"     // 🔹 Replace with EmailJS Public Key
      )
      .then(
        (result) => {
          console.log(result.text);
          setStatus("✅ Message sent successfully!");
          setFormData({ name: "", email: "", message: "" });
        },
        (error) => {
          console.log(error.text);
          setStatus("❌ Failed to send. Try again!");
        }
      );
  };

  return (
    <>
    <Navbar/>
    <div className="min-h-screen bg-base-200 flex items-center justify-center px-6 py-16">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-xl p-10">
        {/* Header */}
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-4">
          Contact Us
        </h1>
        <p className="text-center text-gray-600 mb-10">
          Have questions, suggestions, or feedback?  
          We’d love to hear from you! Fill out the form below.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Left Info */}
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-700">📍 Address</h2>
              <p className="text-gray-600">Pune, Maharashtra, India</p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-700">📞 Phone</h2>
              <p className="text-gray-600">+91 7020469625</p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-700">📧 Email</h2>
              <p className="text-gray-600">abhishekkapase77@gmail.com</p>
            </div>
          </div>

          {/* Form */}
          <form className="space-y-4" onSubmit={sendEmail}>
            <div>
              <label className="label">
                <span className="label-text">Name</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="input input-bordered w-full"
                required
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email"
                className="input input-bordered w-full"
                required
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text">Message</span>
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                className="textarea textarea-bordered w-full h-28"
                required
              ></textarea>
            </div>

            <button className="btn btn-primary w-full" type="submit">
              Send Message
            </button>

            {status && (
              <p className="text-center mt-3 text-sm text-gray-600">{status}</p>
            )}
          </form>
        </div>
      </div>
    </div>
    <Footer/>
    </>
  );
}

export default Contact;

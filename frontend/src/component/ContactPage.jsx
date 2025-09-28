import React, { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";

function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("access_key", "b69e3ccc-fa57-414a-b95c-a254699b90da"); // your Web3Forms key
    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("message", formData.message);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });

      const result = await response.json();
      if (result.success) {
        toast.success("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      } else {
        toast.error("Failed to send message.");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong!");
    }
  };

  return (
    <>
      <Navbar />
      <Toaster position="top-center" />
      <div className="bg-gray-50 min-h-screen">

        {/* Hero Section */}
        <section className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-24 px-6 md:px-20 rounded-b-3xl text-center mt-6">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Get in Touch</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto">
            Hi, I’m <span className="font-semibold">Sujay Bote</span>. This is the official contact page for <span className="font-semibold">DSA Portal</span>.
          </p>
        </section>

        {/* Contact Info + Form */}
        <section className="py-20 px-6 md:px-20 grid md:grid-cols-2 gap-12">

          {/* Left - Contact Info */}
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Contact Info</h2>
            <p className="text-gray-600">Feel free to reach out for any queries, feedback, or collaboration opportunities.</p>

            <div className="flex items-center space-x-4 text-gray-700">
              <FaEnvelope className="text-indigo-500 text-xl" />
              <span>email: <a href="mailto:sujaybote29@gmail.com" className="text-indigo-600 font-semibold">sujaybote29@gmail.com</a></span>
            </div>
            <div className="flex items-center space-x-4 text-gray-700">
              <FaPhone className="text-indigo-500 text-xl" />
              <span>phone: <span className="font-semibold">+91 7276239759</span></span>
            </div>
            <div className="flex items-center space-x-4 text-gray-700">
              <FaPhone className="text-indigo-500 text-xl" />
              <span>phone: <span className="font-semibold">+91 7276709759</span></span>
            </div>
            <div className="flex items-center space-x-4 text-gray-700">
              <FaMapMarkerAlt className="text-indigo-500 text-xl" />
              <span>Location: Pune, Maharashtra, India</span>
            </div>

            <div className="flex space-x-4 mt-6">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-600 hover:bg-blue-700 transition text-white"><FaFacebookF /></a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-10 h-10 flex items-center justify-center rounded-full bg-sky-400 hover:bg-sky-500 transition text-white"><FaTwitter /></a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-10 h-10 flex items-center justify-center rounded-full bg-pink-500 hover:bg-pink-600 transition text-white"><FaInstagram /></a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-500 hover:bg-blue-600 transition text-white"><FaLinkedinIn /></a>
            </div>
          </div>

          {/* Right - Contact Form */}
          <div className="bg-white rounded-3xl shadow-xl p-10">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Send a Message</h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block text-gray-700 mb-2">Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Your Name" required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Email</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Your Email" required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Message</label>
                <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Your Message" rows="5" required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <button type="submit" className="w-full bg-indigo-600 text-white font-semibold px-6 py-3 rounded-full hover:bg-indigo-700 transition">
                Send Message
              </button>
            </form>
          </div>

        </section>
      </div>
      <Footer />
    </>
  );
}

export default Contact;
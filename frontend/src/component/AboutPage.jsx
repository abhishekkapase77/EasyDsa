import React from "react";
import { FaUsers, FaLaptopCode, FaStar } from "react-icons/fa";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";

function About() {
  return (
    <>
      <Navbar />
      <div className="bg-gray-50 min-h-screen">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-24 px-6 md:px-20 pt-5 mt-5">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Welcome to DSA Portal</h1>
          <p className="text-lg md:text-xl max-w-3xl mb-6">
            Hi, I’m <span className="font-semibold">Abhishek Kapase</span>. I created this platform
            for beginners to learn Data Structures & Algorithms easily with interactive visualizations
            and real coding examples.
          </p>
          <a
            href="/"
            className="inline-block bg-yellow-400 text-black font-semibold px-8 py-4 rounded-full shadow-lg hover:bg-yellow-500 transition"
          >
            Start Learning
          </a>
        </section>

        {/* Mission & Vision */}
        <section className="py-20 px-6 md:px-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Mission</h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg">
              Making learning Data Structures & Algorithms simple, interactive, and accessible to everyone.
              Especially for beginners who want to strengthen problem-solving skills and become coding masters.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-10">
            <div className="bg-white rounded-3xl shadow-xl p-10 text-center hover:scale-105 transform transition">
              <FaLaptopCode className="text-indigo-500 text-4xl mx-auto mb-4" />
              <h3 className="text-2xl font-semibold mb-2">Interactive Visualizations</h3>
              <p className="text-gray-600">
                Understand algorithms step by step with clear, interactive visual explanations.
              </p>
            </div>
            <div className="bg-white rounded-3xl shadow-xl p-10 text-center hover:scale-105 transform transition">
              <FaUsers className="text-indigo-500 text-4xl mx-auto mb-4" />
              <h3 className="text-2xl font-semibold mb-2">Beginner Friendly</h3>
              <p className="text-gray-600">
                Learn with easy examples and practical coding exercises.
              </p>
            </div>
            <div className="bg-white rounded-3xl shadow-xl p-10 text-center hover:scale-105 transform transition">
              <FaStar className="text-indigo-500 text-4xl mx-auto mb-4" />
              <h3 className="text-2xl font-semibold mb-2">Hands-on Coding</h3>
              <p className="text-gray-600">
                Practice coding algorithms directly on the platform and gain real experience.
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-indigo-50 py-20 px-6 md:px-20 text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-12">Our Achievements</h2>
          <div className="grid md:grid-cols-3 gap-10 text-gray-800">
            <div className="p-6 bg-white rounded-3xl shadow-lg">
              <h3 className="text-5xl font-bold text-indigo-600 mb-2">100+</h3>
              <p className="text-lg">Interactive Lessons</p>
            </div>
            <div className="p-6 bg-white rounded-3xl shadow-lg">
              <h3 className="text-5xl font-bold text-indigo-600 mb-2">50+</h3>
              <p className="text-lg">Algorithms Covered</p>
            </div>
            <div className="p-6 bg-white rounded-3xl shadow-lg">
              <h3 className="text-5xl font-bold text-indigo-600 mb-2">10k+</h3>
              <p className="text-lg">Happy Learners</p>
            </div>
          </div>
        </section>

        {/* Call-to-Action */}
        <section className="bg-indigo-600 py-20 px-6 md:px-20 text-center rounded-t-3xl text-white">
          <h2 className="text-4xl font-bold mb-4">Ready to Level Up Your Skills?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Dive into Data Structures & Algorithms with interactive lessons and hands-on coding.
          </p>
          <a
            href="/"
            className="inline-block bg-yellow-400 text-black font-semibold px-8 py-4 rounded-full shadow-lg hover:bg-yellow-500 transition"
          >
            Start Learning Now
          </a>
        </section>
      </div>
      <Footer />
    </>
  );
}

export default About;

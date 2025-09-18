import React from "react";
import { motion } from "framer-motion";
import {
  FaCubes,
  FaProjectDiagram,
  FaLayerGroup,
  FaListOl,
  FaSitemap,
  FaShareAlt,
  FaRocket,
  FaUsers,
  FaLaptopCode,
} from "react-icons/fa";

function Body() {
  return (
    <div className="w-full font-sans">
      {/* Hero Section */}
      <section className="h-screen bg-gradient-to-r from-indigo-700 via-purple-600 to-pink-600 flex items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-white"
        >
          <h1 className="text-6xl md:text-7xl font-extrabold mb-6 leading-tight drop-shadow-lg">
            Master Data Structures
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed text-gray-100">
            Build the foundation of computer science with efficient, scalable,
            and powerful data structures that drive modern applications.
          </p>
          <motion.a
            whileHover={{ scale: 1.1 }}
            href="/exploremore"
            className="mt-10 px-10 py-4 bg-white text-indigo-700 rounded-full shadow-lg text-lg font-semibold transition hover:bg-gray-200 inline-block"
          >
            Explore More
          </motion.a>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-50 text-center px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-8">
          What are Data Structures?
        </h2>
        <p className="max-w-4xl mx-auto text-lg md:text-xl text-gray-600 leading-relaxed">
          A <span className="font-semibold">Data Structure</span> is a way of
          storing and organizing data so it can be used efficiently. They are
          the backbone of software development, powering everything from{" "}
          <span className="text-indigo-600">databases</span> and{" "}
          <span className="text-purple-600">operating systems</span> to{" "}
          <span className="text-pink-600">machine learning</span> and{" "}
          <span className="text-blue-600">artificial intelligence</span>.
        </p>
      </section>

      {/* Types Section */}
      <section className="py-24 bg-white px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-16">
          Types of Data Structures
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {[
            { title: "Arrays", desc: "Fast access, fixed size.", icon: <FaCubes /> },
            { title: "Linked Lists", desc: "Dynamic and flexible.", icon: <FaLayerGroup /> },
            { title: "Stacks", desc: "LIFO - Undo & function calls.", icon: <FaListOl /> },
            { title: "Queues", desc: "FIFO - Scheduling & buffering.", icon: <FaShareAlt /> },
            { title: "Trees", desc: "Hierarchical data, DBs & files.", icon: <FaSitemap /> },
            { title: "Graphs", desc: "Networks, maps, social media.", icon: <FaProjectDiagram /> },
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-gray-100 p-8 rounded-2xl shadow-md hover:shadow-2xl transition text-center"
            >
              <div className="text-4xl text-indigo-600 mb-4 flex justify-center">
                {item.icon}
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-indigo-700">
                {item.title}
              </h3>
              <p className="text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Learn DS */}
      <section className="py-20 bg-gray-50 px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-8">
          Why Learn Data Structures?
        </h2>
        <p className="max-w-4xl mx-auto text-lg md:text-xl text-gray-600 leading-relaxed mb-12">
          Understanding data structures helps in writing{" "}
          <span className="font-semibold text-indigo-600">efficient</span> and{" "}
          <span className="font-semibold text-purple-600">scalable</span> code.
          They form the basis of solving complex problems, preparing for
          interviews, and building high-performance systems.
        </p>
        <div className="flex flex-wrap justify-center gap-8">
          {[
            { title: "Efficiency", desc: "Optimize memory & runtime.", icon: <FaRocket /> },
            { title: "Problem Solving", desc: "Essential for algorithms.", icon: <FaLaptopCode /> },
            { title: "Career Growth", desc: "Crucial for interviews.", icon: <FaUsers /> },
          ].map((benefit, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -8 }}
              className="bg-white p-8 rounded-2xl shadow-md w-72 hover:shadow-2xl transition text-center"
            >
              <div className="text-4xl text-pink-600 mb-4 flex justify-center">
                {benefit.icon}
              </div>
              <h3 className="text-2xl font-semibold mb-3">{benefit.title}</h3>
              <p className="text-gray-600">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials / Community */}
      <section className="py-20 bg-white px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-12">
          What Learners Say
        </h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {[
            {
              name: "Aditi",
              feedback:
                "The visualizations made learning data structures fun and super easy!",
            },
            {
              name: "Rohan",
              feedback:
                "This portal gave me the confidence to crack coding interviews.",
            },
            {
              name: "Neha",
              feedback:
                "Practical coding exercises + theory = perfect combo for learners.",
            },
          ].map((t, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-gray-50 p-8 rounded-2xl shadow-md hover:shadow-xl transition"
            >
              <p className="text-gray-600 italic mb-4">“{t.feedback}”</p>
              <h4 className="font-semibold text-indigo-700">- {t.name}</h4>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-gradient-to-r from-indigo-700 to-pink-600 text-white text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-5xl font-bold mb-6"
        >
          Start Your Data Structures Journey Today!
        </motion.h2>
        <p className="max-w-2xl mx-auto text-lg md:text-xl mb-8">
          Mastering data structures will improve your programming skills and
          open doors to exciting opportunities in technology.
        </p>
      </section>
    </div>
  );
}

export default Body;

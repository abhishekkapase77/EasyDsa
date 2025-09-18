import React from "react";
import { motion } from "framer-motion";
import Navbar from "../component/navbar";
import Footer from "../component/Footer";
function ExploreMore() {
  const categories = [
    {
      title: "🔢 Sorting Algorithms",
      desc: "Learn how sorting works with step-by-step visualizations.",
      items: [
        { name: "Bubble Sort", link: "/bubblesort" },
        { name: "Insertion Sort", link: "/insertionsort" },
        { name: "Selection Sort", link: "/selectionsort" },
        { name: "Quick Sort", link: "/quicksort" },
        { name: "Merge Sort", link: "/mergesort" },
      ],
    },
    {
      title: "🔍 Searching Algorithms",
      desc: "Understand searching techniques for finding data efficiently.",
      items: [
        { name: "Linear Search", link: "/linearsearch" },
        { name: "Binary Search", link: "/binarysearch" },
      ],
    },
    {
      title: "🌳 Tree Traversals",
      desc: "Explore tree traversal techniques used in data structures.",
      items: [
        { name: "Preorder", link: "/preorder" },
        { name: "Inorder", link: "/inorder" },
        { name: "Postorder", link: "/postorder" },
      ],
    },
    {
      title: "📦 Queues",
      desc: "Visualize how queues process elements step by step.",
      items: [
        { name: "Simple Queue", link: "/simplequeue" },
        { name: "Circular Queue", link: "/circularqueue" },
        { name: "Priority Queue", link: "/priorityqueue" },
      ],
    },
    {
      title: "🔗 Linked Lists",
      desc: "Understand how linked lists manage dynamic memory.",
      items: [
        { name: "Singly Linked List", link: "/singly" },
        { name: "Circular Linked List", link: "/circular" },
        { name: "Doubly Linked List", link: "/doubly" },
      ],
    },
    {
      title: "📚 Other Structures",
      desc: "Explore additional fundamental data structures.",
      items: [
        { name: "Array", link: "/array" },
        { name: "Stack", link: "/stack" },
      ],
    },
  ];

  return (
    <>
    <Navbar/>
    <div className="min-h-screen bg-base-200 px-8 py-16">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <h1 className="text-4xl font-bold text-center mb-4">
          🚀 Explore More
        </h1>
        <p className="text-center text-gray-600 mb-12">
          Dive deeper into data structures and algorithms.  
          Choose a category below and start exploring with interactive visualizations!
        </p>

        {/* Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((cat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.03 }}
              className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"
            >
              <h2 className="text-2xl font-semibold mb-2">{cat.title}</h2>
              <p className="text-gray-600 mb-4">{cat.desc}</p>
              <ul className="space-y-2">
                {cat.items.map((item, i) => (
                  <li key={i}>
                    <a
                      href={item.link}
                      className="block px-3 py-2 rounded-lg hover:bg-cyan-50 hover:text-cyan-600 font-medium transition"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
    <Footer/>
    </>
  );
}

export default ExploreMore;

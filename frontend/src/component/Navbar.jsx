import React, { useState } from "react";
import { motion } from "framer-motion";

function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  // Map keywords to routes
  const routes = {
    home: "/",
    about: "/about",
    preorder: "/preorder",
    inorder: "/inorder",
    postorder: "/postorder",
    bubblesort: "/bubblesort",
    insertionsort: "/insertionsort",
    selectionsort: "/selectionsort",
    linearsearch: "/linearsearch",
    binarysearch: "/binarysearch",
    simplequeue: "/simplequeue",
    circularqueue: "/circularqueue",
    priorityqueue: "/priorityqueue",
    array: "/array",
    stack: "/stack",
    singly: "/singly",
    circular: "/circular",
    doubly: "/doubly",
    quicksort: "/quicksort",
    mergesort: "/mergesort",
  };

  const handleSearch = (e) => {
    if (e.key === "Enter") {
      const lowerQuery = query.toLowerCase().replace(/\s+/g, "");
      if (routes[lowerQuery]) {
        window.location.href = routes[lowerQuery];
      } else {
        alert("❌ No matching algorithm found!\nTry: bubble sort, stack, preorder...");
      }
    }
  };

  return (
    <div className="sticky top-0 z-50 backdrop-blur-md bg-gray-900/80 shadow-lg border-b border-gray-700">
      <div className="navbar text-white px-6">
        
        {/* Left (Dropdown for mobile) */}
        <div className="navbar-start">
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle text-white hover:bg-white/10 transition"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6"
                   fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                      d="M4 6h16M4 12h16M4 18h7"/>
              </svg>
            </div>

            {/* Dropdown Menu */}
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 w-60 p-3 shadow-xl rounded-2xl bg-white/95 text-gray-900 border border-gray-200"
            >
              <li><a href="/" className="font-semibold hover:text-cyan-600">🏠 Home</a></li>
              <li><a href="/about" className="font-semibold hover:text-cyan-600">ℹ️ About</a></li>

              {/* Traversal */}
              <li>
                <details>
                  <summary className="font-semibold cursor-pointer hover:text-cyan-600">
                    🌳 Tree Traversals
                  </summary>
                  <ul className="menu p-2">
                    <li><a href="/preorder">➡️ Preorder</a></li>
                    <li><a href="/inorder">↔️ Inorder</a></li>
                    <li><a href="/postorder">⬅️ Postorder</a></li>
                  </ul>
                </details>
              </li>

              {/* Sorting */}
              <li>
                <details>
                  <summary className="font-semibold cursor-pointer hover:text-cyan-600">
                    🔢 Sorting
                  </summary>
                  <ul className="menu p-2">
                    <li><a href="/bubblesort">🫧 Bubble Sort</a></li>
                    <li><a href="/insertionsort">📥 Insertion Sort</a></li>
                    <li><a href="/selectionsort">✅ Selection Sort</a></li>
                    <li><a href="/quicksort">⚡ Quick Sort</a></li>
                    <li><a href="/mergesort">🔀 Merge Sort</a></li>
                  </ul>
                </details>
              </li>

              {/* Searching */}
              <li>
                <details>
                  <summary className="font-semibold cursor-pointer hover:text-cyan-600">
                    🔍 Searching
                  </summary>
                  <ul className="menu p-2">
                    <li><a href="/linearsearch">📏 Linear Search</a></li>
                    <li><a href="/binarysearch">⚖️ Binary Search</a></li>
                  </ul>
                </details>
              </li>

              {/* Queue */}
              <li>
                <details>
                  <summary className="font-semibold cursor-pointer hover:text-cyan-600">
                    📦 Queues
                  </summary>
                  <ul className="menu p-2">
                    <li><a href="/simplequeue">Simple Queue</a></li>
                    <li><a href="/circularqueue">Circular Queue</a></li>
                    <li><a href="/priorityqueue">Priority Queue</a></li>
                  </ul>
                </details>
              </li>

              {/* Linked List */}
              <li>
                <details>
                  <summary className="font-semibold cursor-pointer hover:text-cyan-600">
                    🔗 Linked Lists
                  </summary>
                  <ul className="menu p-2">
                    <li><a href="/singly">Singly Linked List</a></li>
                    <li><a href="/circular">Circular Linked List</a></li>
                    <li><a href="/doubly">Doubly Linked List</a></li>
                  </ul>
                </details>
              </li>

              {/* Others */}
              <li><a href="/array" className="font-semibold hover:text-cyan-600">📚 Array</a></li>
              <li><a href="/stack" className="font-semibold hover:text-cyan-600">📤 Stack</a></li>
            </ul>
          </div>
        </div>

        {/* Center (Logo) */}
        <div className="navbar-center">
          <motion.a
            whileHover={{ scale: 1.1 }}
            className="text-2xl font-bold tracking-wide cursor-pointer"
          >
            DSA<span className="text-cyan-300">Visualizer</span>
          </motion.a>
        </div>

        {/* Right Side */}
        <div className="navbar-end flex items-center gap-3">
          {/* Search Toggle/Input */}
          {searchOpen && (
            <input
              type="text"
              placeholder="🔍 Try: bubble sort, stack..."
              className="input input-sm rounded-lg px-3 text-black w-44"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleSearch}
              autoFocus
            />
          )}

          {/* Search Button */}
          <button
            className="btn btn-ghost btn-circle hover:bg-white/10 transition"
            onClick={() => setSearchOpen(!searchOpen)}
            title="Search algorithms"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6"
                 fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
          </button>

          {/* About Button */}
          <a href="/about"
             className="btn btn-ghost normal-case font-semibold hover:text-cyan-300 transition">
            About
          </a>

          {/* Home Button */}
          <a href="/"
             className="btn btn-ghost normal-case font-semibold hover:text-cyan-300 transition">
            Home
          </a>
        </div>
      </div>
    </div>
  );
}

export default Navbar;

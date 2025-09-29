import React, { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../component/navbar";
import Footer from "../component/Footer";
export default function LinearSearchVisualizer() {
  const [input, setInput] = useState("10,25,30,45,50,72");
  const [array, setArray] = useState([10, 25, 30, 45, 50, 72]);
  const [key, setKey] = useState(45);
  const [steps, setSteps] = useState([]);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("python");
  const [foundIndex, setFoundIndex] = useState(null);

  const codes = {
    c: `#include <stdio.h>
int main() {
    int n, key, i;
    printf("Enter size of array: ");
    scanf("%d", &n);
    int a[n];
    printf("Enter array elements: ");
    for(i = 0; i < n; i++) scanf("%d", &a[i]);

    printf("Enter key to search: ");
    scanf("%d", &key);

    for(i = 0; i < n; i++) {
        if(a[i] == key) {
            printf("Element found at index %d", i);
            return 0;
        }
    }
    printf("Element not found");
    return 0;
}`,
    cpp: `#include <iostream>
using namespace std;
int main() {
    int n, key;
    cout << "Enter size of array: ";
    cin >> n;
    int a[n];
    cout << "Enter array elements: ";
    for(int i=0; i<n; i++) cin >> a[i];
    cout << "Enter key to search: ";
    cin >> key;

    for(int i=0; i<n; i++) {
        if(a[i] == key) {
            cout << "Element found at index " << i;
            return 0;
        }
    }
    cout << "Element not found";
    return 0;
}`,
    java: `import java.util.*;
class LinearSearch {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter size of array: ");
        int n = sc.nextInt();
        int[] a = new int[n];
        System.out.println("Enter array elements:");
        for(int i=0; i<n; i++) a[i] = sc.nextInt();

        System.out.print("Enter key to search: ");
        int key = sc.nextInt();

        for(int i=0; i<n; i++) {
            if(a[i] == key) {
                System.out.println("Element found at index " + i);
                return;
            }
        }
        System.out.println("Element not found");
    }
}`,
    python: `n = int(input("Enter size of array: "))
a = list(map(int, input("Enter array elements: ").split()))
key = int(input("Enter key to search: "))

for i in range(n):
    if a[i] == key:
        print("Element found at index", i)
        break
else:
    print("Element not found")`,
  };

  // Parse input array
  function parseArrayString(s) {
    if (!s) return [];
    const parts = s
      .split(",")
      .map((p) => p.trim())
      .filter((p) => p !== "");
    const nums = [];
    for (let p of parts) {
      const n = Number(p);
      if (Number.isNaN(n)) return null;
      nums.push(n);
    }
    return nums;
  }

  // Compute steps for linear search
  function computeSteps(arr, keyVal) {
    const s = [];
    for (let i = 0; i < arr.length; i++) {
      s.push({
        idx: i,
        val: arr[i],
        reason: arr[i] === keyVal ? "Match found" : "Not equal → check next",
      });
      if (arr[i] === keyVal) break;
    }
    return s;
  }

  function runSearch() {
    setError("");
    const nums = parseArrayString(input);
    if (nums === null) {
      setError("Array must be comma separated numbers.");
      return;
    }
    setArray(nums);
    const s = computeSteps(nums, Number(key));
    setSteps(s);
    if (s.length && s[s.length - 1].val === Number(key))
      setFoundIndex(s[s.length - 1].idx);
    else setFoundIndex(-1);
  }

  return (
    <>
    <Navbar/>
    <div className="p-6 max-w-5xl mx-auto font-sans">
      <h1 className="text-2xl font-bold mb-4">Linear Search Visualizer</h1>

    {/* Documentation */}
      <div className="bg-white p-4 rounded-lg shadow mb-6">
        <h2 className="font-semibold mb-3">Documentation</h2>
        <ul className="list-disc pl-6 space-y-2 text-sm text-gray-700">
          <li>Linear search works on both sorted and unsorted arrays.</li>
          <li>Start from the first element and compare each element with the key.</li>
          <li>If the current element matches the key, stop the search.</li>
          <li>If not, move to the next element.</li>
          <li>Repeat until the element is found or the array ends.</li>
          <li>The time complexity of linear search is O(n).</li>
        </ul>
      </div>

      {/* Input Section */}
      <div className="bg-white p-4 rounded-lg shadow mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium">Array</label>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="mt-1 block w-full border rounded p-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Key</label>
            <input
              value={key}
              onChange={(e) => setKey(e.target.value)}
              className="mt-1 block w-full border rounded p-2"
            />
          </div>
          <div className="flex items-end gap-2">
            <button
              onClick={runSearch}
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              Search
            </button>
          </div>
        </div>
        {error && <div className="mt-2 text-sm text-red-600">{error}</div>}
      </div>

      {/* Iterations */}
      <div className="bg-white p-4 rounded-lg shadow mb-6">
        <h2 className="font-semibold mb-3">All Iterations</h2>
        {steps.length === 0 && (
          <div className="text-sm text-gray-500">
            Run the search to see iterations here.
          </div>
        )}
        <div className="space-y-6">
          {steps.map((st, i) => (
            <div key={i} className="border rounded p-4">
              <h3 className="font-medium">Iteration {i + 1}</h3>
              <div className="mt-2 flex items-center gap-2 overflow-x-auto">
                {array.map((val, idx) => {
                  const isCurrent = idx === st.idx;
                  const found = st.val === Number(key) && isCurrent;
                  return (
                    <motion.div
                      key={idx}
                      layout
                      initial={{ opacity: 0.6, y: -10 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        scale: isCurrent ? 1.12 : 1,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 200,
                        damping: 20,
                      }}
                      className={`w-16 h-16 flex flex-col items-center justify-center border rounded 
                        ${isCurrent ? "border-yellow-500 shadow-lg" : "border-gray-300"} 
                        ${found ? "bg-blue-300 border-blue-600" : isCurrent ? "bg-yellow-200" : ""}`}
                    >
                      <div className="text-xs text-gray-500">{idx}</div>
                      <div className="font-medium">{val}</div>
                      <div className="text-[10px] text-gray-400">
                        {isCurrent ? "check" : ""}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
              <div className="mt-2 text-sm text-gray-700">Reason: {st.reason}</div>
            </div>
          ))}
        </div>
        {foundIndex !== null && (
          <div className="mt-4 text-sm font-medium">
            Result:{" "}
            {foundIndex >= 0
              ? `Found key at index ${foundIndex}`
              : "Key not found"}
          </div>
        )}
      </div>

      {/* Code Tabs */}
      <div className="bg-white p-4 rounded-lg shadow">
        <h2 className="font-semibold mb-3">
          Sample Learner-Friendly Code (click tabs)
        </h2>
        <div className="border-b mb-3">
          <nav className="flex gap-2">
            <button
              onClick={() => setActiveTab("c")}
              className={`px-3 py-1 ${
                activeTab === "c" ? "bg-blue-600 text-white" : "bg-gray-100"
              } rounded`}
            >
              C
            </button>
            <button
              onClick={() => setActiveTab("cpp")}
              className={`px-3 py-1 ${
                activeTab === "cpp" ? "bg-blue-600 text-white" : "bg-gray-100"
              } rounded`}
            >
              C++
            </button>
            <button
              onClick={() => setActiveTab("java")}
              className={`px-3 py-1 ${
                activeTab === "java" ? "bg-blue-600 text-white" : "bg-gray-100"
              } rounded`}
            >
              Java
            </button>
            <button
              onClick={() => setActiveTab("python")}
              className={`px-3 py-1 ${
                activeTab === "python" ? "bg-blue-600 text-white" : "bg-gray-100"
              } rounded`}
            >
              Python
            </button>
          </nav>
        </div>
        <div className="p-2 bg-black text-green-400 rounded">
          <pre className="whitespace-pre-wrap text-sm overflow-x-auto">
            <code>{codes[activeTab]}</code>
          </pre>
        </div>
      </div>
    </div>
    <Footer/>
    </>
  );
  
}

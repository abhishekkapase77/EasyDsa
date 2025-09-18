import React, { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../component/navbar";
import Footer from "../component/Footer";
// BinarySearchVisualizer.jsx
// Updated: Added Documentation Section
export default function BinarySearchVisualizer() {
  const [input, setInput] = useState("0,1,2,3,10,11,15,20,46,72");
  const [array, setArray] = useState([0, 1, 2, 3, 10, 11, 15, 20, 46, 72]);
  const [key, setKey] = useState(15);
  const [steps, setSteps] = useState([]);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("python");
  const [foundIndex, setFoundIndex] = useState(null);

  const codes = {
    c: `#include<stdio.h>
#include<conio.h>
void main() 
{ 
    int a[10], i, j, n, mid, key, temp; 
    clrscr(); 
    printf("\\nEnter size of array:"); 
    scanf("%d", &n); 

    printf("\\nEnter array elements:"); 
    for(i=0; i<n; i++) { 
        scanf("%d", &a[i]); 
    } 

    // Bubble sort
    for(i=1; i<n; i++) { 
        for(j=0; j<n-i; j++) { 
            if(a[j] > a[j+1]) { 
                temp = a[j]; 
                a[j] = a[j+1]; 
                a[j+1] = temp; 
            } 
        } 
    } 

    printf("\\nEnter key element to be search:"); 
    scanf("%d", &key); 

    i = 0; 
    j = n-1; 
    mid = (i + j) / 2; 

    while(key != a[mid] && i <= j) { 
        if(key > a[mid]) { 
            i = mid + 1; 
        } else { 
            j = mid - 1; 
        } 
        mid = (i + j) / 2; 
    } 

    if(i <= j) 
        printf("\\n Element is found!!!"); 
    else 
        printf("\\n Element is not found!!!"); 

    getch(); 
}`,
    cpp: `#include <iostream>
using namespace std;

int main() {
    int n, key;
    cout << "Enter size of array: ";
    cin >> n;
    int a[100];

    cout << "Enter array elements: ";
    for(int i=0; i<n; i++) cin >> a[i];

    // Bubble sort
    for(int i=1; i<n; i++) {
        for(int j=0; j<n-i; j++) {
            if(a[j] > a[j+1]) {
                int temp = a[j];
                a[j] = a[j+1];
                a[j+1] = temp;
            }
        }
    }

    cout << "Enter key element to search: ";
    cin >> key;

    int i=0, j=n-1;
    int mid = (i + j) / 2;

    while(key != a[mid] && i <= j) {
        if(key > a[mid]) i = mid + 1;
        else j = mid - 1;
        mid = (i + j) / 2;
    }

    if(i <= j) cout << "Element is found!!!";
    else cout << "Element is not found!!!";

    return 0;
}`,
    java: `import java.util.*;

class BinarySearch {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter size of array: ");
        int n = sc.nextInt();
        int[] a = new int[n];

        System.out.println("Enter array elements:");
        for(int i=0; i<n; i++) {
            a[i] = sc.nextInt();
        }

        // Bubble sort
        for(int i=1; i<n; i++) {
            for(int j=0; j<n-i; j++) {
                if(a[j] > a[j+1]) {
                    int temp = a[j];
                    a[j] = a[j+1];
                    a[j+1] = temp;
                }
            }
        }

        System.out.print("Enter key element to search: ");
        int key = sc.nextInt();

        int i=0, j=n-1;
        int mid = (i + j) / 2;

        while(key != a[mid] && i <= j) {
            if(key > a[mid]) i = mid + 1;
            else j = mid - 1;
            mid = (i + j) / 2;
        }

        if(i <= j) System.out.println("Element is found!!!");
        else System.out.println("Element is not found!!!");
    }
}`,
    python: `# Bubble Sort + Binary Search in Python

n = int(input("Enter size of array: "))
a = list(map(int, input("Enter array elements: ").split()))

# Bubble sort
for i in range(1, n):
    for j in range(n-i):
        if a[j] > a[j+1]:
            a[j], a[j+1] = a[j+1], a[j]

key = int(input("Enter key element to search: "))

i, j = 0, n-1
mid = (i + j) // 2

while key != a[mid] and i <= j:
    if key > a[mid]:
        i = mid + 1
    else:
        j = mid - 1
    mid = (i + j) // 2

if i <= j:
    print("Element is found!!!")
else:
    print("Element is not found!!!")`,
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
    nums.sort((a, b) => a - b);
    return nums;
  }

  // Compute steps of binary search
  function computeSteps(arr, keyVal) {
    const s = [];
    let low = 0,
      high = arr.length - 1;
    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      s.push({
        low,
        mid,
        high,
        midVal: arr[mid],
        reason:
          arr[mid] === keyVal
            ? "Found (a[mid] == key)"
            : arr[mid] < keyVal
            ? "a[mid] < key → move Low = mid + 1"
            : "a[mid] > key → move High = mid - 1",
      });
      if (arr[mid] === keyVal) {
        break;
      } else if (arr[mid] < keyVal) low = mid + 1;
      else high = mid - 1;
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
    if (s.length && s[s.length - 1].midVal === Number(key))
      setFoundIndex(s[s.length - 1].mid);
    else setFoundIndex(-1);
  }

  return (
    <>
    <Navbar/>
    <div className="p-6 max-w-5xl mx-auto font-sans">
      <h1 className="text-2xl font-bold mb-4">Binary Search Visualizer</h1>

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
                  const isLow = idx === st.low;
                  const isHigh = idx === st.high;
                  const isMid = idx === st.mid;
                  const found = st.midVal === Number(key) && isMid;
                  return (
                    <motion.div
                      key={idx}
                      layout
                      initial={{ opacity: 0.6, y: -10 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        scale: isMid ? 1.12 : 1,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 200,
                        damping: 20,
                      }}
                      className={`w-16 h-16 flex flex-col items-center justify-center border rounded 
                        ${isMid ? "border-blue-600 shadow-lg" : "border-gray-300"} 
                        ${isLow ? "bg-green-50" : ""} 
                        ${isHigh ? "bg-yellow-50" : ""} 
                        ${found ? "bg-blue-100" : ""}`}
                    >
                      <div className="text-xs text-gray-500">{idx}</div>
                      <div className="font-medium">{val}</div>
                      <div className="text-[10px] text-gray-400">
                        {isMid ? "mid" : isLow ? "low" : isHigh ? "high" : ""}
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

      {/* Documentation Section */}
      <div className="bg-white p-4 rounded-lg shadow mb-6">
        <h2 className="font-semibold mb-3">Documentation</h2>
        <ul className="list-disc pl-6 space-y-2 text-sm text-gray-700">
          <li>Binary search can be performed only on sorted array.</li>
          <li>
            First find the lower index and upper index of an array and calculate
            mid index with the formula <code>(lower + upper)/2</code>.
          </li>
          <li>
            Compare the mid position element with the search key element.
          </li>
          <li>
            If both are equal then stop the search process. If both are not
            equal then divide list into two parts.
          </li>
          <li>
            If the search element is less than mid position element then change
            the upper index value and use first half of the list for further
            searching process.
          </li>
          <li>
            If the search element is greater than mid position element then
            change the lower index value and use second half of the list for
            further searching process.
          </li>
          <li>
            Again find lower and upper index value and calculate mid value.
          </li>
          <li>
            Repeat the process till element is found or lower index value is
            less than or equal to upper index value.
          </li>
          <li>The time complexity of binary search is O(log n).</li>
        </ul>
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
                activeTab === "c"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100"
              } rounded`}
            >
              C
            </button>
            <button
              onClick={() => setActiveTab("cpp")}
              className={`px-3 py-1 ${
                activeTab === "cpp"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100"
              } rounded`}
            >
              C++
            </button>
            <button
              onClick={() => setActiveTab("java")}
              className={`px-3 py-1 ${
                activeTab === "java"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100"
              } rounded`}
            >
              Java
            </button>
            <button
              onClick={() => setActiveTab("python")}
              className={`px-3 py-1 ${
                activeTab === "python"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100"
              } rounded`}
            >
              Python
            </button>
          </nav>
        </div>
        <div className="p-2 bg-gray-50 rounded">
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

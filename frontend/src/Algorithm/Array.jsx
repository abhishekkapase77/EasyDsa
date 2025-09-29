import React, { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../component/navbar";
import Footer from "../component/Footer";
function Array() {
  const [array, setArray] = useState([2, 4, 10, 5, 15, 3]);
  const [step, setStep] = useState(-1);
  const [input, setInput] = useState("");
  const [index, setIndex] = useState("");
  const [operation, setOperation] = useState("intro");
  const [codeLang, setCodeLang] = useState("cpp");

  // --- Operations ---
  const traverseStepByStep = () => {
    setOperation("traverse");
    let i = 0;
    const interval = setInterval(() => {
      setStep(i);
      i++;
      if (i >= array.length) {
        clearInterval(interval);
        setTimeout(() => setStep(-1), 500);
      }
    }, 700);
  };

  const insertStepByStep = () => {
    if (!input) return;
    let pos = index ? parseInt(index, 10) : array.length;
    if (Number.isNaN(pos)) pos = array.length;
    if (pos < 0) pos = 0;
    if (pos > array.length) pos = array.length;

    setOperation("insert");
    let newArray = [...array];
    newArray.splice(pos, 0, parseInt(input, 10));
    setStep(pos);

    setTimeout(() => {
      setArray(newArray);
      setStep(-1);
      setInput("");
      setIndex("");
    }, 700);
  };

  const deleteStepByStep = () => {
    if (array.length === 0 || input === "" || index === "") {
      alert("Please provide both value and index for deletion!");
      return;
    }

    let pos = parseInt(index, 10);
    let valToDelete = parseInt(input, 10);

    if (Number.isNaN(pos) || pos < 0 || pos >= array.length) {
      alert("Invalid index!");
      return;
    }

    if (array[pos] !== valToDelete) {
      alert(`Value at index ${pos} is ${array[pos]}, not ${valToDelete}`);
      return;
    }

    setOperation("delete");
    setStep(pos);

    setTimeout(() => {
      let newArray = [...array];
      newArray.splice(pos, 1);
      setArray(newArray);
      setStep(-1);
      setIndex("");
      setInput("");
    }, 700);
  };

  const clearArray = () => {
    setOperation("clear");
    setArray([]);
    setStep(-1);
    setInput("");
    setIndex("");
  };

  // --- Code samples ---
  const codeSamples = {
    insert: {
      c: `#include <stdio.h>
int main() {
    int arr[5] = {1, 2, 3, 4, 5};
    int pos = 2; int val = 99; int n = 5;
    for (int i = n; i > pos; i--) arr[i] = arr[i - 1];
    arr[pos] = val; n++;
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    return 0;
}`,
      cpp: `#include <iostream>
using namespace std;
int main() {
    int arr[5] = {1,2,3,4,5}; int pos=2,val=99,n=5;
    for(int i=n;i>pos;i--) arr[i]=arr[i-1];
    arr[pos]=val;n++;
    for(int i=0;i<n;i++) cout<<arr[i]<<" ";
    return 0;
}`,
      java: `class InsertExample {
  public static void main(String[] args) {
    int[] arr = {1,2,3,4,5}; int pos=2; int val=99;
    int[] newArr = new int[arr.length+1];
    for(int i=0;i<pos;i++) newArr[i]=arr[i];
    newArr[pos]=val;
    for(int i=pos;i<arr.length;i++) newArr[i+1]=arr[i];
    for(int x:newArr) System.out.print(x+" ");
  }
}`,
      python: `arr=[1,2,3,4,5]; pos=2; val=99
arr.insert(pos,val)
print(arr)`
    },
    delete: {
      c: `#include <stdio.h>
int main() {
    int arr[5]={1,2,3,4,5}; int pos=2; int n=5;
    for(int i=pos;i<n-1;i++) arr[i]=arr[i+1];
    n--;
    for(int i=0;i<n;i++) printf("%d ", arr[i]);
    return 0;
}`,
      cpp: `#include <iostream>
using namespace std;
int main() {
    int arr[5]={1,2,3,4,5}; int pos=2; int n=5;
    for(int i=pos;i<n-1;i++) arr[i]=arr[i+1];
    n--;
    for(int i=0;i<n;i++) cout<<arr[i]<<" ";
    return 0;
}`,
      java: `class DeleteExample {
  public static void main(String[] args) {
    int[] arr={1,2,3,4,5}; int pos=2;
    int[] newArr=new int[arr.length-1]; int j=0;
    for(int i=0;i<arr.length;i++) if(i!=pos) newArr[j++]=arr[i];
    for(int x:newArr) System.out.print(x+" ");
  }
}`,
      python: `arr=[1,2,3,4,5]; pos=2
arr.pop(pos)
print(arr)`
    },
    traverse: {
      c: `#include <stdio.h>
int main() {
    int arr[5]={1,2,3,4,5};
    for(int i=0;i<5;i++) printf("%d ",arr[i]);
    return 0;
}`,
      cpp: `#include <iostream>
using namespace std;
int main() {
    int arr[5]={1,2,3,4,5};
    for(int i=0;i<5;i++) cout<<arr[i]<<" ";
    return 0;
}`,
      java: `class TraverseExample {
  public static void main(String[] args) {
    int[] arr={1,2,3,4,5};
    for(int x:arr) System.out.print(x+" ");
  }
}`,
      python: `arr=[1,2,3,4,5]
for x in arr: print(x,end=" ")`
    }
  };

  const activeCodeSamples = codeSamples[operation] || {};
  const arrBefore = JSON.stringify(array);

  const exampleInsertAfter = (() => {
    if (!input) return "[]";
    const pos = index ? Math.max(0, Math.min(array.length, parseInt(index, 10) || 0)) : array.length;
    const a = [...array];
    a.splice(pos, 0, parseInt(input, 10));
    return JSON.stringify(a);
  })();

  const exampleDeleteAfter = (() => {
    if (array.length === 0) return "[]";
    const pos = index ? Math.max(0, Math.min(array.length - 1, parseInt(index, 10) || 0)) : array.length - 1;
    const a = [...array];
    a.splice(pos, 1);
    return JSON.stringify(a);
  })();

  return (
    <>
    <Navbar/>
    <div className="min-h-screen bg-gradient-to-r from-blue-50 to-purple-100 p-6 flex flex-col items-center">
      <h1 className="text-4xl font-bold text-purple-700 mb-6">📊 Array Visualizer</h1>

      {operation === "intro" && (
        <div className="bg-white rounded-3xl shadow-xl p-6 max-w-4xl w-full mb-8">
          <h2 className="text-3xl font-bold text-purple-600 mb-4">📘 What is an Array?</h2>
          <p className="text-gray-700 mb-4 leading-relaxed">
            An <b>Array</b> is a collection of elements stored in contiguous memory. Each element has an <b>index</b> starting from 0.
          </p>
          <img
            src="https://media.geeksforgeeks.org/wp-content/uploads/20240410101419/Getting-Started-with-Array-Data-Structure.webp"
            alt="Array Diagram"
            className="rounded-xl shadow-md mb-4 w-full"
          />
          <p className="text-gray-700 mb-4">Click below to start interactive visualization.</p>
          <button
            onClick={() => setOperation("visualize")}
            className="bg-blue-500 text-white px-6 py-3 rounded-xl hover:bg-blue-600 font-semibold"
          >
            Start Visualization
          </button>
        </div>
      )}

      {operation !== "intro" && (
        <>
          <div className="flex flex-wrap gap-4 justify-center mb-6">
            <input
              type="number"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter Number"
              className="border rounded-xl p-3 shadow-sm w-36"
            />
            <input
              type="number"
              value={index}
              onChange={(e) => setIndex(e.target.value)}
              placeholder="Index"
              className="border rounded-xl p-3 shadow-sm w-28"
            />
            <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl font-semibold" onClick={insertStepByStep}>Insert</button>
            <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl font-semibold" onClick={deleteStepByStep}>Delete</button>
            <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-xl font-semibold" onClick={traverseStepByStep}>Traverse ▶</button>
            <button className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-xl font-semibold" onClick={clearArray}>Clear</button>
          </div>

          {/* Array Visualization */}
          <div className="flex flex-wrap gap-6 justify-center mb-6">
            {array.map((val, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <span className="mb-1 text-sm font-semibold text-gray-600">[{idx}]</span>
                <motion.div
                  animate={{
                    scale: step === idx ? 1.5 : 1,
                    backgroundColor:
                      step === idx
                        ? operation === "insert"
                          ? "#10b981"
                          : operation === "delete"
                          ? "#ef4444"
                          : "#f59e0b"
                        : "rgb(139, 92, 246)"
                  }}
                  transition={{ duration: 0.5 }}
                  className="w-20 h-20 flex items-center justify-center rounded-xl shadow-lg text-white font-bold text-lg"
                >
                  {val}
                </motion.div>
              </div>
            ))}
          </div>

          {/* Detailed Documentation */}
          <div className="bg-white rounded-3xl shadow-xl p-6 max-w-4xl w-full space-y-4 mb-6">
            {operation === "traverse" && (
              <>
                <h2 className="text-2xl font-bold text-yellow-600">🔍 Traversal — Detailed Explanation</h2>
                <p className="text-gray-700">
                  Traversal visits each element in the array sequentially, from index 0 to n-1.
                </p>
                <p className="text-gray-700"><strong>Initial Array:</strong> {arrBefore}</p>
                <p className="text-gray-700"><strong>Time Complexity:</strong> O(n) | <strong>Space Complexity:</strong> O(1)</p>
                <p className="text-gray-700">
                  Reasoning: Each element is visited once; no extra storage is used. Useful for printing or processing array elements.
                </p>
              </>
            )}
            {operation === "insert" && (
              <>
                <h2 className="text-2xl font-bold text-green-600">➕ Insertion — Detailed Explanation</h2>
                <p className="text-gray-700">
                  Inserts a value at the specified index. Elements at and after the position are shifted right to maintain array contiguity.
                </p>
                <p className="text-gray-700"><strong>Before:</strong> {arrBefore}</p>
                <p className="text-gray-700"><strong>After:</strong> {exampleInsertAfter}</p>
                <p className="text-gray-700"><strong>Time Complexity:</strong> O(n) worst-case, O(1) best-case | <strong>Space Complexity:</strong> O(1)</p>
                <p className="text-gray-700">
                  Reasoning: Shifting elements takes time proportional to the number of elements shifted. Inserting at the end (append) is fastest.
                </p>
              </>
            )}
            {operation === "delete" && (
              <>
                <h2 className="text-2xl font-bold text-red-600">❌ Deletion — Detailed Explanation</h2>
                <p className="text-gray-700">
                  Deletes the value at the specified index. Elements after the deleted index are shifted left to fill the gap.
                </p>
                <p className="text-gray-700"><strong>Before:</strong> {arrBefore}</p>
                <p className="text-gray-700"><strong>After:</strong> {exampleDeleteAfter}</p>
                <p className="text-gray-700"><strong>Time Complexity:</strong> O(n) worst-case, O(1) best-case | <strong>Space Complexity:</strong> O(1)</p>
                <p className="text-gray-700">
                  Reasoning: Shifting elements after deletion takes time proportional to the number of elements shifted. Deletion at the end is fastest.
                </p>
              </>
            )}
            {operation === "clear" && (
              <>
                <h2 className="text-2xl font-bold text-gray-600">🧹 Clear — Detailed Explanation</h2>
                <p className="text-gray-700">
                  Clears the entire array, removing all elements.
                </p>
                <p className="text-gray-700"><strong>Before:</strong> {arrBefore}</p>
                <p className="text-gray-700"><strong>After:</strong> []</p>
                <p className="text-gray-700"><strong>Time Complexity:</strong> O(1) | <strong>Space Complexity:</strong> O(1)</p>
                <p className="text-gray-700">
                  Reasoning: The array reference is replaced with an empty array. No element shifting required.
                </p>
              </>
            )}
          </div>

          {/* Sample Code Section */}
          {operation !== "visualize" && operation !== "clear" && (
            <div className="bg-white rounded-3xl shadow-xl p-6 max-w-4xl w-full">
              <h2 className="text-2xl font-bold text-purple-700 mb-4">💻 {operation.toUpperCase()} Code</h2>
              <div className="flex gap-3 mb-4 flex-wrap">
                {["c", "cpp", "java", "python"].map(lang => (
                  <button
                    key={lang}
                    onClick={() => setCodeLang(lang)}
                    className={`px-4 py-2 rounded-xl font-semibold ${codeLang === lang ? "bg-purple-500 text-white" : "bg-gray-200 hover:bg-gray-300"}`}
                  >
                    {lang.toUpperCase()}
                  </button>
                ))}
              </div>
              <pre className="bg-black text-green-400 rounded-xl p-4 overflow-x-auto text-sm">
                <code>{codeLang && activeCodeSamples[codeLang]}</code>
              </pre>
            </div>
          )}
        </>
      )}
    </div>
    <Footer/>
    </>
  );
}

export default Array;

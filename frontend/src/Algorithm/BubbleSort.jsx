import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../component/navbar";
import Footer from "../component/Footer";

/* Generate passes & steps for bubble sort */
function generatePasses(arr) {
  const passes = [];
  const a = [...arr];
  const n = a.length;

  for (let i = 0; i < n - 1; i++) {
    const steps = [];
    for (let j = 0; j < n - 1 - i; j++) {
      const before = [...a];
      let swapped = false;
      let reason = "";

      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        swapped = true;
        reason = `${before[j]} > ${before[j + 1]} so we swap them.`;
      } else {
        reason = `${before[j]} ≤ ${before[j + 1]} so no swap needed.`;
      }

      steps.push({
        array: before,
        comparing: [j, j + 1],
        swapped,
        reason,
        after: [...a],
      });
    }
    passes.push({ pass: i + 1, steps });
  }
  return passes;
}

/* Narration text generator */
function makeNarrationText(stepObj, passIndex, stepIndex) {
  const a = stepObj.array;
  const i = stepObj.comparing[0];
  const j = stepObj.comparing[1];
  const A = a[i];
  const B = a[j];

  const base = `Pass ${passIndex + 1}, Step ${stepIndex + 1}: Comparing ${A} and ${B}. `;
  const action = stepObj.swapped
    ? `${A} is greater than ${B}, so we swap them. `
    : `${A} is not greater than ${B}, so no swap is needed. `;
  const after = `Now the array becomes: ${stepObj.after.join(", ")}.`;
  return base + action + after;
}

// Updated About Bubble Sort
const bubbleSortInfo = (
  <div>
    <p>Bubble Sort is a simple and intuitive sorting algorithm. Let's break it down step by step:</p>
    <ol>
      <li>
        <strong>Compare Adjacent Elements:</strong>
        <p>Start at the beginning of the array. Compare the first two elements. If the first is greater than the second, swap them.</p>
      </li>
      <li>
        <strong>Move to the Next Pair:</strong>
        <p>Compare the next pair of adjacent elements. Swap if the left element is greater. Continue this until the end of the array.</p>
      </li>
      <li>
        <strong>Largest Element Bubbles Up:</strong>
        <p>After the first pass, the largest element moves to the last position (like a bubble rising to the surface).</p>
      </li>
      <li>
        <strong>Repeat for Remaining Array:</strong>
        <p>Ignore the last sorted element. Repeat the comparison and swap process for the remaining unsorted elements.</p>
      </li>
      <li>
        <strong>Continue Until Sorted:</strong>
        <p>Repeat passes until no swaps are needed. When a full pass occurs with no swaps, the array is sorted.</p>
      </li>
      <li>
        <strong>Key Points:</strong>
        <ul>
          <li><strong>Time Complexity:</strong> Best O(n), Average O(n²), Worst O(n²)</li>
          <li><strong>Space Complexity:</strong> O(1), in-place algorithm</li>
          <li><strong>Stability:</strong> Equal elements retain their relative positions</li>
          <li><strong>Adaptive:</strong> Optimized versions can detect sorted arrays early</li>
        </ul>
      </li>
    </ol>
  </div>
);

const codeExamples = {
  C: `//Write a C Lang program to implement Bubble sort
#include <stdio.h>
int main()
{
    int a[20],i,j,N,temp;
    printf("\\nHow much element do you want to store on array:");
    scanf("%d",&N);
    printf("\\nEnter %d Array Elements:",N);
    for(i=0;i<N;i++)
    {       
        scanf("%d",&a[i]);
    }   
    //bubble sort logic
    for(i=1;i<N;i++)
    {      
        for(j=0;j<N-i;j++)
        {           
            if(a[j]>a[j+1])
            {                  
                temp=a[j];
                a[j]=a[j+1];                  
                a[j+1]=temp;
            }
        }
    }
    printf("\\nYour Sorted Array Elements: ");
    for(i=0;i<N;i++)
    {       
        printf("%d  ",a[i]);
    }    
    return 0;
}`,
  "C++": `// C++ implementation of Bubble Sort
#include <iostream>
using namespace std;
int main() {
    int n;
    cout << "Enter number of elements: ";
    cin >> n;
    int a[n];
    cout << "Enter elements: ";
    for(int i=0;i<n;i++) cin >> a[i];
    for(int i=0;i<n-1;i++)
        for(int j=0;j<n-1-i;j++)
            if(a[j]>a[j+1]) swap(a[j], a[j+1]);
    cout << "Sorted Array: ";
    for(int i=0;i<n;i++) cout << a[i] << " ";
}`,
  Java: `// Java implementation of Bubble Sort
import java.util.Scanner;
class BubbleSort {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter number of elements: ");
        int n = sc.nextInt();
        int[] a = new int[n];
        System.out.println("Enter elements:");
        for(int i=0;i<n;i++) a[i]=sc.nextInt();
        for(int i=0;i<n-1;i++)
            for(int j=0;j<n-1-i;j++)
                if(a[j]>a[j+1]){
                    int temp=a[j];
                    a[j]=a[j+1];
                    a[j+1]=temp;
                }
        System.out.print("Sorted Array: ");
        for(int i=0;i<n;i++) System.out.print(a[i]+" ");
    }
}`,
  Python: `# Python implementation of Bubble Sort
n = int(input("Enter number of elements: "))
a = list(map(int, input("Enter elements: ").split()))
for i in range(n-1):
    for j in range(n-1-i):
        if a[j] > a[j+1]:
            a[j], a[j+1] = a[j+1], a[j]
print("Sorted Array:", *a)`
};

export default function BubbleSortPasses() {
  const [input, setInput] = useState("19 2 27 3 7 5 31");
  const [passes, setPasses] = useState([]);
  const [activeTab, setActiveTab] = useState("C");

  const handleStart = () => {
    const arr = input
      .trim()
      .split(/[\s,]+/)
      .map(Number)
      .filter((x) => !isNaN(x));
    setPasses(generatePasses(arr));
  };

  const getDisplayArray = (stepObj) => stepObj.after;

  return (
    <>
      <Navbar/>
      <div style={{ fontFamily: "Segoe UI, sans-serif", padding: 20 }}>
        <h2
          style={{
            textAlign: "center",
            fontSize: "28px",
            fontWeight: "bold",
            color: "red",
            marginBottom: "20px",
            textShadow: "1px 1px 2px rgba(0,0,0,0.2)",
          }}
        >
          ✨ Visualize Bubble Sort Step by Step ✨
        </h2>

        {/* Controls */}
        <div style={{ display: "flex", gap: 10, justifyContent: "center", marginBottom: 12 }}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            style={{
              padding: "8px",
              fontSize: "16px",
              border: "2px solid #4b5563",
              borderRadius: "6px",
              minWidth: 300,
            }}
          />
          <button
            onClick={handleStart}
            style={{
              padding: "8px 16px",
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "6px",
              fontWeight: "bold",
            }}
          >
            Start Sorting
          </button>
        </div>

        {/* Passes */}
        <div>
          <AnimatePresence>
            {passes.map((p, pi) => (
              <motion.div
                key={pi}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                style={{
                  border: "2px solid #e5e7eb",
                  borderRadius: "10px",
                  padding: "12px",
                  marginBottom: "14px",
                  background: "#fff",
                }}
              >
                <h3>Pass-{p.pass}</h3>
                {p.steps.map((s, si) => {
                  const displayArray = getDisplayArray(s);
                  return (
                    <motion.div
                      key={si}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.4 }}
                      style={{
                        marginBottom: "12px",
                        padding: "10px",
                        borderRadius: "8px",
                        background: "#f8fafc",
                        border: "1px solid transparent",
                      }}
                    >
                      <div
                        style={{
                          fontSize: "18px",
                          display: "flex",
                          gap: "12px",
                          justifyContent: "center",
                        }}
                      >
                        {displayArray.map((num, idx) => {
                          const isComparing = idx === s.comparing[0] || idx === s.comparing[1];
                          return (
                            <motion.span
                              key={idx}
                              animate={isComparing ? { scale: [1, 1.12, 1] } : {}}
                              transition={{ duration: 0.9, repeat: isComparing ? Infinity : 0 }}
                              style={{
                                padding: "8px 14px",
                                borderRadius: "8px",
                                background: isComparing ? "#FFD700" : "#e6eef8",
                                fontWeight: isComparing ? 700 : 600,
                              }}
                            >
                              {num}
                            </motion.span>
                          );
                        })}
                      </div>
                      <div style={{ marginTop: 8, fontSize: 14, textAlign: "center" }}>
                        <span>{makeNarrationText(s, pi, 0)}</span>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Bubble Sort Info */}
        {passes.length > 0 && (
          <div
            style={{
              marginTop: 20,
              padding: 16,
              border: "2px solid #cbd5e1",
              borderRadius: 10,
              background: "#f1f5f9",
            }}
          >
            <h3>About Bubble Sort</h3>
            {bubbleSortInfo}
          </div>
        )}

        {/* Tab Panel for Code */}
        <div
          style={{
            marginTop: 20,
            padding: 16,
            border: "2px solid #cbd5e1",
            borderRadius: 10,
            background: "#f8fafc",
          }}
        >
          <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
            {["C", "C++", "Java", "Python"].map((lang) => (
              <button
                key={lang}
                onClick={() => setActiveTab(lang)}
                style={{
                  padding: "6px 12px",
                  borderRadius: 6,
                  border: "none",
                  background: activeTab === lang ? "#2563eb" : "#e5e7eb",
                  color: activeTab === lang ? "white" : "#1f2937",
                  fontWeight: "bold",
                }}
              >
                {lang}
              </button>
            ))}
          </div>
          <pre
            style={{
              background: "#f1f5f9",
              padding: 12,
              borderRadius: 6,
              overflowX: "auto",
            }}
          >
            {codeExamples[activeTab]}
          </pre>
        </div>
      </div>
      <Footer/>
    </>
  );
}

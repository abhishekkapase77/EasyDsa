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

/* Bubble Sort Info / Theory */
const bubbleSortInfo = (
  <div>
    <p>Bubble Sort is a simple and intuitive sorting algorithm. Let's break it down step by step:</p>
    <ol>
      <li>
        <strong>Compare Adjacent Elements:</strong> Start at the beginning of the array. Compare the first two elements. If the first is greater than the second, swap them.
      </li>
      <li>
        <strong>Move to the Next Pair:</strong> Compare the next pair of adjacent elements. Swap if the left element is greater. Continue until the end of the array.
      </li>
      <li>
        <strong>Largest Element Bubbles Up:</strong> After the first pass, the largest element moves to the last position (like a bubble rising to the surface).
      </li>
      <li>
        <strong>Repeat for Remaining Array:</strong> Ignore the last sorted element. Repeat the process for the remaining unsorted elements.
      </li>
      <li>
        <strong>Continue Until Sorted:</strong> Repeat passes until no swaps are needed. When a full pass occurs with no swaps, the array is sorted.
      </li>
      <li>
        <strong>Key Points:</strong>
        <ul>
          <li>Time Complexity: Best O(n), Average O(n²), Worst O(n²)</li>
          <li>Space Complexity: O(1), in-place algorithm</li>
          <li>Stability: Equal elements retain their relative positions</li>
          <li>Adaptive: Optimized versions can detect sorted arrays early</li>
        </ul>
      </li>
    </ol>
  </div>
);

/* Bubble Sort Code Examples */
const codeExamples = {
  C: `// C implementation
#include <stdio.h>
int main() {
    int a[20], i, j, N, temp;
    printf("Enter number of elements: ");
    scanf("%d", &N);
    printf("Enter elements: ");
    for(i=0;i<N;i++) scanf("%d",&a[i]);
    for(i=1;i<N;i++)
        for(j=0;j<N-i;j++)
            if(a[j]>a[j+1]) { temp=a[j]; a[j]=a[j+1]; a[j+1]=temp; }
    printf("Sorted Array: ");
    for(i=0;i<N;i++) printf("%d ", a[i]);
    return 0;
}`,
  "C++": `#include <iostream>
using namespace std;
int main() {
    int n; cin >> n; int a[n]; for(int i=0;i<n;i++) cin >> a[i];
    for(int i=0;i<n-1;i++) for(int j=0;j<n-1-i;j++) if(a[j]>a[j+1]) swap(a[j], a[j+1]);
    for(int i=0;i<n;i++) cout << a[i] << " ";
}`,
  Java: `import java.util.Scanner;
class BubbleSort {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); int[] a = new int[n];
        for(int i=0;i<n;i++) a[i]=sc.nextInt();
        for(int i=0;i<n-1;i++) for(int j=0;j<n-1-i;j++)
            if(a[j]>a[j+1]) { int t=a[j]; a[j]=a[j+1]; a[j+1]=t; }
        for(int i=0;i<n;i++) System.out.print(a[i]+" ");
    }
}`,
  Python: `n = int(input())
a = list(map(int, input().split()))
for i in range(n-1):
    for j in range(n-1-i):
        if a[j] > a[j+1]:
            a[j], a[j+1] = a[j+1], a[j]
print(*a)`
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

  return (
    <>
      <Navbar />
      <div style={{ fontFamily: "Segoe UI, sans-serif", padding: 20 }}>
        {/* Theory */}
        <div style={{ marginBottom: 20, padding: 16, border: "2px solid #cbd5e1", borderRadius: 10, background: "#f1f5f9" }}>
          <h2 style={{ fontSize: 24, fontWeight: "bold", marginBottom: 12 }}>📖 Bubble Sort - Theory</h2>
          {bubbleSortInfo}
        </div>

        {/* Controls */}
        <div style={{ display: "flex", gap: 10, justifyContent: "center", marginBottom: 20 }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            style={{ padding: 8, fontSize: 16, border: "2px solid #4b5563", borderRadius: 6, minWidth: 300 }}
          />
          <button
            onClick={handleStart}
            style={{ padding: "8px 16px", background: "#2563eb", color: "white", border: "none", borderRadius: 6, fontWeight: "bold" }}
          >
            Start Sorting
          </button>
        </div>

        {/* Visualization */}
        <div>
          <AnimatePresence>
            {passes.map((p, pi) => (
              <motion.div
                key={pi}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                style={{ border: "2px solid #e5e7eb", borderRadius: 10, padding: 12, marginBottom: 14, background: "#fff" }}
              >
                <h3>Pass-{p.pass}</h3>
                {p.steps.map((s, si) => (
                  <motion.div
                    key={si}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                    style={{ marginBottom: 12, padding: 10, borderRadius: 8, background: "#f8fafc" }}
                  >
                    <div style={{ display: "flex", gap: 12, justifyContent: "center", fontSize: 18 }}>
                      {s.after.map((num, idx) => {
                        const isComparing = idx === s.comparing[0] || idx === s.comparing[1];
                        return (
                          <motion.span
                            key={idx}
                            animate={isComparing ? { scale: [1, 1.12, 1] } : {}}
                            transition={{ duration: 0.9, repeat: isComparing ? Infinity : 0 }}
                            style={{
                              padding: "8px 14px",
                              borderRadius: 8,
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
                      {makeNarrationText(s, pi, 0)}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Code Tabs */}
        <div style={{ marginTop: 20, padding: 16, border: "2px solid #cbd5e1", borderRadius: 10, background: "#f8fafc" }}>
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
          <div className="bg-black text-green-400">
          <pre style={{ padding: 12, borderRadius: 6, overflowX: "auto" }}>
            {codeExamples[activeTab]}
          </pre>
           </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

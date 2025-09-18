import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../component/navbar";
import Footer from "../component/Footer";

/* Generate selection sort passes */
function generateSelectionPasses(arr) {
  const passes = [];
  const a = [...arr];
  const n = a.length;

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    const comparisons = [];

    for (let j = i + 1; j < n; j++) {
      comparisons.push({ a: a[minIdx], b: a[j], idxMin: minIdx, idxCur: j });
      if (a[j] < a[minIdx]) {
        minIdx = j;
      }
    }

    const before = [...a];
    let swapped = false;
    if (minIdx !== i) {
      [a[i], a[minIdx]] = [a[minIdx], a[i]];
      swapped = true;
    }

    passes.push({
      pass: i + 1,
      before,
      after: [...a],
      swapped,
      i,
      minIdx,
      comparisons,
    });
  }

  return passes;
}

const codeExamples = {
  C: `// Selection sort in C
#include <stdio.h>
int main()
{
    int a[20],N,i,k,j,temp;
    printf("\\nHow much elements wants to store on array:");
    scanf("%d",&N);
    printf("\\nEnter %d array elements:",N);
    for(i=0;i<N;i++)
    {          
        scanf("%d",&a[i]);
    }
    for(i=0;i<N-1;i++)      
    {      
        k=i;                
        for(j=i+1;j<N;j++)
        {            
            if(a[j]<a[k])
            {  
                k=j;   
            }
        }
        if(i!=k)
        { 
            temp=a[i];
            a[i]=a[k];
            a[k]=temp;
        }
    }
    printf("\\nYour Sorted Array Elements:");
    for(i=0;i<N;i++)
    {          
        printf("%d  ",a[i]);
    }   
    return 0;
}`,
  "C++": `// Selection sort in C++
#include <iostream>
using namespace std;
int main() {
    int n;
    cout << "Enter number of elements: ";
    cin >> n;
    int a[20];
    cout << "Enter " << n << " elements: ";
    for(int i=0;i<n;i++) cin >> a[i];

    for(int i=0;i<n-1;i++) {
        int k = i;
        for(int j=i+1;j<n;j++) {
            if(a[j] < a[k]) k = j;
        }
        if(i != k) swap(a[i], a[k]);
    }

    cout << "Sorted Array: ";
    for(int i=0;i<n;i++) cout << a[i] << " ";
    return 0;
}`,
  Java: `// Selection sort in Java
import java.util.Scanner;
class SelectionSort {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter number of elements: ");
        int n = sc.nextInt();
        int[] a = new int[n];
        System.out.println("Enter " + n + " elements:");
        for(int i=0;i<n;i++) a[i]=sc.nextInt();

        for(int i=0;i<n-1;i++) {
            int k=i;
            for(int j=i+1;j<n;j++) {
                if(a[j] < a[k]) k=j;
            }
            if(i!=k) {
                int temp=a[i];
                a[i]=a[k];
                a[k]=temp;
            }
        }

        System.out.print("Sorted Array: ");
        for(int i=0;i<n;i++) System.out.print(a[i] + " ");
    }
}`,
  Python: `# Selection sort in Python
n = int(input("Enter number of elements: "))
a = list(map(int, input("Enter elements: ").split()))

for i in range(n-1):
    k = i
    for j in range(i+1, n):
        if a[j] < a[k]:
            k = j
    if i != k:
        a[i], a[k] = a[k], a[i]

print("Sorted Array:", *a)`
};

export default function SelectionSortPasses() {
  const [input, setInput] = useState("16 23 13 9 7 5");
  const [passes, setPasses] = useState([]);
  const [activeTab, setActiveTab] = useState("C");

  const handleStart = () => {
    const arr = input
      .trim()
      .split(/[\s,]+/)
      .map(Number)
      .filter((x) => !isNaN(x));
    setPasses(generateSelectionPasses(arr));
  };

  return (
    <>
      <Navbar />
      <div style={{ fontFamily: "Segoe UI, sans-serif", padding: 20 }}>
        <h2 style={{ textAlign: "center", fontSize: "28px", color: "purple" }}>
          🔽 Selection Sort Visualization 🔽
        </h2>

        {/* Controls */}
        <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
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
        <div style={{ marginTop: 20 }}>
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
                  marginBottom: "20px",
                  background: "#fff",
                }}
              >
                <h3>Pass {p.pass}</h3>

                {/* Before */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: 20,
                    marginBottom: 10,
                  }}
                >
                  {p.before.map((num, idx) => (
                    <motion.div
                      key={idx}
                      style={{
                        padding: "12px 18px",
                        borderRadius: "8px",
                        background:
                          idx === p.i || idx === p.minIdx ? "#FFD700" : "#e0f2fe",
                        fontWeight: 600,
                      }}
                    >
                      {num}
                    </motion.div>
                  ))}
                </div>

                {/* After */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: 20,
                    marginTop: 12,
                  }}
                >
                  {p.after.map((num, idx) => (
                    <motion.div
                      key={idx}
                      style={{
                        padding: "12px 18px",
                        borderRadius: "8px",
                        background: "#e0f2fe",
                        fontWeight: 600,
                      }}
                    >
                      {num}
                    </motion.div>
                  ))}
                </div>

                {/* Detailed Explanation */}
                <div
                  style={{
                    marginTop: 20,
                    background: "#f1f5f9",
                    padding: 12,
                    borderRadius: 8,
                    fontSize: "14px",
                  }}
                >
                  <p>
                    <strong>Explanation of Pass {p.pass}:</strong>
                  </p>
                  {p.comparisons.map((c, ci) => (
                    <p key={ci}>
                      Compare <b>{c.a}</b> with <b>{c.b}</b>.{" "}
                      {c.b < c.a ? (
                        <span style={{ color: "red" }}>
                          {c.b} is smaller → new minimum.
                        </span>
                      ) : (
                        <span style={{ color: "green" }}>
                          {c.a} remains the minimum.
                        </span>
                      )}
                    </p>
                  ))}
                  <p>
                    {p.swapped ? (
                      <span style={{ color: "red" }}>
                        Swap {p.before[p.i]} and {p.before[p.minIdx]}.
                      </span>
                    ) : (
                      <span style={{ color: "green" }}>
                        No swap needed, {p.before[p.i]} is already the minimum.
                      </span>
                    )}
                  </p>
                  <p>
                    <strong>Result after Pass {p.pass}:</strong>{" "}
                    {p.after.join(", ")}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* General Explanation below passes */}
        {passes.length > 0 && (
          <div
            style={{
              marginTop: 20,
              background: "#fef9c3",
              border: "2px solid #facc15",
              borderRadius: "8px",
              padding: "14px",
              lineHeight: 1.6,
            }}
          >
            <h3 style={{ color: "#b45309" }}>📘 Selection Sort:</h3>
            <ul>
              <li>Selection sort is one of the simplest sorting algorithms.</li>
              <li>It arranges elements in ascending or descending order.</li>
              <li>
                The first element is selected and compared with all remaining
                elements.
              </li>
              <li>
                If a smaller element is found, both are swapped. At the end of
                the first pass, the smallest element is at the first position.
              </li>
              <li>
                In the second pass, the second element is compared with all
                remaining, and placed correctly.
              </li>
              <li>This repeats until the entire list is sorted.</li>
              <li>In selection sort, total N-1 passes are required for N elements.</li>
            </ul>
          </div>
        )}

        {/* Code Tabs */}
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
      <Footer />
    </>
  );
}

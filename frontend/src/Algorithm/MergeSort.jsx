// MergeSort.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Tabs, Tab, Box } from "@mui/material";
import SyntaxHighlighter from "react-syntax-highlighter";
import { atomOneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";
import Navbar from "../component/navbar";
import Footer from "../component/Footer";

/* Generate step-by-step breakdown of Merge Sort */
function mergeSortSteps(arr) {
  const steps = [];

  function mergeSort(a, level = 0) {
    if (a.length <= 1) return a;

    const mid = Math.floor(a.length / 2);
    const left = a.slice(0, mid);
    const right = a.slice(mid);

    steps.push({
      type: "split",
      left,
      right,
      level,
      explanation: `The array [${a.join(", ")}] is divided into two halves: Left = [${left.join(
        ", "
      )}], Right = [${right.join(", ")}]. Splitting continues until each subarray has only one element.`,
    });

    const sortedLeft = mergeSort(left, level + 1);
    const sortedRight = mergeSort(right, level + 1);

    let i = 0,
      j = 0;
    const merged = [];

    while (i < sortedLeft.length && j < sortedRight.length) {
      if (sortedLeft[i] <= sortedRight[j]) {
        merged.push(sortedLeft[i++]);
      } else {
        merged.push(sortedRight[j++]);
      }
    }
    while (i < sortedLeft.length) merged.push(sortedLeft[i++]);
    while (j < sortedRight.length) merged.push(sortedRight[j++]);

    steps.push({
      type: "merge",
      left: sortedLeft,
      right: sortedRight,
      merged,
      level,
      explanation: `Now we merge: Left = [${sortedLeft.join(
        ", "
      )}] and Right = [${sortedRight.join(
        ", "
      )}]. We compare elements from both halves and build a sorted merged array [${merged.join(
        ", "
      )}].`,
    });

    return merged;
  }

  mergeSort(arr);
  return steps;
}

/* Code examples for tabs */
const codeExamples = {
  c: `
#include <stdio.h>

void merge(int arr[], int l, int m, int r) {
    int n1 = m - l + 1, n2 = r - m;
    int L[n1], R[n2];
    for (int i = 0; i < n1; i++) L[i] = arr[l + i];
    for (int j = 0; j < n2; j++) R[j] = arr[m + 1 + j];

    int i = 0, j = 0, k = l;
    while (i < n1 && j < n2) {
        if (L[i] <= R[j]) arr[k++] = L[i++];
        else arr[k++] = R[j++];
    }
    while (i < n1) arr[k++] = L[i++];
    while (j < n2) arr[k++] = R[j++];
}

void mergeSort(int arr[], int l, int r) {
    if (l < r) {
        int m = l + (r - l) / 2;
        mergeSort(arr, l, m);
        mergeSort(arr, m + 1, r);
        merge(arr, l, m, r);
    }
}

int main() {
    int arr[] = {38, 27, 43, 10};
    int n = sizeof(arr) / sizeof(arr[0]);
    mergeSort(arr, 0, n - 1);
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    return 0;
}`,
  cpp: `
#include <iostream>
using namespace std;

void merge(int arr[], int l, int m, int r) {
    int n1 = m - l + 1, n2 = r - m;
    int L[n1], R[n2];
    for (int i = 0; i < n1; i++) L[i] = arr[l + i];
    for (int j = 0; j < n2; j++) R[j] = arr[m + 1 + j];

    int i = 0, j = 0, k = l;
    while (i < n1 && j < n2) {
        if (L[i] <= R[j]) arr[k++] = L[i++];
        else arr[k++] = R[j++];
    }
    while (i < n1) arr[k++] = L[i++];
    while (j < n2) arr[k++] = R[j++];
}

void mergeSort(int arr[], int l, int r) {
    if (l < r) {
        int m = l + (r - l) / 2;
        mergeSort(arr, l, m);
        mergeSort(arr, m + 1, r);
        merge(arr, l, m, r);
    }
}

int main() {
    int arr[] = {38, 27, 43, 10};
    int n = sizeof(arr) / sizeof(arr[0]);
    mergeSort(arr, 0, n - 1);
    for (int i = 0; i < n; i++) cout << arr[i] << " ";
    return 0;
}`,
  java: `
class MergeSort {
    void merge(int arr[], int l, int m, int r) {
        int n1 = m - l + 1, n2 = r - m;
        int L[] = new int[n1];
        int R[] = new int[n2];
        for (int i = 0; i < n1; i++) L[i] = arr[l + i];
        for (int j = 0; j < n2; j++) R[j] = arr[m + 1 + j];

        int i = 0, j = 0, k = l;
        while (i < n1 && j < n2) {
            if (L[i] <= R[j]) arr[k++] = L[i++];
            else arr[k++] = R[j++];
        }
        while (i < n1) arr[k++] = L[i++];
        while (j < n2) arr[k++] = R[j++];
    }

    void mergeSort(int arr[], int l, int r) {
        if (l < r) {
            int m = l + (r - l) / 2;
            mergeSort(arr, l, m);
            mergeSort(arr, m + 1, r);
            merge(arr, l, m, r);
        }
    }

    public static void main(String args[]) {
        int arr[] = {38, 27, 43, 10};
        new MergeSort().mergeSort(arr, 0, arr.length - 1);
        for (int i : arr) System.out.print(i + " ");
    }
}`,
  python: `
def merge_sort(arr):
    if len(arr) > 1:
        mid = len(arr)//2
        left = arr[:mid]
        right = arr[mid:]

        merge_sort(left)
        merge_sort(right)

        i = j = k = 0
        while i < len(left) and j < len(right):
            if left[i] < right[j]:
                arr[k] = left[i]
                i += 1
            else:
                arr[k] = right[j]
                j += 1
            k += 1

        while i < len(left):
            arr[k] = left[i]
            i += 1
            k += 1
        while j < len(right):
            arr[k] = right[j]
            j += 1
            k += 1

arr = [38, 27, 43, 10]
merge_sort(arr)
print(arr)`,
};

export default function MergeSortTree() {
  const [input, setInput] = useState("38 27 43 10");
  const [steps, setSteps] = useState([]);
  const [tab, setTab] = useState("c");

  const handleStart = () => {
    const arr = input
      .trim()
      .split(/[\s,]+/)
      .map(Number)
      .filter((x) => !isNaN(x));
    setSteps(mergeSortSteps(arr));
  };

  return (
    <>
      <Navbar />
      <div style={{ fontFamily: "Segoe UI, sans-serif", padding: 20 }}>
        {/* Title */}
        <h2 style={{ textAlign: "center", color: "#9333ea" }}>
          🌳 Merge Sort Tree Visualization
        </h2>

        {/* Documentation Section at top */}
        <div
          style={{
            marginTop: 20,
            padding: 16,
            border: "2px solid #cbd5e1",
            borderRadius: 10,
            background: "#fef9c3",
            lineHeight: 1.6,
          }}
        >
          <h3 style={{ color: "#b45309" }}>📖 Documentation: Merge Sort</h3>
          <p>
            Merge Sort is a <strong>divide-and-conquer algorithm</strong>. It
            works by repeatedly dividing the array into smaller subarrays,
            sorting them, and then merging them back together.
          </p>
          <ul>
            <li>
              <strong>Step 1: Splitting</strong> → The array is recursively
              divided into two halves until each subarray has only one element.
              Single-element arrays are considered sorted.
            </li>
            <li>
              <strong>Step 2: Merging</strong> → Two sorted subarrays are merged
              together into a bigger sorted subarray.
            </li>
            <li>
              <strong>Step 3: Rebuilding</strong> → This continues until one fully
              sorted array is rebuilt.
            </li>
          </ul>
          <p>
            🔑 <strong>Time Complexity:</strong> O(n log n) <br />
            🔑 <strong>Space Complexity:</strong> O(n)
          </p>
          <p>
            Merge Sort is <strong>stable</strong> and efficient for large datasets, but
            it requires extra memory.
          </p>
        </div>

        {/* Input Controls */}
        <div
          style={{
            display: "flex",
            gap: 10,
            justifyContent: "center",
            margin: 20,
          }}
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            style={{
              padding: "8px",
              fontSize: 16,
              minWidth: 300,
              border: "2px solid #4b5563",
              borderRadius: "6px",
            }}
          />
          <button
            onClick={handleStart}
            style={{
              padding: "8px 16px",
              background: "#9333ea",
              color: "white",
              border: "none",
              borderRadius: 6,
              fontWeight: "bold",
            }}
          >
            Start Merge Sort
          </button>
        </div>

        {/* Visualization Section */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 40,
            alignItems: "center",
          }}
        >
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              style={{ textAlign: "center", maxWidth: 700 }}
            >
              {step.type === "split" ? (
                <>
                  <div style={{ marginBottom: 10 }}>
                    <strong style={{ color: "#2563eb" }}>🔹 Split Step:</strong>{" "}
                    {step.left.join(", ")} | {step.right.join(", ")}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: 40,
                      justifyContent: "center",
                    }}
                  >
                    <div
                      style={{
                        border: "2px solid #2563eb",
                        borderRadius: 8,
                        padding: "10px 16px",
                        background: "#e0f2fe",
                      }}
                    >
                      {step.left.join(", ")}
                    </div>
                    <div
                      style={{
                        border: "2px solid #2563eb",
                        borderRadius: 8,
                        padding: "10px 16px",
                        background: "#e0f2fe",
                      }}
                    >
                      {step.right.join(", ")}
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div style={{ marginBottom: 10 }}>
                    <strong style={{ color: "#16a34a" }}>✅ Merge Step:</strong>{" "}
                    {step.left.join(", ")} + {step.right.join(", ")} →{" "}
                    {step.merged.join(", ")}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: 40,
                      justifyContent: "center",
                    }}
                  >
                    <div
                      style={{
                        border: "2px solid #16a34a",
                        borderRadius: 8,
                        padding: "10px 16px",
                        background: "#dcfce7",
                      }}
                    >
                      {step.merged.join(", ")}
                    </div>
                  </div>
                </>
              )}

              {/* Detailed explanation for learners */}
              <div
                style={{
                  marginTop: 12,
                  background: "#f1f5f9",
                  padding: 12,
                  borderRadius: 6,
                  fontSize: "14px",
                  lineHeight: 1.5,
                  textAlign: "left",
                }}
              >
                <strong>📘 Explanation:</strong> {step.explanation}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Code Tabs Section - below visualization */}
        {steps.length > 0 && (
          <Box sx={{ marginTop: 4 }}>
            <Tabs
              value={tab}
              onChange={(e, newValue) => setTab(newValue)}
              textColor="secondary"
              indicatorColor="secondary"
            >
              <Tab label="C" value="c" />
              <Tab label="C++" value="cpp" />
              <Tab label="Java" value="java" />
              <Tab label="Python" value="python" />
            </Tabs>
            <div className="bg-black text-green-400">
            <Box sx={{ marginTop: 2 }}>
              <SyntaxHighlighter language={tab} style={atomOneDark} showLineNumbers>
                {codeExamples[tab]}
              </SyntaxHighlighter>
            </Box>
            </div>
          </Box>
        )}
      </div>
      <Footer />
    </>
  );
}

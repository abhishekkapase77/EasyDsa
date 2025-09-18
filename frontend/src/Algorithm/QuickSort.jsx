import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../component/navbar";
import Footer from "../component/Footer";

/* Generate quicksort passes */
function quickSortWithPasses(arr) {
  const passes = [];
  let passCount = 0;

  function partition(a, low, high) {
    const pivot = a[high];
    let i = low - 1;
    const comparisons = [];

    for (let j = low; j < high; j++) {
      comparisons.push({ a: a[j], pivot, idx: j, pivotIdx: high });
      if (a[j] < pivot) {
        i++;
        [a[i], a[j]] = [a[j], a[i]];
      }
    }
    [a[i + 1], a[high]] = [a[high], a[i + 1]];

    passes.push({
      pass: ++passCount,
      pivot,
      before: [...a],
      after: [...a],
      low,
      high,
      pivotIdx: i + 1,
      comparisons,
    });

    return i + 1;
  }

  function quickSort(a, low, high) {
    if (low < high) {
      const pi = partition(a, low, high);
      quickSort(a, low, pi - 1);
      quickSort(a, pi + 1, high);
    }
  }

  const a = [...arr];
  quickSort(a, 0, a.length - 1);
  return passes;
}

const codeExamples = {
  C: `// Quick Sort in C
#include <stdio.h>
void swap(int* a, int* b) {
    int t=*a; *a=*b; *b=t;
}
int partition(int arr[], int low, int high) {
    int pivot=arr[high];
    int i=(low-1);
    for(int j=low;j<high;j++) {
        if(arr[j]<pivot) {
            i++;
            swap(&arr[i],&arr[j]);
        }
    }
    swap(&arr[i+1],&arr[high]);
    return (i+1);
}
void quickSort(int arr[], int low, int high) {
    if(low<high) {
        int pi=partition(arr,low,high);
        quickSort(arr,low,pi-1);
        quickSort(arr,pi+1,high);
    }
}
int main() {
    int n;
    printf("Enter number of elements: ");
    scanf("%d",&n);
    int arr[n];
    printf("Enter elements: ");
    for(int i=0;i<n;i++) scanf("%d",&arr[i]);
    quickSort(arr,0,n-1);
    printf("Sorted array: ");
    for(int i=0;i<n;i++) printf("%d ",arr[i]);
    return 0;
}`,

  "C++": `// Quick Sort in C++
#include <iostream>
using namespace std;
void swap(int &a,int &b){int t=a;a=b;b=t;}
int partition(int arr[],int low,int high){
    int pivot=arr[high];int i=low-1;
    for(int j=low;j<high;j++){
        if(arr[j]<pivot){i++;swap(arr[i],arr[j]);}
    }
    swap(arr[i+1],arr[high]);
    return (i+1);
}
void quickSort(int arr[],int low,int high){
    if(low<high){
        int pi=partition(arr,low,high);
        quickSort(arr,low,pi-1);
        quickSort(arr,pi+1,high);
    }
}
int main(){
    int n;cout<<"Enter number of elements: ";cin>>n;
    int arr[n];cout<<"Enter elements: ";
    for(int i=0;i<n;i++)cin>>arr[i];
    quickSort(arr,0,n-1);
    cout<<"Sorted array: ";
    for(int i=0;i<n;i++)cout<<arr[i]<<" ";
}`,

  Java: `// Quick Sort in Java
import java.util.Scanner;
class QuickSort {
    static void swap(int[] arr,int i,int j){
        int t=arr[i];arr[i]=arr[j];arr[j]=t;
    }
    static int partition(int[] arr,int low,int high){
        int pivot=arr[high];
        int i=low-1;
        for(int j=low;j<high;j++){
            if(arr[j]<pivot){i++;swap(arr,i,j);}
        }
        swap(arr,i+1,high);
        return i+1;
    }
    static void quickSort(int[] arr,int low,int high){
        if(low<high){
            int pi=partition(arr,low,high);
            quickSort(arr,low,pi-1);
            quickSort(arr,pi+1,high);
        }
    }
    public static void main(String[] args){
        Scanner sc=new Scanner(System.in);
        System.out.print("Enter number of elements: ");
        int n=sc.nextInt();
        int[] arr=new int[n];
        System.out.println("Enter elements: ");
        for(int i=0;i<n;i++)arr[i]=sc.nextInt();
        quickSort(arr,0,n-1);
        System.out.print("Sorted array: ");
        for(int x:arr)System.out.print(x+" ");
    }
}`,

  Python: `# Quick Sort in Python
def partition(arr,low,high):
    pivot=arr[high]
    i=low-1
    for j in range(low,high):
        if arr[j]<pivot:
            i+=1
            arr[i],arr[j]=arr[j],arr[i]
    arr[i+1],arr[high]=arr[high],arr[i+1]
    return i+1

def quickSort(arr,low,high):
    if low<high:
        pi=partition(arr,low,high)
        quickSort(arr,low,pi-1)
        quickSort(arr,pi+1,high)

n=int(input("Enter number of elements: "))
arr=list(map(int,input("Enter elements: ").split()))
quickSort(arr,0,n-1)
print("Sorted array:",*arr)`
};

export default function QuickSortVisualizer() {
  const [input, setInput] = useState("16 23 13 9 7 5");
  const [passes, setPasses] = useState([]);
  const [activeTab, setActiveTab] = useState("C");

  const handleStart = () => {
    const arr = input
      .trim()
      .split(/[\s,]+/)
      .map(Number)
      .filter((x) => !isNaN(x));
    setPasses(quickSortWithPasses(arr));
  };

  return (
    <>
      <Navbar />
      <div style={{ fontFamily: "Segoe UI, sans-serif", padding: 20 }}>
        <h2 style={{ textAlign: "center", fontSize: "28px", color: "purple" }}>
          ⚡ Quick Sort Visualization ⚡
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
         {/* --- Pass Display --- */}
<AnimatePresence>
  {passes.map((p, pi) => (
    <motion.div
      key={pi}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      style={{
        border: "2px solid #60a5fa",
        borderRadius: "16px",
        padding: "16px",
        marginBottom: "22px",
        background: "linear-gradient(90deg, #e0f2fe 0%, #bae6fd 100%)",
        boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
      }}
    >
      <h3 style={{ color: "#1e3a8a" }}>Pass {p.pass} (Pivot = {p.pivot})</h3>

      {/* Before Partition */}
      <div style={{ display: "flex", justifyContent: "center", gap: 18, marginBottom: 12 }}>
        {p.before.map((num, idx) => (
          <motion.div
            key={idx}
            animate={{ scale: idx === p.pivotIdx ? [1, 1.2, 1] : 1 }}
            transition={{ duration: 0.6 }}
            style={{
              padding: "14px 20px",
              borderRadius: "10px",
              background: idx === p.pivotIdx ? "#fcd34d" : "#bfdbfe",
              color: "#1e3a8a",
              fontWeight: "bold",
              boxShadow: idx === p.pivotIdx ? "0 6px 15px rgba(252, 211, 77, 0.5)" : "0 3px 8px rgba(0,0,0,0.1)",
            }}
          >
            {num}
          </motion.div>
        ))}
      </div>

      {/* After Partition */}
      <div style={{ display: "flex", justifyContent: "center", gap: 18, marginTop: 14 }}>
        {p.after.map((num, idx) => (
          <motion.div
            key={idx}
            style={{
              padding: "14px 20px",
              borderRadius: "10px",
              background: "#93c5fd",
              color: "#1e3a8a",
              fontWeight: 600,
            }}
          >
            {num}
          </motion.div>
        ))}
      </div>

      {/* Explanation */}
      <div
        style={{
          marginTop: 22,
          background: "#dbeafe",
          padding: 14,
          borderRadius: 10,
          fontSize: "15px",
          lineHeight: 1.5,
          fontStyle: "italic",
          color: "#1e40af",
        }}
      >
        <p><strong>Explanation of Pass {p.pass}:</strong></p>
        {p.comparisons.map((c, ci) => (
          <p key={ci}>
            Compare <b>{c.a}</b> with Pivot <b>{c.pivot}</b>:{" "}
            {c.a < c.pivot ? (
              <span style={{ color: "#dc2626" }}>{c.a} goes left of pivot</span>
            ) : (
              <span style={{ color: "#16a34a" }}>{c.a} stays right</span>
            )}
          </p>
        ))}
        <p>Pivot <b>{p.pivot}</b> is now at index <b>{p.pivotIdx}</b>.</p>
        <p><strong>Result after Pass {p.pass}:</strong> {p.after.join(", ")}</p>
      </div>
    </motion.div>
  ))}
</AnimatePresence>

        </div>

        {/* General Explanation */}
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
            <h3 style={{ color: "#b45309" }}>📘 Quick Sort:</h3>
            <ul>
              <li>Quick Sort is a **divide and conquer** algorithm.</li>
              <li>
                It selects a pivot, partitions the array into two parts: smaller
                elements to the left, greater to the right.
              </li>
              <li>
                Recursively applies this partitioning on subarrays until the
                whole array is sorted.
              </li>
              <li>Average time complexity: O(N log N).</li>
              <li>Worst-case (already sorted input): O(N²).</li>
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

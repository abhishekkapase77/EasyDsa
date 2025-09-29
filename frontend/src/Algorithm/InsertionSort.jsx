import React, { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../component/navbar";
import Footer from "../component/Footer";

/* Generate insertion sort passes with detailed explanations */
function generateInsertionPasses(arr) {
  const passes = [];
  const sorted = [];
  let unsorted = [...arr];

  for (let pass = 0; pass < arr.length; pass++) {
    const current = unsorted.shift();
    let tempSorted = [...sorted];
    let explanationSteps = [];
    let insertIndex = tempSorted.length;

    for (let i = tempSorted.length - 1; i >= 0; i--) {
      explanationSteps.push(`Compare ${current} with ${tempSorted[i]}.`);
      if (tempSorted[i] > current) {
        tempSorted[i + 1] = tempSorted[i];
        insertIndex = i;
        explanationSteps.push(`${tempSorted[i]} is greater than ${current}, so shift ${tempSorted[i]} to the right.`);
      } else {
        explanationSteps.push(`${tempSorted[i]} is not greater than ${current}, so no shift needed.`);
        break;
      }
    }

    tempSorted[insertIndex] = current;
    explanationSteps.push(`Insert ${current} at position ${insertIndex}.`);

    passes.push({
      pass: pass + 1,
      sorted: [...tempSorted],
      unsorted: [...unsorted],
      explanations: explanationSteps,
    });

    sorted.length = 0;
    sorted.push(...tempSorted);
  }

  return passes;
}

const insertionSortInfo = (
  <div>
    <p>Insertion Sort builds the sorted array one element at a time:</p>
    <ol>
      <li>Pick the first element from the unsorted array.</li>
      <li>Compare it with each element in the sorted array from right to left.</li>
      <li>Shift any element that is greater than the current element to the right.</li>
      <li>Insert the current element at the correct position in the sorted array.</li>
      <li>Repeat until the unsorted array is empty.</li>
      <li>
        <strong>Key Points:</strong>
        <ul>
          <li>Time Complexity: Best O(n), Average O(n²), Worst O(n²)</li>
          <li>Space Complexity: O(1), in-place</li>
          <li>Stable: preserves relative order of equal elements</li>
        </ul>
      </li>
    </ol>
  </div>
);

const insertionCodeExamples = {
  C: `// Insertion sort
#include <stdio.h>
int main()
{
    int a[10],N,i,j,temp;
    printf("\\nHow much elements do you want to store on array:");
    scanf("%d",&N);
    printf("\\nEnter Array Elements:");
    for(i=0;i<N;i++)
    {       
        scanf("%d",&a[i]);
    } 
    for(i=1;i<N;i++)
    {      
        temp=a[i];                 
        for(j=i-1;j>=0&&a[j]>temp;j--){   
            a[j+1]=a[j];
        }
        a[j+1]=temp;
    }
    printf("\\nYour Array Elements:");
    for(i=0;i<N;i++){
        printf("\\t%d",a[i]);
    }
    return 0;
}`,
  "C++": `#include <iostream>
using namespace std;
int main(){
    int n;
    cout<<"Enter number of elements: ";
    cin>>n;
    int a[n];
    cout<<"Enter elements: ";
    for(int i=0;i<n;i++) cin>>a[i];
    for(int i=1;i<n;i++){
        int key = a[i];
        int j = i-1;
        while(j>=0 && a[j]>key){
            a[j+1]=a[j];
            j--;
        }
        a[j+1]=key;
    }
    cout<<"Sorted array: ";
    for(int i=0;i<n;i++) cout<<a[i]<<" ";
}`,
  Java: `import java.util.Scanner;
class InsertionSort {
    public static void main(String[] args){
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter number of elements: ");
        int n = sc.nextInt();
        int[] a = new int[n];
        System.out.println("Enter elements:");
        for(int i=0;i<n;i++) a[i]=sc.nextInt();
        for(int i=1;i<n;i++){
            int key = a[i];
            int j = i-1;
            while(j>=0 && a[j]>key){
                a[j+1]=a[j];
                j--;
            }
            a[j+1]=key;
        }
        System.out.print("Sorted array: ");
        for(int i=0;i<n;i++) System.out.print(a[i]+" ");
    }
}`,
  Python: `n = int(input("Enter number of elements: "))
a = list(map(int,input("Enter elements: ").split()))
for i in range(1,n):
    key = a[i]
    j = i-1
    while j>=0 and a[j]>key:
        a[j+1]=a[j]
        j-=1
    a[j+1]=key
print("Sorted array:", *a)`
};

export default function InsertionSortPasses() {
  const [input, setInput] = useState("19 2 27 3 7 5 31");
  const [passes, setPasses] = useState([]);
  const [activeTab, setActiveTab] = useState("C");

  const handleStart = () => {
    const arr = input
      .trim()
      .split(/[\s,]+/)
      .map(Number)
      .filter((x) => !isNaN(x));
    setPasses(generateInsertionPasses(arr));
  };

  return (
    <>
      <Navbar/>
      <div style={{ fontFamily:"Segoe UI, sans-serif", padding:20 }}>

        {/* 1. Documentation / Theory */}
        <div style={{marginBottom:20, padding:16, border:"2px solid #cbd5e1", borderRadius:10, background:"#f1f5f9"}}>
          <h2 style={{fontSize:24, fontWeight:"bold", marginBottom:12}}>📖 Insertion Sort - Theory</h2>
          {insertionSortInfo}
        </div>

        {/* 2. Controls */}
        <div style={{display:"flex", gap:10, justifyContent:"center", marginBottom:20}}>
          <input value={input} onChange={(e)=>setInput(e.target.value)} 
            style={{padding:8, fontSize:16, border:"2px solid #4b5563", borderRadius:6, minWidth:300}}/>
          <button onClick={handleStart} 
            style={{padding:"8px 16px", background:"#2563eb", color:"white", border:"none", borderRadius:6, fontWeight:"bold"}}>Start Sorting</button>
        </div>

        {/* 3. Visualization of Passes */}
        <div>
          {passes.map((p, pi)=>(
            <div key={pi} style={{border:"2px solid #e5e7eb", borderRadius:10, padding:12, marginBottom:14, background:"#fff"}}>
              <h3>Pass-{p.pass}</h3>
              <div style={{display:"flex", gap:20, justifyContent:"center", alignItems:"center", marginBottom:6}}>
                <div style={{display:"flex", gap:8, alignItems:"center"}}>
                  <strong>Sorted:</strong>
                  {p.sorted.map((num, idx)=>(
                    <motion.span key={idx} animate={{scale:1}} style={{padding:"6px 10px", background:"#a7f3d0", borderRadius:6, fontWeight:600}}>{num}</motion.span>
                  ))}
                </div>
                <div style={{display:"flex", gap:8, alignItems:"center"}}>
                  <strong>Unsorted:</strong>
                  {p.unsorted.map((num, idx)=>(
                    <motion.span key={idx} style={{padding:"6px 10px", background:"#fcd34d", borderRadius:6, fontWeight:600}}>{num}</motion.span>
                  ))}
                </div>
              </div>
              <div style={{marginTop:4, fontSize:14, textAlign:"center"}}>
                {p.explanations.join(" ")}
              </div>
            </div>
          ))}
        </div>

        {/* 4. Code Tabs */}
        <div style={{marginTop:20, padding:16, border:"2px solid #cbd5e1", borderRadius:10, background:"#f8fafc"}}>
          <h3 style={{fontSize:20, fontWeight:"bold", marginBottom:12}}>💻 Code Examples</h3>
          <div style={{display:"flex", gap:10, marginBottom:12}}>
            {["C","C++","Java","Python"].map(lang=>(
              <button key={lang} onClick={()=>setActiveTab(lang)} 
                style={{padding:"6px 12px", borderRadius:6, border:"none", background:activeTab===lang?"#2563eb":"#e5e7eb", color:activeTab===lang?"white":"#1f2937", fontWeight:"bold"}}>{lang}</button>
            ))}
          </div>
          <div className="bg-black text-green-400">
          <pre style={{background:"#f1f5f9", padding:12, borderRadius:6, overflowX:"auto"}}>{insertionCodeExamples[activeTab]}</pre>
        </div>
        </div>

      </div>
      <Footer/>
    </>
  );
}

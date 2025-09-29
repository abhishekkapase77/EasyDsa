import React, { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../component/navbar";
import Footer from "../component/Footer";
// Tab Panel Component
function CodeTabs({ codes }) {
  const [activeTab, setActiveTab] = useState("C");

  return (
    <div className="mt-6">
      <div className="flex gap-2 border-b">
        {Object.keys(codes).map((lang) => (
          <button
            key={lang}
            onClick={() => setActiveTab(lang)}
            className={`px-4 py-2 font-medium ${
              activeTab === lang
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-600"
            }`}
          >
            {lang}
          </button>
        ))}
      </div>
      <pre className="bg-gray-900 text-green-200 p-4 rounded-b-lg overflow-x-auto text-sm mt-2">
        <code>{codes[activeTab]}</code>
      </pre>
    </div>
  );
}

export default function CircularQueueVisualizer() {
  const MAX = 5; // fixed size circular queue
  const [queue, setQueue] = useState(Array(MAX).fill(null));
  const [front, setFront] = useState(-1);
  const [rear, setRear] = useState(-1);
  const [input, setInput] = useState("");
  const [steps, setSteps] = useState([]);
  const [error, setError] = useState("");

  const isFull = () =>
    (front === 0 && rear === MAX - 1) || (rear + 1) % MAX === front;

  const isEmpty = () => front === -1;

  const enqueue = () => {
    setError("");
    if (!input) {
      setError("Please enter a value to enqueue");
      return;
    }
    if (isFull()) {
      setError("Queue Overflow (Circular Queue is Full)");
      return;
    }
    let newQueue = [...queue];
    let newRear = (rear + 1) % MAX;
    newQueue[newRear] = input;

    if (front === -1) setFront(0);
    setRear(newRear);
    setQueue(newQueue);
    setSteps([...steps, { type: "enqueue", value: input }]);
    setInput("");
  };

  const dequeue = () => {
    setError("");
    if (isEmpty()) {
      setError("Queue Underflow (Circular Queue is Empty)");
      return;
    }
    let newQueue = [...queue];
    const dequeued = newQueue[front];
    newQueue[front] = null;

    if (front === rear) {
      setFront(-1);
      setRear(-1);
    } else {
      setFront((front + 1) % MAX);
    }
    setQueue(newQueue);
    setSteps([...steps, { type: "dequeue", value: dequeued }]);
  };

  // Code snippets
  const codes = {
    C: `#include<stdio.h>
#include<conio.h>
#define MAX 10
int data[MAX],rear, front; 
void initialize(); 
int empty(); 
int full(); 
void insertion(); 
void deletion(); 
void print(); 
void main() 
{ 
 int ch; 
 clrscr();
 initialize(); 
 do
 { 
 printf("\\n ***Circular QUEUE OPERATIONS"); 
 printf("\\n 1. Insertion");
 printf("\\n 2. Deletion"); 
 printf("\\n 3. Print"); 
 printf("\\n 4. EXIT"); 
 printf("\\n Enter your choice: "); 
 scanf("%d", &ch); 
 
 switch (ch) 
 { 
 case 1: if(full()==0) insertion(); 
         else printf("\\nQueue is Full!!!"); 
         break; 
 case 2: if(empty()==0) deletion(); 
         else printf("\\nQueue is Empty!!!"); 
         break; 
 case 3: print(); 
         break; 
 case 4: break; 
 default: printf("Invalid choice"); 
 } 
 } while(ch!=4); 
 getch(); 
} 
void initialize() { rear=front=-1; } 
int full() { return ((rear+1)%MAX==front); } 
int empty() { return (rear==-1); } 
void insertion() { 
 int x; 
 printf("Enter data: "); 
 scanf("%d",&x); 
 if(rear==-1) rear=front=0; 
 else rear=(rear+1)%MAX; 
 data[rear]=x; 
} 
void deletion() { 
 int x=data[front]; 
 if(front==rear) rear=front=-1; 
 else front=(front+1)%MAX; 
 printf("\\nDeleted data= %d",x); 
} 
void print() { 
 int i; 
 if(front==-1) printf("\\nQueue is Empty!!!"); 
 else { 
   i=front; 
   printf("\\nQueue data: "); 
   do { 
     printf("%d\\t",data[i]); 
     i=(i+1)%MAX; 
   } while(i!=rear); 
   printf("%d\\t",data[i]); 
 } 
}`, 
    "C++": `// Circular Queue in C++
#include <iostream>
#define MAX 10
using namespace std;

int data[MAX], rear=-1, front=-1;

bool isFull() { return ((rear+1)%MAX == front); }
bool isEmpty() { return (rear == -1); }

void enqueue(int x) {
  if(isFull()) { cout << "Queue Full!"; return; }
  if(rear==-1) rear=front=0;
  else rear=(rear+1)%MAX;
  data[rear]=x;
}

void dequeue() {
  if(isEmpty()) { cout << "Queue Empty!"; return; }
  cout << "Deleted: " << data[front] << endl;
  if(front==rear) rear=front=-1;
  else front=(front+1)%MAX;
}

void print() {
  if(isEmpty()) { cout << "Queue Empty!"; return; }
  int i=front;
  cout << "Queue: ";
  do {
    cout << data[i] << " ";
    i=(i+1)%MAX;
  } while(i!=rear);
  cout << data[i] << endl;
}

int main() {
  enqueue(10); enqueue(20); enqueue(30);
  print();
  dequeue(); print();
  return 0;
}`,
    Java: `// Circular Queue in Java
class CircularQueue {
    int MAX = 10;
    int[] data = new int[MAX];
    int front = -1, rear = -1;

    boolean isFull() { return (front == (rear+1)%MAX); }
    boolean isEmpty() { return (front == -1); }

    void enqueue(int x) {
        if(isFull()) { System.out.println("Queue Full!"); return; }
        if(rear==-1) rear=front=0;
        else rear=(rear+1)%MAX;
        data[rear]=x;
    }

    void dequeue() {
        if(isEmpty()) { System.out.println("Queue Empty!"); return; }
        System.out.println("Deleted: " + data[front]);
        if(front==rear) rear=front=-1;
        else front=(front+1)%MAX;
    }

    void print() {
        if(isEmpty()) { System.out.println("Queue Empty!"); return; }
        int i=front;
        System.out.print("Queue: ");
        do {
            System.out.print(data[i]+" ");
            i=(i+1)%MAX;
        } while(i!=rear);
        System.out.println(data[i]);
    }

    public static void main(String[] args) {
        CircularQueue q=new CircularQueue();
        q.enqueue(10); q.enqueue(20); q.enqueue(30);
        q.print();
        q.dequeue(); q.print();
    }
}`,
    Python: `# Circular Queue in Python
MAX = 10
data = [None]*MAX
front = -1
rear = -1

def isFull():
    return (front == (rear+1)%MAX)

def isEmpty():
    return (front == -1)

def enqueue(x):
    global front, rear
    if isFull():
        print("Queue Full!"); return
    global data
    if rear == -1:
        front = rear = 0
    else:
        rear = (rear+1)%MAX
    data[rear] = x

def dequeue():
    global front, rear
    if isEmpty():
        print("Queue Empty!"); return
    print("Deleted:", data[front])
    if front == rear:
        front = rear = -1
    else:
        front = (front+1)%MAX

def printQueue():
    if isEmpty():
        print("Queue Empty!"); return
    i = front
    print("Queue:", end=" ")
    while i != rear:
        print(data[i], end=" ")
        i = (i+1)%MAX
    print(data[i])

enqueue(10); enqueue(20); enqueue(30)
printQueue()
dequeue(); printQueue()`
  };

  return (
    <>
    <Navbar/>
    <div className="p-6 max-w-5xl mx-auto font-sans">
      <h1 className="text-2xl font-bold mb-4">Circular Queue Visualizer</h1>

      {/* Input Section */}
      <div className="bg-white p-4 rounded-lg shadow mb-6 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="border rounded p-2 flex-1"
          placeholder="Enter value to enqueue"
        />
        <button
          onClick={enqueue}
          className="px-4 py-2 bg-green-600 text-white rounded"
        >
          Enqueue
        </button>
        <button
          onClick={dequeue}
          className="px-4 py-2 bg-red-600 text-white rounded"
        >
          Dequeue
        </button>
      </div>
      {error && <div className="mb-6 text-red-600">{error}</div>}

      {/* Visualization */}
      <div className="bg-white p-4 rounded-lg shadow mb-6">
        <h2 className="font-semibold mb-3">Circular Queue</h2>
        <div className="grid grid-cols-5 gap-2">
          {queue.map((val, idx) => {
            const isFront = idx === front;
            const isRear = idx === rear;
            return (
              <motion.div
                key={idx}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className={`w-20 h-20 flex flex-col items-center justify-center border rounded 
                  ${isFront ? "bg-yellow-300 border-yellow-500 shadow-lg" : ""}
                  ${isRear ? "bg-blue-300 border-blue-500 shadow-lg" : ""}
                  ${!isFront && !isRear ? "bg-gray-100 border-gray-300" : ""}`}
              >
                <div className="text-xs text-gray-500">{idx}</div>
                <div className="font-medium">{val !== null ? val : "-"}</div>
                <div className="text-[10px] text-gray-400">
                  {isFront ? "Front" : isRear ? "Rear" : ""}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* History */}
      <div className="bg-white p-4 rounded-lg shadow mb-6">
        <h2 className="font-semibold mb-3">Operations History</h2>
        {steps.length === 0 && (
          <div className="text-gray-500 text-sm">No operations yet.</div>
        )}
        <ul className="list-disc pl-6 space-y-1 text-sm text-gray-700">
          {steps.map((step, i) => (
            <li key={i}>
              {step.type === "enqueue"
                ? `Enqueued "${step.value}"`
                : `Dequeued "${step.value}"`}
            </li>
          ))}
        </ul>
      </div>

      {/* Documentation */}
      <div className="bg-white p-4 rounded-lg shadow mb-6">
        <h2 className="font-semibold mb-3">Documentation</h2>
        <ul className="list-disc pl-6 space-y-2 text-sm text-gray-700">
          <li>
            Circular Queue is a linear data structure that follows FIFO but
            connects the end back to the start.
          </li>
          <li>Helps efficiently utilize memory by reusing freed slots.</li>
          <li>
            Insertion happens at <b>Rear</b>, and deletion happens at{" "}
            <b>Front</b>.
          </li>
          <li>Front and Rear wrap around using modulo operation.</li>
          <li>
            Applications: CPU scheduling, buffering in networks, memory
            management.
          </li>
        </ul>
      </div>

      {/* Code Tabs */}
      <div className=" </div>">
      <CodeTabs codes={codes} />
    </div>
    </div>
    <Footer/>
    </>
  );
}

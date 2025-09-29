import React, { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../component/navbar";
import Footer from "../component/Footer";

export default function QueueVisualizer() {
  const MAX = 5; // queue capacity
  const [input, setInput] = useState("");
  const [queue, setQueue] = useState([]);
  const [steps, setSteps] = useState([]);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("c");

  const codes = {
    c: `#include <stdio.h>
#define MAX 5
int queue[MAX], front = -1, rear = -1;

void enqueue(int x) {
    if (rear == MAX - 1) {
        printf("Queue Overflow\\n");
        return;
    }
    if (front == -1) front = 0;
    queue[++rear] = x;
}

void dequeue() {
    if (front == -1 || front > rear) {
        printf("Queue Underflow\\n");
        return;
    }
    printf("Dequeued: %d\\n", queue[front++]);
}

void display() {
    if (front == -1 || front > rear) {
        printf("Queue is empty\\n");
        return;
    }
    printf("Queue: ");
    for (int i = front; i <= rear; i++) {
        printf("%d ", queue[i]);
    }
    printf("\\n");
}

int main() {
    enqueue(10);
    enqueue(20);
    enqueue(30);
    display();
    dequeue();
    display();
    return 0;
}`, 

    cpp: `#include <iostream>
using namespace std;
#define MAX 5
int queue[MAX], front = -1, rear = -1;

void enqueue(int x) {
    if (rear == MAX - 1) {
        cout << "Queue Overflow" << endl;
        return;
    }
    if (front == -1) front = 0;
    queue[++rear] = x;
}

void dequeue() {
    if (front == -1 || front > rear) {
        cout << "Queue Underflow" << endl;
        return;
    }
    cout << "Dequeued: " << queue[front++] << endl;
}

void display() {
    if (front == -1 || front > rear) {
        cout << "Queue is empty" << endl;
        return;
    }
    cout << "Queue: ";
    for (int i = front; i <= rear; i++) {
        cout << queue[i] << " ";
    }
    cout << endl;
}

int main() {
    enqueue(10);
    enqueue(20);
    enqueue(30);
    display();
    dequeue();
    display();
    return 0;
}`, 

    java: `import java.util.*;
class QueueDemo {
    static int MAX = 5;
    static int[] queue = new int[MAX];
    static int front = -1, rear = -1;

    static void enqueue(int x) {
        if (rear == MAX - 1) {
            System.out.println("Queue Overflow");
            return;
        }
        if (front == -1) front = 0;
        queue[++rear] = x;
    }

    static void dequeue() {
        if (front == -1 || front > rear) {
            System.out.println("Queue Underflow");
            return;
        }
        System.out.println("Dequeued: " + queue[front++]);
    }

    static void display() {
        if (front == -1 || front > rear) {
            System.out.println("Queue is empty");
            return;
        }
        System.out.print("Queue: ");
        for (int i = front; i <= rear; i++) {
            System.out.print(queue[i] + " ");
        }
        System.out.println();
    }

    public static void main(String[] args) {
        enqueue(10);
        enqueue(20);
        enqueue(30);
        display();
        dequeue();
        display();
    }
}`, 

    python: `MAX = 5
queue = []
def enqueue(x):
    if len(queue) == MAX:
        print("Queue Overflow")
    else:
        queue.append(x)

def dequeue():
    if len(queue) == 0:
        print("Queue Underflow")
    else:
        print("Dequeued:", queue.pop(0))

def display():
    if len(queue) == 0:
        print("Queue is empty")
    else:
        print("Queue:", queue)

enqueue(10)
enqueue(20)
enqueue(30)
display()
dequeue()
display()`
  };

  // Enqueue operation
  const enqueue = () => {
    setError("");
    if (!input) {
      setError("Please enter a value to enqueue");
      return;
    }
    if (queue.length >= MAX) {
      setError(`Queue Overflow: capacity is ${MAX}`);
      return;
    }
    const newQueue = [...queue, input];
    setQueue(newQueue);
    setSteps([...steps, { type: "enqueue", value: input }]);
    setInput("");
  };

  // Dequeue operation
  const dequeue = () => {
    setError("");
    if (queue.length === 0) {
      setError("Queue Underflow: queue is empty");
      return;
    }
    const dequeued = queue[0];
    const newQueue = queue.slice(1);
    setQueue(newQueue);
    setSteps([...steps, { type: "dequeue", value: dequeued }]);
  };

  return (
    <>
      <Navbar />
      <div className="p-6 max-w-5xl mx-auto font-sans">
        <h1 className="text-2xl font-bold mb-4">Simple Queue Visualizer</h1>

        {/* Documentation (moved to top) */}
        <div className="bg-white p-4 rounded-lg shadow mb-6">
          <h2 className="font-semibold mb-3">Documentation</h2>
          <ul className="list-disc pl-6 space-y-2 text-sm text-gray-700">
            <li>Queue is a linear data structure based on FIFO (First In First Out).</li>
            <li>Insertion happens at the rear, and deletion happens at the front.</li>
            <li>New elements are always added at the end of the queue.</li>
            <li>Elements are always removed from the beginning of the queue.</li>
            <li>
              This implementation has a <strong>fixed capacity of {MAX}</strong>.
            </li>
            <li>
              Real-life examples: people standing in line at a ticket counter, printer job scheduling.
            </li>
          </ul>
        </div>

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

        {/* Queue Visualization */}
        <div className="bg-white p-4 rounded-lg shadow mb-6">
          <h2 className="font-semibold mb-3">Queue</h2>
          <div className="flex gap-2 overflow-x-auto">
            {queue.length === 0 && (
              <div className="text-gray-500">Queue is empty</div>
            )}
            {queue.map((val, idx) => {
              const isFront = idx === 0;
              const isRear = idx === queue.length - 1;
              return (
                <motion.div
                  key={idx}
                  layout
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  className={`w-16 h-16 flex flex-col items-center justify-center border rounded 
                    ${isFront ? "bg-yellow-300 border-yellow-500 shadow-lg" : ""}
                    ${isRear ? "bg-blue-300 border-blue-500 shadow-lg" : ""}
                    ${
                      !isFront && !isRear
                        ? "bg-gray-100 border-gray-300"
                        : ""
                    }`}
                >
                  <div className="text-xs text-gray-500">{idx}</div>
                  <div className="font-medium">{val}</div>
                  <div className="text-[10px] text-gray-400">
                    {isFront ? "Front" : isRear ? "Rear" : ""}
                  </div>
                </motion.div>
              );
            })}
          </div>
          <div className="mt-2 text-sm text-gray-600">
            Capacity: {queue.length}/{MAX}
          </div>
        </div>

        {/* Operations History */}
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

        {/* Code Tabs */}
        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="font-semibold mb-3">Sample Queue Implementations</h2>
          <div className="border-b mb-3 flex gap-2">
            {["c", "cpp", "java", "python"].map((lang) => (
              <button
                key={lang}
                onClick={() => setActiveTab(lang)}
                className={`px-3 py-1 rounded ${
                  activeTab === lang ? "bg-blue-600 text-white" : "bg-gray-100"
                }`}
              >
                {lang.toUpperCase()}
              </button>
            ))}
          </div>
          <div className="p-2 bg-black text-green-400 rounded">
            <pre className="whitespace-pre-wrap text-sm overflow-x-auto">
              <code>{codes[activeTab]}</code>
            </pre>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

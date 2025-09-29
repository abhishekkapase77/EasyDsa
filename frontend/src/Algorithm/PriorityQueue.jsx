import React, { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../component/navbar";
import Footer from "../component/Footer";
export default function PriorityQueueVisualizer() {
  const MAX = 5; // fixed queue size
  const [queue, setQueue] = useState([]); // stores {value, priority}
  const [value, setValue] = useState("");
  const [steps, setSteps] = useState([]);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("c");

  // Code snippets
   const codes = {
    c: `#include <stdio.h>
#include <conio.h>
#define MAX 10

int data[MAX], rear, front;

void initialize();
int empty();
int full();
void insertion();
void deletion();
void print();

int main() {
    int ch;
    clrscr();
    initialize();
    do {
        printf("\\n ***PRIORITY QUEUE OPERATIONS***");
        printf("\\n 1. Insertion");
        printf("\\n 2. Deletion");
        printf("\\n 3. Print");
        printf("\\n 4. EXIT");
        printf("\\n Enter your choice: ");
        scanf("%d", &ch);

        switch (ch) {
            case 1: if(full()==0) insertion();
                    else printf("\\nQueue is Full!!!");
                    break;
            case 2: if(empty()==0) deletion();
                    else printf("\\nQueue is Empty!!!");
                    break;
            case 3: print(); break;
            case 4: break;
            default: printf("Invalid choice");
        }
    } while (ch!=4);
    return 0;
}

void initialize() { rear=-1; front=0; }
int full() { return (rear==MAX-1); }
int empty() { return (rear==-1); }

// insertion keeps higher number first
void insertion() {
    int x;
    printf("Enter data to insert: ");
    scanf("%d",&x);
    if (rear==-1) {
        rear=0; data[rear]=x;
    } else {
        int i=rear;
        while (i>=0 && data[i]<x) {
            data[i+1]=data[i];
            i--;
        }
        data[i+1]=x;
        rear++;
    }
}

void deletion() {
    if(empty()) { printf("\\nQueue is Empty!!!"); return; }
    int x=data[front];
    for(int i=0;i<rear;i++) data[i]=data[i+1];
    rear--; if(rear<0) rear=-1;
    printf("\\nDeleted data=%d",x);
}

void print() {
    if(front==-1 || rear==-1) printf("\\nQueue is Empty!!!");
    else {
        printf("\\nQueue data: ");
        for(int i=front;i<=rear;i++) printf("%d\\t",data[i]);
    }
}`,
    cpp: `#include <iostream>
#define MAX 10
using namespace std;

int data[MAX], rear, front;

void initialize(){ rear=-1; front=0; }
bool empty(){ return rear==-1; }
bool full(){ return rear==MAX-1; }

void insertion() {
    int x;
    cout<<"Enter data to insert: ";
    cin>>x;
    if (rear==-1) { rear=0; data[rear]=x; }
    else {
        int i=rear;
        while(i>=0 && data[i]<x){ data[i+1]=data[i]; i--; }
        data[i+1]=x; rear++;
    }
}

void deletion() {
    if(empty()){ cout<<"Queue is Empty!!!"; return; }
    int x=data[front];
    for(int i=0;i<rear;i++) data[i]=data[i+1];
    rear--; if(rear<0) rear=-1;
    cout<<"Deleted data= "<<x;
}

void print() {
    if(front==-1 || rear==-1) cout<<"Queue is Empty!!!";
    else {
        cout<<"Queue data: ";
        for(int i=front;i<=rear;i++) cout<<data[i]<<"\\t";
    }
}

int main(){
    int ch; initialize();
    do{
        cout<<"\\n***PRIORITY QUEUE OPERATIONS***";
        cout<<"\\n1. Insertion\\n2. Deletion\\n3. Print\\n4. EXIT\\nEnter choice: ";
        cin>>ch;
        switch(ch){
            case 1: if(!full()) insertion(); else cout<<"Queue Full!"; break;
            case 2: if(!empty()) deletion(); else cout<<"Queue Empty!"; break;
            case 3: print(); break;
            case 4: break;
            default: cout<<"Invalid choice";
        }
    } while(ch!=4);
    return 0;
}`,
    java: `import java.util.Scanner;

public class PriorityQueueDemo {
    static final int MAX=10;
    static int[] data=new int[MAX];
    static int rear, front;

    static void initialize(){ rear=-1; front=0; }
    static boolean empty(){ return rear==-1; }
    static boolean full(){ return rear==MAX-1; }

    static void insertion(Scanner sc){
        System.out.print("Enter data to insert: ");
        int x=sc.nextInt();
        if(rear==-1){ rear=0; data[rear]=x; }
        else{
            int i=rear;
            while(i>=0 && data[i]<x){ data[i+1]=data[i]; i--; }
            data[i+1]=x; rear++;
        }
    }

    static void deletion(){
        if(empty()){ System.out.println("Queue Empty!!!"); return; }
        int x=data[front];
        for(int i=0;i<rear;i++) data[i]=data[i+1];
        rear--; if(rear<0) rear=-1;
        System.out.println("Deleted data= "+x);
    }

    static void print(){
        if(front==-1||rear==-1) System.out.println("Queue Empty!!!");
        else {
            System.out.print("Queue data: ");
            for(int i=front;i<=rear;i++) System.out.print(data[i]+"\\t");
            System.out.println();
        }
    }

    public static void main(String[] args){
        Scanner sc=new Scanner(System.in);
        initialize();
        int ch;
        do{
            System.out.println("\\n***PRIORITY QUEUE OPERATIONS***");
            System.out.println("1. Insertion\\n2. Deletion\\n3. Print\\n4. EXIT");
            System.out.print("Enter choice: ");
            ch=sc.nextInt();
            switch(ch){
                case 1: if(!full()) insertion(sc); else System.out.println("Queue Full!"); break;
                case 2: if(!empty()) deletion(); else System.out.println("Queue Empty!"); break;
                case 3: print(); break;
                case 4: break;
                default: System.out.println("Invalid choice");
            }
        }while(ch!=4);
    }
}`,
    python: `MAX=10
data=[0]*MAX
rear=-1
front=0

def initialize():
    global rear, front
    rear=-1; front=0

def full(): return rear==MAX-1
def empty(): return rear==-1

def insertion():
    global rear
    x=int(input("Enter data to insert: "))
    if rear==-1:
        rear=0; data[rear]=x
    else:
        i=rear
        while i>=0 and data[i]<x:
            data[i+1]=data[i]; i-=1
        data[i+1]=x; rear+=1

def deletion():
    global rear
    if empty(): print("Queue Empty!!!"); return
    x=data[0]
    for i in range(rear): data[i]=data[i+1]
    rear-=1
    if rear<0: rear=-1
    print("Deleted data=",x)

def print_queue():
    if front==-1 or rear==-1: print("Queue Empty!!!")
    else: print("Queue data:","\\t".join(str(data[i]) for i in range(front,rear+1)))

initialize()
while True:
    print("\\n***PRIORITY QUEUE OPERATIONS***")
    print("1. Insertion\\n2. Deletion\\n3. Print\\n4. EXIT")
    ch=int(input("Enter choice: "))
    if ch==1: 
        if not full(): insertion()
        else: print("Queue Full!")
    elif ch==2: 
        if not empty(): deletion()
        else: print("Queue Empty!")
    elif ch==3: print_queue()
    elif ch==4: break
    else: print("Invalid choice")`
  };
  // Enqueue
  const enqueue = () => {
    setError("");
    if (!value) {
      setError("Enter a number to enqueue.");
      return;
    }
    if (queue.length >= MAX) {
      setError("Priority Queue is FULL!");
      return;
    }
    const num = parseInt(value, 10);
    if (isNaN(num)) {
      setError("Please enter a valid number.");
      return;
    }
    const newItem = { value: num, priority: num };
    const newQueue = [...queue];
    let added = false;
    for (let i = 0; i < newQueue.length; i++) {
      if (newItem.priority > newQueue[i].priority) {
        newQueue.splice(i, 0, newItem);
        added = true;
        break;
      }
    }
    if (!added) newQueue.push(newItem);
    setQueue(newQueue);
    setSteps([...steps, { type: "enqueue", item: newItem }]);
    setValue("");
  };

  // Dequeue
  const dequeue = () => {
    setError("");
    if (queue.length === 0) {
      setError("Priority Queue is EMPTY!");
      return;
    }
    const dequeued = queue[0];
    const newQueue = queue.slice(1);
    setQueue(newQueue);
    setSteps([...steps, { type: "dequeue", item: dequeued }]);
  };

  // Front & Rear pointers
  const front = queue.length > 0 ? 0 : -1;
  const rear = queue.length > 0 ? queue.length - 1 : -1;

  return (
    <>
    <Navbar/>
    <div className="p-6 max-w-6xl mx-auto font-sans">
      <h1 className="text-2xl font-bold mb-4">Priority Queue Visualizer</h1>

      {/* Documentation */}
      <div className="bg-white p-4 rounded-lg shadow mb-6">
        <h2 className="font-semibold mb-3">Documentation</h2>
        <ul className="list-disc pl-6 space-y-2 text-sm text-gray-700">
          <li>A <strong>Priority Queue</strong> is a queue where elements have priorities.</li>
          <li>In this example, <strong>value itself = priority</strong>.</li>
          <li>Higher number = higher priority (served first).</li>
          <li>If equal priority → FIFO order is followed.</li>
          <li>Front → highest priority element, Rear → last element.</li>
          <li>Queue has fixed capacity = {MAX}.</li>
          <li>Full queue → enqueue fails with error.</li>
          <li>Empty queue → dequeue fails with error.</li>
        </ul>
      </div>

      {/* Input */}
      <div className="bg-white p-4 rounded-lg shadow mb-6 flex gap-2">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="border rounded p-2 flex-1"
          placeholder="Enter number (value = priority)"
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
      {error && <div className="mb-6 text-red-600 font-medium">{error}</div>}

      {/* Visualization */}
      <div className="bg-white p-4 rounded-lg shadow mb-6">
        <h2 className="font-semibold mb-3">Priority Queue State</h2>
        {queue.length === 0 && (
          <div className="text-gray-500 text-sm">Queue is empty</div>
        )}

        {/* Front & Rear pointers */}
        <div className="flex gap-4 mb-2">
          {queue.map((_, idx) => (
            <div key={idx} className="w-20 text-center text-xs text-gray-600">
              {idx === front && "Front"}
              {idx === rear && "Rear"}
            </div>
          ))}
        </div>

        {/* Queue blocks */}
        <div className="flex gap-4 overflow-x-auto">
          {queue.map((item, idx) => (
            <motion.div
              key={idx}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className={`w-20 h-20 flex flex-col items-center justify-center border rounded shadow 
                ${idx === front ? "bg-yellow-200 border-yellow-500" : "bg-blue-100 border-blue-500"}`}
            >
              <div className="font-medium">{item.value}</div>
              <div className="text-xs text-gray-600">P={item.priority}</div>
            </motion.div>
          ))}
        </div>

        <div className="mt-2 text-sm text-gray-600">
          Capacity: {queue.length}/{MAX}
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
                ? `Enqueued ${step.item.value} (priority ${step.item.priority})`
                : `Dequeued ${step.item.value} (priority ${step.item.priority})`}
            </li>
          ))}
        </ul>
      </div>


      {/* Code Snippets */}
      <div className="bg-white p-4 rounded-lg shadow">
        <h2 className="font-semibold mb-3">Code Snippets</h2>
        <div className="flex gap-2 border-b mb-3">
          {["c", "cpp", "java", "python"].map((lang) => (
            <button
              key={lang}
              onClick={() => setActiveTab(lang)}
              className={`px-3 py-1 text-sm rounded-t ${
                activeTab === lang
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700"
              }`}
            >
              {lang.toUpperCase()}
            </button>
          ))}
        </div>
        <div className="bg-black text-green-400 p-3 rounded overflow-x-auto">
          <pre className="text-sm whitespace-pre-wrap">
            <code>{codes[activeTab]}</code>
          </pre>
        </div>
      </div>
    </div>
    <Footer/>
    </>
  );
}

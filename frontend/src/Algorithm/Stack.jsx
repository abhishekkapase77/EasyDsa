import React, { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../component/navbar";
import Footer from "../component/Footer";

export default function StackVisualizer() {
  const [input, setInput] = useState("");
  const [stack, setStack] = useState([]);
  const [steps, setSteps] = useState([]);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("c");

  // Push operation
  function pushValue() {
    setError("");
    if (input === "") {
      setError("Please enter a value to push");
      return;
    }
    const newStack = [...stack, input];
    setStack(newStack);
    setSteps([...steps, { type: "push", value: input }]);
    setInput("");
  }

  // Pop operation
  function popValue() {
    if (stack.length === 0) {
      setError("Stack is empty, cannot pop");
      return;
    }
    const popped = stack[stack.length - 1];
    const newStack = stack.slice(0, stack.length - 1);
    setStack(newStack);
    setSteps([...steps, { type: "pop", value: popped }]);
  }

  const codes = {
    c: `#include <stdio.h>
#include <conio.h>
#define MAX 10
int data[MAX], top;
void initialize();
int empty();
int full();
void push();
void pop();
void print();

void main() {
    int ch;
    clrscr();
    initialize();
    do {
        printf("\\n ***STACK OPERATIONS");
        printf("\\n 1. PUSH");
        printf("\\n 2. POP");
        printf("\\n 3. Print");
        printf("\\n 4. EXIT");
        printf("\\n Enter your choice: ");
        scanf("%d", &ch);

        switch(ch) {
            case 1: 
                if(full() == 0) push();
                else printf("\\nStack is Full!!!");
                break;
            case 2: 
                if(empty() == 0) pop();
                else printf("\\nStack is Empty!!!");
                break;
            case 3: print(); break;
            case 4: break;
            default: printf("Invalid choice");
        }
    } while(ch != 4);
    getch();
}

void initialize() { top = -1; }

int full() { return (top == MAX - 1); }

int empty() { return (top == -1); }

void push() {
    int x;
    printf("Enter data to insert: ");
    scanf("%d", &x);
    data[++top] = x;
}

void pop() {
    int x = data[top--];
    printf("\\nData popped= %d", x);
}

void print() {
    int i;
    if(top == -1) printf("\\nStack is Empty!!!");
    else {
        printf("\\nStack data: ");
        for(i = top; i >= 0; i--) printf("%d\\t", data[i]);
    }
}`,
    cpp: `#include <iostream>
using namespace std;
#define MAX 10
int data[MAX], top;

void initialize(){ top = -1; }
bool empty(){ return top == -1; }
bool full(){ return top == MAX - 1; }
void push() { int x; cout << "Enter data to insert: "; cin >> x; data[++top] = x; }
void pop() { if(!empty()) { cout << "Data popped= " << data[top--] << endl; } else cout << "Stack is empty" << endl; }
void print() { if(empty()) cout << "Stack is empty" << endl; else { cout << "Stack data: "; for(int i = top; i >= 0; i--) cout << data[i] << " "; cout << endl; } }

int main() {
    int ch;
    initialize();
    do {
        cout << "\\n***STACK OPERATIONS\\n1. PUSH\\n2. POP\\n3. Print\\n4. EXIT\\nEnter choice: ";
        cin >> ch;
        switch(ch) {
            case 1: if(!full()) push(); else cout << "Stack is Full!!!" << endl; break;
            case 2: pop(); break;
            case 3: print(); break;
            case 4: break;
            default: cout << "Invalid choice" << endl;
        }
    } while(ch != 4);
    return 0;
}`,
    java: `import java.util.Scanner;
class StackExample {
    static final int MAX = 10;
    static int[] data = new int[MAX];
    static int top = -1;

    static void push(int x) { data[++top] = x; }
    static int pop() { return data[top--]; }
    static boolean empty() { return top == -1; }
    static boolean full() { return top == MAX - 1; }
    static void print() { for(int i = top; i >= 0; i--) System.out.print(data[i] + " "); System.out.println(); }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int ch;
        do {
            System.out.println("\\n***STACK OPERATIONS\\n1. PUSH\\n2. POP\\n3. Print\\n4. EXIT\\nEnter choice:");
            ch = sc.nextInt();
            switch(ch) {
                case 1: if(!full()) { System.out.print("Enter value: "); push(sc.nextInt()); } else System.out.println("Stack is Full"); break;
                case 2: if(!empty()) System.out.println("Popped: " + pop()); else System.out.println("Stack is Empty"); break;
                case 3: print(); break;
                case 4: break;
                default: System.out.println("Invalid choice");
            }
        } while(ch != 4);
    }
}`,
    python: `MAX = 10
data = []

def push(x): data.append(x)
def pop(): return data.pop() if data else None
def empty(): return len(data) == 0
def full(): return len(data) == MAX
def print_stack(): print(data[::-1])

while True:
    print("\\n***STACK OPERATIONS\\n1. PUSH\\n2. POP\\n3. Print\\n4. EXIT")
    ch = int(input("Enter choice: "))
    if ch == 1:
        if not full(): push(int(input("Enter value: ")))
        else: print("Stack is Full")
    elif ch == 2:
        if not empty(): print("Popped:", pop())
        else: print("Stack is Empty")
    elif ch == 3: print_stack()
    elif ch == 4: break
    else: print("Invalid choice")`
  };

  return (
    <>
      <Navbar />
      <div className="p-6 max-w-4xl mx-auto font-sans">
        <h1 className="text-2xl font-bold mb-4">Stack Visualizer</h1>

        {/* Documentation */}
        <div className="bg-white p-4 rounded-lg shadow mb-6">
          <h2 className="font-semibold mb-3">Documentation</h2>
          <ul className="list-disc pl-6 space-y-2 text-sm text-gray-700">
            <li>Stack is a linear data structure in which the operations are performed based on LIFO or FILO principle.</li>
            <li>A collection of similar data items in which both insertion and deletion operations are performed based on LIFO or FILO principle.</li>
            <li>In a stack, adding and removing of elements is performed at a single position which is known as "Top".</li>
            <li>New element is added at the top of the stack and an element is removed from the top of the stack.</li>
            <li>The insertion and deletion operations are performed based on LIFO (Last In First Out) manner.</li>
            <li>Push operation is used to insert and pop operation is used to delete elements.</li>
            <li>Top variable holds the index of the topmost element. Initial value is -1.</li>
            <li>Examples: Plates stacked in a cafeteria, Books on a table one after another.</li>
          </ul>
        </div>

        {/* Input Section (moved here below Documentation) */}
        <div className="bg-white p-4 rounded-lg shadow mb-6">
          <div className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="border rounded p-2 flex-1"
              placeholder="Enter value to push"
            />
            <button
              onClick={pushValue}
              className="px-4 py-2 bg-green-600 text-white rounded"
            >
              Push
            </button>
            <button
              onClick={popValue}
              className="px-4 py-2 bg-red-600 text-white rounded"
            >
              Pop
            </button>
          </div>
          {error && <div className="mt-2 text-red-600 text-sm">{error}</div>}
        </div>

        {/* Stack Visualization */}
        <div className="bg-white p-4 rounded-lg shadow mb-6">
          <h2 className="font-semibold mb-3">Stack</h2>
          <div className="flex flex-col-reverse gap-2">
            {stack.map((val, idx) => {
              const isTop = idx === stack.length - 1;
              return (
                <motion.div
                  key={idx}
                  layout
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  className={`w-full h-12 flex items-center justify-center border rounded 
                  ${isTop ? "bg-yellow-300 border-yellow-500 shadow-lg" : "bg-gray-100 border-gray-300"}`}
                >
                  <div className="font-medium">{val}</div>
                  {isTop && <div className="text-xs text-gray-500 ml-2">top</div>}
                </motion.div>
              );
            })}
            {stack.length === 0 && (
              <div className="text-sm text-gray-500">Stack is empty</div>
            )}
          </div>
        </div>

        {/* Operations History */}
        <div className="bg-white p-4 rounded-lg shadow mb-6">
          <h2 className="font-semibold mb-3">Operations History</h2>
          {steps.length === 0 && (
            <div className="text-sm text-gray-500">No operations yet.</div>
          )}
          <ul className="list-disc pl-6 space-y-1 text-sm text-gray-700">
            {steps.map((step, i) => (
              <li key={i}>
                {step.type === "push"
                  ? `Pushed "${step.value}" onto the stack`
                  : `Popped "${step.value}" from the stack`}
              </li>
            ))}
          </ul>
        </div>

        {/* Code Tabs */}
        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="font-semibold mb-3">Sample Code (Click Tabs)</h2>
          <div className="border-b mb-3">
            <nav className="flex gap-2">
              {["c", "cpp", "java", "python"].map((lang) => (
                <button
                  key={lang}
                  onClick={() => setActiveTab(lang)}
                  className={`px-3 py-1 rounded ${
                    activeTab === lang
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100"
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </nav>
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

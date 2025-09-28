// CircularLinkedListVisualizer.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Navbar from "../component/navbar";
import Footer from "../component/Footer";
/*
  CircularLinkedListVisualizer
  - Enter value in the input field and use any operation button.
  - Explanations appear in a learner-friendly, step-by-step format.
  - Visualization shows nodes in a row and a curved SVG from tail -> head.
*/

const codeSnippets = {
    c: `#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node* next;
};

struct Node* createNode(int data) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = data;
    newNode->next = NULL;
    return newNode;
}

void insertAtBeginning(struct Node** head, int data) {
    struct Node* newNode = createNode(data);
    newNode->next = *head;
    *head = newNode;
}

void insertAtEnd(struct Node** head, int data) {
    struct Node* newNode = createNode(data);
    if (*head == NULL) {
        *head = newNode;
        return;
    }
    struct Node* temp = *head;
    while (temp->next != NULL) temp = temp->next;
    temp->next = newNode;
}

void deleteNode(struct Node** head, int key) {
    struct Node* temp = *head, *prev = NULL;
    if (temp != NULL && temp->data == key) {
        *head = temp->next;
        free(temp);
        return;
    }
    while (temp != NULL && temp->data != key) {
        prev = temp;
        temp = temp->next;
    }
    if (temp == NULL) return;
    prev->next = temp->next;
    free(temp);
}

void traverse(struct Node* head) {
    while (head != NULL) {
        printf("%d -> ", head->data);
        head = head->next;
    }
    printf("NULL\\n");
}

int main() {
    struct Node* head = NULL;
    insertAtEnd(&head, 10);
    insertAtBeginning(&head, 5);
    insertAtEnd(&head, 20);
    traverse(head);
    deleteNode(&head, 10);
    traverse(head);
    return 0;
}`,
    cpp: `#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
    Node(int val) : data(val), next(nullptr) {}
};

class LinkedList {
    Node* head;
public:
    LinkedList() : head(nullptr) {}
    
    void insertAtBeginning(int val) {
        Node* newNode = new Node(val);
        newNode->next = head;
        head = newNode;
    }
    
    void insertAtEnd(int val) {
        Node* newNode = new Node(val);
        if (!head) {
            head = newNode;
            return;
        }
        Node* temp = head;
        while (temp->next) temp = temp->next;
        temp->next = newNode;
    }

    void deleteNode(int val) {
        Node* temp = head;
        Node* prev = nullptr;
        if (temp && temp->data == val) {
            head = temp->next;
            delete temp;
            return;
        }
        while (temp && temp->data != val) {
            prev = temp;
            temp = temp->next;
        }
        if (!temp) return;
        prev->next = temp->next;
        delete temp;
    }

    void traverse() {
        Node* temp = head;
        while (temp) {
            cout << temp->data << " -> ";
            temp = temp->next;
        }
        cout << "NULL\\n";
    }
};

int main() {
    LinkedList ll;
    ll.insertAtEnd(10);
    ll.insertAtBeginning(5);
    ll.insertAtEnd(20);
    ll.traverse();
    ll.deleteNode(10);
    ll.traverse();
    return 0;
}`,
    java: `class Node {
    int data;
    Node next;
    Node(int data) { this.data = data; this.next = null; }
}

class LinkedList {
    Node head;

    void insertAtBeginning(int data) {
        Node newNode = new Node(data);
        newNode.next = head;
        head = newNode;
    }

    void insertAtEnd(int data) {
        Node newNode = new Node(data);
        if (head == null) { head = newNode; return; }
        Node temp = head;
        while (temp.next != null) temp = temp.next;
        temp.next = newNode;
    }

    void deleteNode(int key) {
        Node temp = head, prev = null;
        if (temp != null && temp.data == key) {
            head = temp.next;
            return;
        }
        while (temp != null && temp.data != key) {
            prev = temp;
            temp = temp.next;
        }
        if (temp == null) return;
        prev.next = temp.next;
    }

    void traverse() {
        Node temp = head;
        while (temp != null) {
            System.out.print(temp.data + " -> ");
            temp = temp.next;
        }
        System.out.println("NULL");
    }
}

public class Main {
    public static void main(String[] args) {
        LinkedList ll = new LinkedList();
        ll.insertAtEnd(10);
        ll.insertAtBeginning(5);
        ll.insertAtEnd(20);
        ll.traverse();
        ll.deleteNode(10);
        ll.traverse();
    }
}`,
    python: `class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

class LinkedList:
    def __init__(self):
        self.head = None

    def insert_at_beginning(self, data):
        new_node = Node(data)
        new_node.next = self.head
        self.head = new_node

    def insert_at_end(self, data):
        new_node = Node(data)
        if not self.head:
            self.head = new_node
            return
        temp = self.head
        while temp.next:
            temp = temp.next
        temp.next = new_node

    def delete_node(self, key):
        temp = self.head
        prev = None
        if temp and temp.data == key:
            self.head = temp.next
            return
        while temp and temp.data != key:
            prev = temp
            temp = temp.next
        if not temp:
            return
        prev.next = temp.next

    def traverse(self):
        temp = self.head
        while temp:
            print(f"{temp.data} -> ", end="")
            temp = temp.next
        print("NULL")

ll = LinkedList()
ll.insert_at_end(10)
ll.insert_at_beginning(5)
ll.insert_at_end(20)
ll.traverse()
ll.delete_node(10)
ll.traverse()`,
  };


export default function CircularLinkedListVisualizer() {
  const [list, setList] = useState([5, 7, 9, 2]); // visual model
  const [inputVal, setInputVal] = useState("");
  const [posVal, setPosVal] = useState("");
  const [reason, setReason] = useState("");
  const [activeTab, setActiveTab] = useState("c");

  // Helper: nicely format list for messages
  const formatList = (arr) =>
    arr.length === 0 ? "empty" : `${arr.join(" -> ")} -> (head)`;

  // Helper: detailed safe parse
  const parse = (v) => {
    if (v === "" || v === null || v === undefined) return null;
    const n = Number(v);
    return Number.isNaN(n) ? null : n;
  };

  // INSERT HEAD
  const insertHead = () => {
    const val = parse(inputVal);
    if (val === null) {
      setReason("Insert Head: please enter a valid number in the input field.");
      return;
    }

    const before = [...list];
    // new circular logic: new head, tail must point to it
    let after;
    if (before.length === 0) {
      after = [val]; // single node points to itself (conceptually)
    } else {
      after = [val, ...before];
    }
    setList(after);
    setReason(
`Insert at Head — value: ${val}

What happens (step-by-step):
1) Create a new node that contains the value ${val}.
2) If the list is empty:
   • The new node becomes head, and its next points to itself (head → head).
   • Example: before = empty → after = ${formatList(after)}
3) If the list is NOT empty:
   • The new node's next is set to the previous head.
   • To maintain circularity, find the tail (the last node) and update tail.next to point to the new node.
   • Finally update the head pointer to the new node.
   • Example:
     - Before: ${formatList(before)}
     - After:  ${formatList(after)}

Time complexity: O(n) in this implementation because we must update the tail (we traverse to it).  
Tip: If you keep a separate tail pointer, Insert Head becomes O(1).`
    );
    setInputVal("");
  };

  // INSERT TAIL
  const insertTail = () => {
    const val = parse(inputVal);
    if (val === null) {
      setReason("Insert Tail: please enter a valid number in the input field.");
      return;
    }

    const before = [...list];
    let after;
    if (before.length === 0) {
      after = [val];
    } else {
      after = [...before, val];
    }
    setList(after);
    setReason(
`Insert at Tail — value: ${val}

What happens (step-by-step):
1) Create a new node that contains ${val}.
2) If the list is empty:
   • The new node becomes head and points to itself (head → head).
   • After: ${formatList(after)}
3) If the list is NOT empty:
   • Find the current tail (last node).
   • Set tail.next = newNode.
   • Set newNode.next = head (to preserve the circular link).
   • After: ${formatList(after)}

Time complexity: O(n) because we traverse to the tail to update its next pointer.  
Tip: Maintaining a tail pointer makes Insert Tail O(1).`
    );
    setInputVal("");
  };

  // INSERT AT POSITION (0-based)
  const insertAtPos = () => {
    const val = parse(inputVal);
    const pos = parse(posVal);
    if (val === null || pos === null) {
      setReason("Insert at Position: please provide both a valid value and a numeric position.");
      return;
    }
    const before = [...list];
    if (pos <= 0) {
      // treat as insert head
      insertHead();
      return;
    }
    if (pos >= before.length) {
      // treat as insert tail
      insertTail();
      return;
    }
    // normal middle insertion
    const newList = [...before];
    newList.splice(pos, 0, val);
    setList(newList);
    setInputVal("");
    setPosVal("");
    setReason(
`Insert at Position — value: ${val}, position: ${pos} (0-based index)

What happens (step-by-step):
1) Validate the position (0 ≤ position ≤ length). If position is 0 we insert at head; if position == length we insert at tail.
2) To insert at a middle position:
   • Traverse from head to the node at index (position - 1).
   • Save a pointer to the next node (the one currently at index position).
   • Set previousNode.next = newNode.
   • Set newNode.next = saved next node.
3) Example:
   - Before: ${formatList(before)}
   - After:  ${formatList(newList)}

Notes:
• Indices are 0-based (0 means the new node becomes the head).  
• Time complexity: O(n) because of traversal to position - 1.`
    );
  };

  // DELETE HEAD
  const deleteHead = () => {
    const before = [...list];
    if (before.length === 0) {
      setReason("Delete Head: the list is already empty — nothing to delete.");
      return;
    }

    let after;
    if (before.length === 1) {
      // removing the single node makes list empty
      after = [];
      setList(after);
      setReason(
`Delete Head — removing the only node (${before[0]})

What happens (step-by-step):
1) There is only one node. Removing head sets head to null (empty list).
2) After removal: list is empty.

Before: ${formatList(before)}
After: ${formatList(after)}

Note: In memory-managed languages (C/C++), you'd free the node; in garbage-collected languages (JS/Java/Python) the node is eligible for GC.`
      );
      return;
    }

    // general case: >1 nodes
    after = before.slice(1); // new head is old head.next
    setList(after);
    setReason(
`Delete Head — remove value: ${before[0]}

What happens (step-by-step):
1) Keep a pointer to the current head (node being removed).
2) Set head = head.next (the next node becomes the new head).
3) To preserve circularity, find the tail (last node) and update tail.next to point to the new head.
4) Example:
   - Before: ${formatList(before)}
   - After:  ${formatList(after)}

Time complexity: O(n) in this implementation because we must locate the tail to update its pointer.  
Tip: If you keep a tail pointer, delete head can be O(1) (update head and tail.next).`
    );
  };

  // DELETE TAIL
  const deleteTail = () => {
    const before = [...list];
    if (before.length === 0) {
      setReason("Delete Tail: the list is empty — nothing to delete.");
      return;
    }
    if (before.length === 1) {
      setList([]);
      setReason(
`Delete Tail — removing the only node (${before[0]})

What happens:
1) Single node removed → list becomes empty.
Before: ${formatList(before)}
After: ${formatList([])}`
      );
      return;
    }
    // find node before tail
    const removed = before[before.length - 1];
    const newList = before.slice(0, -1);
    setList(newList);
    setReason(
`Delete Tail — remove value: ${removed}

What happens (step-by-step):
1) Traverse the list to find the node just before the tail (the node at index length-2).
2) Set that node's next pointer to head (skipping the tail).
3) Remove/free the tail node.
4) Example:
   - Before: ${formatList(before)}
   - After:  ${formatList(newList)}

Time complexity: O(n) because we traverse to the node before tail.`
    );
  };

  // DELETE AT POSITION
  const deleteAtPos = () => {
    const pos = parse(posVal);
    const before = [...list];
    if (pos === null) {
      setReason("Delete at Position: please enter a valid numeric position.");
      return;
    }
    if (before.length === 0) {
      setReason("Delete at Position: list is empty — nothing to remove.");
      return;
    }
    if (pos < 0 || pos >= before.length) {
      setReason(`Delete at Position: invalid position ${pos}. Valid indices: 0 .. ${before.length - 1}`);
      return;
    }
    if (pos === 0) {
      deleteHead();
      setPosVal("");
      return;
    }
    const removed = before[pos];
    const newList = [...before];
    newList.splice(pos, 1);
    setList(newList);
    setPosVal("");
    setReason(
`Delete at Position — position: ${pos}, removed value: ${removed}

What happens:
1) Validate position (0 ≤ pos < length).
2) Traverse to node at index (pos - 1).
3) Let removed = previous.next.
4) Set previous.next = removed.next (skipping removed).
5) If removed was the tail, previous.next is updated to head to maintain circularity.
6) Example:
   - Before: ${formatList(before)}
   - After:  ${formatList(newList)}

Complexity: O(n) due to traversal.`
    );
  };

  // SEARCH (linear) - show visited nodes
  const searchNode = () => {
    const val = parse(inputVal);
    const before = [...list];
    if (val === null) {
      setReason("Search: please enter a valid number in the input field.");
      return;
    }
    if (before.length === 0) {
      setReason("Search: list is empty — nothing to find.");
      return;
    }

    // linear traversal with visited log
    let visited = [];
    let foundIndex = -1;
    for (let i = 0; i < before.length; i++) {
      visited.push(before[i]);
      if (before[i] === val) {
        foundIndex = i;
        break;
      }
    }
    if (foundIndex !== -1) {
      setReason(
`Search — value: ${val}

Steps & traversal order:
1) Start at head and compare each node's value with ${val}.
2) Visited nodes in order: ${visited.join(" -> ")}${visited.length < before.length ? " -> ..." : ""}.
3) Found at index ${foundIndex} (0-based).  

Result: value ${val} is present in the list.

Time complexity: O(n).`
      );
    } else {
      setReason(
`Search — value: ${val}

Steps & traversal order:
1) Start at head and visit every node.
2) Visited nodes: ${visited.join(" -> ")}.
3) Reached back to head; value ${val} not found.

Result: value ${val} is not present in the list.

Time complexity: O(n).`
      );
    }
    setInputVal("");
  };

  // TRAVERSE (show all nodes)
  const traverseList = () => {
    const before = [...list];
    if (before.length === 0) {
      setReason("Traverse: list is empty — nothing to show.");
      return;
    }
    // show step-by-step traversal
    const steps = before.map((v, i) => `${i}: ${v}`).join("\n");
    setReason(
`Traverse the list (starting from head):
${steps}

Finished traversal — returned to head.

Note: In a circular list we stop after visiting every node once to avoid infinite loops.`
    );
  };

  // Utility: SVG width depends on node count to keep curve aligned
  const svgWidth = Math.max(200, list.length * 100);

  return (
    <>
    <Navbar/>
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Circular Linked List Visualizer</h1>

    {/* Large Documentation */}
      <div className="mt-10 p-6 bg-white shadow-lg rounded-lg">
        <h2 className="text-2xl font-bold mb-4">Documentation — Circular Linked List (CLL)</h2>

        <p className="mb-4">
          A <strong>Circular Linked List</strong> is a linked list in which the last node points back to the head,
          forming a loop. Unlike a standard singly linked list, there is no <code>null</code> terminator at the tail.
        </p>

        <h3 className="text-xl font-semibold mt-4">Structure & Pointers</h3>
        <ul className="list-disc pl-6 mb-4">
          <li>Each node has two parts: <em>data</em> and <em>next</em> (the pointer/reference to the next node).</li>
          <li><strong>Head:</strong> reference to the first node.</li>
          <li><strong>Tail:</strong> the last node whose <code>next</code> points to <strong>head</strong>.</li>
        </ul>

        <h3 className="text-xl font-semibold mt-4">Operations (Summary)</h3>
        <ul className="list-disc pl-6 mb-4">
          <li><strong>Insert Head:</strong> add a node at the start and update tail.next to new head.</li>
          <li><strong>Insert Tail:</strong> add a node after the current tail; set new tail.next = head.</li>
          <li><strong>Insert at Position:</strong> traverse to position-1, adjust pointers.</li>
          <li><strong>Delete Head:</strong> remove head; update head and tail.next appropriately.</li>
          <li><strong>Delete Tail:</strong> remove last node and set new tail.next = head.</li>
          <li><strong>Delete at Position:</strong> remove middle node by skipping it from previous node.</li>
          <li><strong>Search:</strong> linear traversal comparing node values.</li>
          <li><strong>Traverse:</strong> visit every node starting from head and stop after one full cycle.</li>
        </ul>

        <h3 className="text-xl font-semibold mt-4">Advantages</h3>
        <ul className="list-disc pl-6 mb-4">
          <li>Continuous traversal useful for round-robin scheduling or cyclic buffers.</li>
          <li>Easy to loop through elements without resetting a pointer to head.</li>
        </ul>

        <h3 className="text-xl font-semibold mt-4">Disadvantages</h3>
        <ul className="list-disc pl-6 mb-4">
          <li>More care needed to avoid infinite loops — always stop after visiting all nodes once.</li>
          <li>Some operations (like insert/delete at head/tail) can be less efficient if you don't store tail pointer.</li>
        </ul>

        <h3 className="text-xl font-semibold mt-4">Use-cases</h3>
        <ul className="list-disc pl-6">
          <li>Round-robin CPU scheduling</li>
          <li>Implementing circular queues / buffers</li>
          <li>Multiplayer games turn rotation</li>
        </ul>

        <h3 className="text-xl font-semibold mt-4">Complexities (typical)</h3>
        <ul className="list-disc pl-6 mb-2">
          <li>Search / Traverse: <strong>O(n)</strong></li>
          <li>Insert / Delete (middle): <strong>O(n)</strong></li>
          <li>Insert/Delete at head/tail: <strong>O(n)</strong> without tail pointer, <strong>O(1)</strong> with tail pointer</li>
        </ul>

        <p className="text-sm text-gray-600 mt-4">
          Note: This visualizer uses a JS array for rendering and demonstration. Real linked lists manage nodes and pointers.
        </p>
      </div>

      {/* Input Fields */}
      <div className="flex gap-4 flex-wrap mb-6 items-center">
        <input
          type="number"
          placeholder="Enter value"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          className="border px-4 py-2 rounded-lg shadow"
        />
        <input
          type="number"
          placeholder="Position (0-based)"
          value={posVal}
          onChange={(e) => setPosVal(e.target.value)}
          className="border px-4 py-2 rounded-lg shadow"
        />
      </div>

      {/* Operation Buttons */}
      <div className="flex gap-3 flex-wrap mb-6">
        <button onClick={insertHead} className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow">Insert Head</button>
        <button onClick={insertTail} className="px-4 py-2 bg-green-500 text-white rounded-lg shadow">Insert Tail</button>
        <button onClick={insertAtPos} className="px-4 py-2 bg-teal-500 text-white rounded-lg shadow">Insert at Position</button>
        <button onClick={deleteHead} className="px-4 py-2 bg-red-500 text-white rounded-lg shadow">Delete Head</button>
        <button onClick={deleteTail} className="px-4 py-2 bg-orange-500 text-white rounded-lg shadow">Delete Tail</button>
        <button onClick={deleteAtPos} className="px-4 py-2 bg-pink-500 text-white rounded-lg shadow">Delete at Position</button>
        <button onClick={searchNode} className="px-4 py-2 bg-purple-500 text-white rounded-lg shadow">Search</button>
        <button onClick={traverseList} className="px-4 py-2 bg-gray-700 text-white rounded-lg shadow">Traverse</button>
      </div>

      {/* Visualization */}
      <div className="relative flex items-center gap-6 flex-wrap">
        {list.length === 0 ? (
          <p className="text-gray-500 italic">List is empty</p>
        ) : (
          list.map((node, idx) => (
            <motion.div
              key={idx}
              className="flex items-center gap-2"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              layout
            >
              <div className="bg-purple-500 text-white px-4 py-3 rounded-md shadow-lg flex flex-col items-center relative">
                {idx === 0 && (
                  <span className="absolute -top-6 text-sm text-black font-semibold">Head</span>
                )}
                <span className="font-bold">{node}</span>
              </div>
              {idx < list.length - 1 && <ArrowRight size={32} className="text-green-600" />}
            </motion.div>
          ))
        )}

        {/* Curved SVG from last node back to head */}
        {list.length > 1 && (
          <svg
            className="absolute"
            style={{ bottom: "-80px", left: "10px" }}
            width={svgWidth}
            height="100"
          >
            <path
              d={`M ${(list.length - 1) * 100} 20 
                  L ${(list.length - 1) * 100} 70 
                  L 0 70 
                  L 0 20`}
              stroke="black"
              strokeWidth="2"
              fill="transparent"
              markerEnd="url(#arrowhead)"
            />
            <defs>
              <marker
                id="arrowhead"
                markerWidth="10"
                markerHeight="7"
                refX="5"
                refY="3.5"
                orient="auto"
              >
                <polygon points="0 0, 10 3.5, 0 7" fill="black" />
              </marker>
            </defs>
          </svg>
        )}
      </div>

      {/* Explanation (dynamic, learner friendly) */}
      {reason && (
        <div className="mt-6 p-4 bg-gray-100 rounded-lg shadow-md whitespace-pre-line">
          <h3 className="font-semibold mb-2">Operation Explanation</h3>
          <div>{reason}</div>
        </div>
      )}

      

      {/* Code Snippets (plain pre, no external dependency) */}
      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-4">Code Snippets</h2>
        <div className="flex gap-4 mb-4">
          {Object.keys(codeSnippets).map((lang) => (
            <button
              key={lang}
              onClick={() => setActiveTab(lang)}
              className={`px-4 py-2 rounded-lg ${activeTab === lang ? "bg-blue-600 text-white" : "bg-gray-200 text-black"}`}
            >
              {lang.toUpperCase()}
            </button>
          ))}
        </div>
        <pre className="bg-gray-900 text-green-300 p-4 rounded-lg overflow-x-auto">
          <code>{codeSnippets[activeTab]}</code>
        </pre>
      </div>
    </div>
    <Footer/>
     </>
  );
}

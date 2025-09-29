import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Navbar from "../component/navbar";
import Footer from "../component/Footer";

export default function SinglyLinkedListVisualizer() {
  const [list, setList] = useState([]);
  const [input, setInput] = useState("");
  const [position, setPosition] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [reason, setReason] = useState("");
  const [activeTab, setActiveTab] = useState("c");

  const showReason = (msg) => setReason(msg);

  // -------------------------
  // Linked List Operations
  // -------------------------
  const insertHead = () => {
    if (!input.trim()) return;
    setList([input.trim(), ...list]);
    showReason(
      `Insert at Head:\n- New node "${input.trim()}" is created.\n- It points to previous head (${list[0] || "null"}).\n- Head now points to "${input.trim()}".\n- Tail remains (${list[list.length - 1] || "null"}).`
    );
    setInput("");
  };

  const insertTail = () => {
    if (!input.trim()) return;
    setList([...list, input.trim()]);
    showReason(
      `Insert at Tail:\n- New node "${input.trim()}" is created.\n- Previous tail (${list[list.length - 1] || "null"}) points to it.\n- Tail now points to "${input.trim()}".\n- Head remains (${list[0] || "null"}).`
    );
    setInput("");
  };

  const insertAtPosition = () => {
    if (!input.trim()) return;
    const pos = parseInt(position);
    if (isNaN(pos) || pos < 0 || pos > list.length) {
      showReason("Invalid position for insertion.");
      return;
    }
    const newList = [...list];
    newList.splice(pos, 0, input.trim());
    setList(newList);
    showReason(
      `Insert at Position ${pos}:\n- Node "${input.trim()}" created.\n- Node at position ${pos-1} points to "${input.trim()}"\n- "${input.trim()}" points to next node at position ${pos}.\n- Head/Tail updated if at ends.`
    );
    setInput("");
    setPosition("");
  };

  const deleteHead = () => {
    if (list.length === 0) return;
    const removed = list[0];
    setList(list.slice(1));
    showReason(
      `Delete Head:\n- Head node "${removed}" removed.\n- Head now points to next node (${list[1] || "null"}).\n- Tail remains (${list[list.length - 1] || "null"}).`
    );
  };

  const deleteTail = () => {
    if (list.length === 0) return;
    const removed = list[list.length - 1];
    setList(list.slice(0, -1));
    showReason(
      `Delete Tail:\n- Tail node "${removed}" removed.\n- New tail is previous node (${list[list.length - 2] || "null"}).\n- Head remains (${list[0] || "null"}).`
    );
  };

  const deleteAtPosition = () => {
    const pos = parseInt(position);
    if (isNaN(pos) || pos < 0 || pos >= list.length) {
      showReason("Invalid position for deletion.");
      return;
    }
    const removed = list[pos];
    const newList = [...list];
    newList.splice(pos, 1);
    setList(newList);
    showReason(
      `Delete at Position ${pos}:\n- Node "${removed}" removed.\n- Previous node points to next node.\n- Head/Tail updated if first/last node.`
    );
    setPosition("");
  };

  const searchNode = () => {
    const value = searchValue.trim();
    if (!value) return;
    const idx = list.indexOf(value);
    if (idx !== -1) {
      showReason(
        `Search Node "${value}":\n- Traversing from head to tail.\n- Node found at position ${idx}.\n- Head remains "${list[0]}", Tail remains "${list[list.length - 1]}".`
      );
    } else {
      showReason(
        `Search Node "${value}":\n- Traversing from head to tail.\n- Node not found in the list.`
      );
    }
    setSearchValue("");
  };

  // -------------------------
  // Code Snippets
  // -------------------------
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

  return (
    <>
      <Navbar />

      <div className="p-6 max-w-6xl mx-auto space-y-6">
        {/* Title */}
        <h1 className="text-3xl font-bold text-center">Singly Linked List Visualizer</h1>

        {/* Documentation */}
        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="font-bold mb-2">📖 Documentation</h2>
          <ul className="list-disc pl-6 space-y-2 text-sm text-gray-700">
            <li>A <strong>Linked List</strong> is a linear data structure where each element (node) points to the next node.</li>
            <li><strong>Head</strong> points to the first node; <strong>Tail</strong> points to the last node.</li>
            <li>Operations include insertion (head, tail, or specific position), deletion (head, tail, specific position), and searching for a node.</li>
            <li>Nodes dynamically allocate memory and can grow/shrink, unlike arrays.</li>
            <li>Traversal starts from head and follows next pointers until the tail.</li>
          </ul>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap gap-3 items-center">
          <input
            type="text"
            className="border p-2 rounded-lg w-40"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter value"
          />
          <input
            type="number"
            className="border p-2 rounded-lg w-24"
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            placeholder="Position"
          />
          <input
            type="text"
            className="border p-2 rounded-lg w-40"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder="Search value"
          />

          <button onClick={insertHead} className="bg-blue-500 text-white px-4 py-2 rounded-lg">Insert Head</button>
          <button onClick={insertTail} className="bg-green-500 text-white px-4 py-2 rounded-lg">Insert Tail</button>
          <button onClick={insertAtPosition} className="bg-teal-500 text-white px-4 py-2 rounded-lg">Insert at Position</button>
          <button onClick={deleteHead} className="bg-red-500 text-white px-4 py-2 rounded-lg">Delete Head</button>
          <button onClick={deleteTail} className="bg-orange-500 text-white px-4 py-2 rounded-lg">Delete Tail</button>
          <button onClick={deleteAtPosition} className="bg-purple-500 text-white px-4 py-2 rounded-lg">Delete at Position</button>
          <button onClick={searchNode} className="bg-yellow-500 text-white px-4 py-2 rounded-lg">Search</button>
        </div>

        {/* Visualization */}
        <div className="flex items-center gap-6 flex-wrap mt-4">
          {list.length === 0 ? (
            <p className="text-gray-500 italic">Linked list is empty</p>
          ) : (
            list.map((node, idx) => (
              <motion.div
                key={idx}
                className="flex items-center gap-2"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="bg-green-400 text-white px-4 py-3 rounded-lg shadow-lg flex flex-col items-center">
                  <span className="font-bold">{node}</span>
                  <span className="text-xs">Node</span>
                </div>
                {idx < list.length - 1 && <ArrowRight size={28} />}
              </motion.div>
            ))
          )}
        </div>

        {list.length > 0 && (
          <div className="flex gap-10 mt-4">
            <div><b>Head →</b> {list[0]}</div>
            <div><b>Tail →</b> {list[list.length - 1]}</div>
          </div>
        )}

        {/* Explanation */}
        {reason && (
          <div className="bg-gray-100 p-4 rounded-lg shadow mt-6 whitespace-pre-line">
            <h3 className="font-bold mb-2">Operation Explanation:</h3>
            {reason}
          </div>
        )}

        {/* Code Tabs */}
        <div className="bg-white p-4 rounded-lg shadow mt-6">
          <h2 className="font-bold mb-2">Singly Linked List Code</h2>
          <div className="flex gap-2 border-b mb-3">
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
          <div className="p-2 bg-black text-green-400 rounded overflow-x-auto">
            <pre className="whitespace-pre-wrap text-sm">
              <code>{codeSnippets[activeTab]}</code>
            </pre>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

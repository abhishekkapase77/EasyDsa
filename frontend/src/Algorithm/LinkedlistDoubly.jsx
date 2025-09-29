import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Navbar from "../component/navbar";
import Footer from "../component/Footer";
/**
 * DoublyLinkedListVisualizer.jsx
 *
 * - Full doubly linked list visualizer (array-backed model for simplicity)
 * - Supports: insert head, insert tail, insert at position,
 *             delete head, delete tail, delete at position,
 *             search, traverse forward, traverse backward
 * - Detailed step-by-step operation explanations (pointer-level reasoning)
 * - Animated traversal highlights nodes in order (both directions)
 * - Documentation and code tab panel (C / C++ / Java / Python)
 *
 * Drop into your React app and render <DoublyLinkedListVisualizer />.
 */

export default function DoublyLinkedListVisualizer() {
  const [list, setList] = useState([]); // array of node values (represents nodes in order)
  const [input, setInput] = useState("");
  const [position, setPosition] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [operation, setOperation] = useState(null); // { type, before, after, steps:[], complexity:{} , message }
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [activeTab, setActiveTab] = useState("C");
  const timeoutsRef = useRef([]);

  // Clear timeouts when component unmounts
  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach((t) => clearTimeout(t));
      timeoutsRef.current = [];
    };
  }, []);

  // helper: render list as arrow string
  const renderListText = (arr) => (arr.length ? arr.join(" ↔ ") : "empty");

  // helper: set operation object
  const setOp = ({ type, before, after, steps, complexity, message }) => {
    setOperation({ type, before, after, steps, complexity, message, timestamp: new Date() });
  };

  // ---------- OPERATIONS (explanations at pointer level) ----------

  const insertHead = () => {
    if (!input.trim()) return;
    const value = input.trim();
    const before = [...list];
    const after = [value, ...list];

    const steps = [
      `Allocate a new node N with data = "${value}".`,
      `Set N.prev = NULL.`,
      `Set N.next = current head (${before[0] ?? "NULL"}).`,
      `If head exists, set head.prev = N.`,
      `Set head = N.`,
      `If the list was empty, also set tail = N.`,
    ];
    const complexity = { time: "O(1)", space: "O(1)" };

    setList(after);
    setOp({ type: "Insert at Head", before: renderListText(before), after: renderListText(after), steps, complexity });
    setInput("");
  };

  const insertTail = () => {
    if (!input.trim()) return;
    const value = input.trim();
    const before = [...list];
    const after = [...list, value];

    const steps = [
      `Allocate a new node N with data = "${value}".`,
      `Set N.next = NULL.`,
      `Set N.prev = current tail (${before[before.length - 1] ?? "NULL"}).`,
      `If tail exists, set tail.next = N.`,
      `Set tail = N.`,
      `If the list was empty, also set head = N.`,
    ];
    const complexity = { time: "O(1) if tail pointer maintained (here array push), otherwise O(n)", space: "O(1)" };

    setList(after);
    setOp({ type: "Insert at Tail", before: renderListText(before), after: renderListText(after), steps, complexity });
    setInput("");
  };

  const insertAtPosition = () => {
    if (!input.trim()) return;
    const pos = parseInt(position, 10);
    const n = list.length;
    if (Number.isNaN(pos) || pos < 1 || pos > n + 1) {
      setOp({
        type: "Insert at Position",
        before: renderListText(list),
        after: renderListText(list),
        steps: [`Position invalid. Valid positions: 1 to ${n + 1}.`],
        complexity: { time: "O(n)", space: "O(1)" },
      });
      return;
    }
    const value = input.trim();
    const before = [...list];
    const newList = [...list];
    newList.splice(pos - 1, 0, value);
    const after = newList;

    const steps = [
      `Allocate new node N with data = "${value}".`,
      pos === 1
        ? `If inserting at position 1: same as Insert at Head (see head logic).`
        : `Traverse from head to node at position ${pos - 1} (call it P).`,
      pos === 1
        ? `Set N.next = old head; if old head exists set old head.prev = N; head = N.`
        : `Set N.prev = P; set N.next = P.next; if P.next exists set P.next.prev = N; set P.next = N.`,
    ];

    const complexity = { time: "O(n)", space: "O(1)" };

    setList(after);
    setOp({ type: `Insert at Position ${pos}`, before: renderListText(before), after: renderListText(after), steps, complexity });
    setInput("");
    setPosition("");
  };

  const deleteHead = () => {
    const before = [...list];
    if (list.length === 0) {
      setOp({
        type: "Delete Head",
        before: renderListText(before),
        after: renderListText(before),
        steps: ["List is empty — nothing to delete."],
        complexity: { time: "O(1)", space: "O(1)" },
      });
      return;
    }
    const removed = list[0];
    const after = list.slice(1);

    const steps = [
      `Save pointer to old head H (data = "${removed}").`,
      `Set head = H.next (the next node).`,
      `If head is not NULL, set head.prev = NULL.`,
      `If the list becomes empty (head == NULL), also set tail = NULL.`,
      `Free H (release memory).`,
    ];
    const complexity = { time: "O(1)", space: "O(1)" };

    setList(after);
    setOp({ type: "Delete Head", before: renderListText(before), after: renderListText(after), steps, complexity });
  };

  const deleteTail = () => {
    const before = [...list];
    if (list.length === 0) {
      setOp({
        type: "Delete Tail",
        before: renderListText(before),
        after: renderListText(before),
        steps: ["List is empty — nothing to delete."],
        complexity: { time: "O(1) if tail maintained (here array pop), otherwise O(n)", space: "O(1)" },
      });
      return;
    }
    const removed = list[list.length - 1];
    const after = list.slice(0, -1);

    const steps = [
      `Save pointer to old tail T (data = "${removed}").`,
      `Set tail = T.prev (previous node).`,
      `If tail is not NULL, set tail.next = NULL.`,
      `If the list becomes empty (tail == NULL), also set head = NULL.`,
      `Free T.`,
    ];
    const complexity = { time: "O(1) if tail maintained, otherwise O(n)", space: "O(1)" };

    setList(after);
    setOp({ type: "Delete Tail", before: renderListText(before), after: renderListText(after), steps, complexity });
  };

  const deleteAtPosition = () => {
    const pos = parseInt(position, 10);
    const n = list.length;
    const before = [...list];
    if (Number.isNaN(pos) || pos < 1 || pos > n) {
      setOp({
        type: "Delete at Position",
        before: renderListText(before),
        after: renderListText(before),
        steps: [`Invalid position. Valid range: 1 to ${n}.`],
        complexity: { time: "O(n)", space: "O(1)" },
      });
      return;
    }
    if (pos === 1) {
      deleteHead();
      setPosition("");
      return;
    }
    if (pos === n) {
      deleteTail();
      setPosition("");
      return;
    }

    const removed = list[pos - 1];
    const newList = [...list];
    newList.splice(pos - 1, 1);
    const after = newList;

    const steps = [
      `Traverse to the node at position ${pos} (call it X).`,
      `Save X and its neighbors: prev = X.prev, next = X.next.`,
      `Set prev.next = next.`,
      `Set next.prev = prev.`,
      `Free X.`,
    ];
    const complexity = { time: "O(n)", space: "O(1)" };

    setList(after);
    setOp({ type: `Delete at Position ${pos}`, before: renderListText(before), after: renderListText(after), steps, complexity });
    setPosition("");
  };

  const searchNode = () => {
    const value = searchValue.trim();
    const before = [...list];
    if (!value) return;
    const steps = [];
    let foundIndex = -1;
    for (let i = 0; i < list.length; i++) {
      steps.push(`Visit node at position ${i + 1} with value "${list[i]}".`);
      if (list[i] === value) {
        foundIndex = i;
        steps.push(`Match found at position ${i + 1}.`);
        break;
      }
    }
    if (foundIndex === -1) steps.push(`Reached end — value "${value}" not found.`);
    const complexity = { time: "O(n)", space: "O(1)" };

    // animate the search traversal: highlight nodes one by one
    animateTraversal("forward", { highlightDuring: true, searchedValue: value });

    setOp({ type: `Search "${value}"`, before: renderListText(before), after: renderListText(before), steps, complexity });
    setSearchValue("");
  };

  // ---------- TRAVERSAL (animated) ----------
  // direction: "forward" or "backward"
  const animateTraversal = (direction = "forward", options = {}) => {
    if (list.length === 0) {
      setOp({
        type: `Traverse ${direction}`,
        before: renderListText(list),
        after: renderListText(list),
        steps: ["List is empty — nothing to traverse."],
        complexity: { time: "O(1)", space: "O(1)" },
      });
      return;
    }

    // cancel any running timeouts
    timeoutsRef.current.forEach((t) => clearTimeout(t));
    timeoutsRef.current = [];

    setIsAnimating(true);
    setHighlightedIndex(-1);

    const indices = direction === "forward" ? [...Array(list.length).keys()] : [...Array(list.length).keys()].reverse();
    const steps = [`Start ${direction} traversal from ${direction === "forward" ? "head" : "tail"}.`];

    indices.forEach((idx, stepIdx) => {
      const t = setTimeout(() => {
        setHighlightedIndex(idx);
        // when highlighting each node, we might append a step message (non-destructive)
        // but keep operation.steps unchanged so learners can see both step-by-step pointer-level reasoning separately.
      }, stepIdx * 700);
      timeoutsRef.current.push(t);
    });

    // after finish
    const finishTimeout = setTimeout(() => {
      setIsAnimating(false);
      setHighlightedIndex(-1);
      // set operation object with explanation of traversal in detail
      const detailedSteps = [
        `Start at ${direction === "forward" ? "head" : "tail"}.`,
        direction === "forward"
          ? "Repeat: visit current node, then move to current.next until you reach NULL (or in doubly-linked list, until end)."
          : "Repeat: visit current node, then move to current.prev until you reach NULL (or beginning).",
        `Visited nodes in order: ${indices.map((i) => list[i]).join(" → ")}.`,
      ];
      setOp({
        type: `Traversal (${direction})`,
        before: renderListText(list),
        after: renderListText(list),
        steps: detailedSteps,
        complexity: { time: "O(n)", space: "O(1)" },
      });
      timeoutsRef.current = [];
    }, indices.length * 700);

    timeoutsRef.current.push(finishTimeout);
  };

  // ---------- UI helpers ----------
  const isDisabled = isAnimating;

  // ---------- Code snippets for tab panel ----------
  const codeSnippets = {
    C: `/* Doubly Linked List - Menu driven (C) */
#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int data;
    struct Node* prev;
    struct Node* next;
} Node;

Node* head = NULL;

/* functions: insertHead, insertTail, insertAtPosition,
   deleteHead, deleteTail, deleteAtPosition, traverse, search, countNodes
   (Implementations omitted for brevity here - see full educational files) */

/* Example: insert at tail */
void insertTail(int x) {
    Node* newNode = (Node*)malloc(sizeof(Node));
    newNode->data = x;
    newNode->next = NULL;
    if (head == NULL) {
        newNode->prev = NULL;
        head = newNode;
        return;
    }
    Node* temp = head;
    while (temp->next != NULL) temp = temp->next;
    temp->next = newNode;
    newNode->prev = temp;
}

/* (Full menu-driven program would include all operations and a main() loop) */`,
    "C++": `// Doubly Linked List - C++ (menu-driven)
// Define struct Node { int data; Node *prev, *next; };
// Implement insertHead, insertTail, insertAtPosition,
// deleteHead, deleteTail, deleteAtPosition, traverse, search
// Use new/delete for allocation and deallocation.
// Provide a main() menu loop to interact with the user.`,
    Java: `// Doubly Linked List - Java (menu-driven)
class Node {
    int data;
    Node prev, next;
    Node(int d) { data = d; }
}
public class DoublyLinkedList {
    Node head;
    // Implement insertHead, insertTail, insertAtPosition,
    // deleteHead, deleteTail, deleteAtPosition, traverse, search
    // Provide a Scanner-based menu in main() for interaction.
}`,
    Python: `# Doubly Linked List - Python (menu-driven)
class Node:
    def __init__(self, data):
        self.data = data
        self.prev = None
        self.next = None

class DoublyLinkedList:
    def __init__(self): self.head = None
    def insert_head(self, x): ...
    def insert_tail(self, x): ...
    def insert_at_position(self, x, pos): ...
    def delete_head(self): ...
    def delete_tail(self): ...
    def delete_at_position(self, pos): ...
    def traverse_forward(self): ...
    def traverse_backward(self): ...
# Add a menu loop to call these methods interactively.`,
  };

  // ---------- Render ----------
  return (
    <>
    <Navbar/>
    <div className="p-6 max-w-6xl mx-auto space-y-6 font-sans">
      <h1 className="text-2xl font-bold">Doubly Linked List Visualizer</h1>

      {/* Documentation */}
      <div className="bg-white p-4 rounded-lg shadow">
        <h2 className="font-semibold mb-2">Documentation — Doubly Linked List (Theory)</h2>
        <div className="text-sm text-gray-700 space-y-2">
          <p>
            A <strong>doubly linked list</strong> is a sequence of nodes where each node contains:
          </p>
          <ul className="list-disc pl-6">
            <li><strong>data</strong> — value stored in the node.</li>
            <li><strong>prev</strong> — pointer/reference to the previous node (NULL for head).</li>
            <li><strong>next</strong> — pointer/reference to the next node (NULL for tail).</li>
          </ul>
          <p>Because nodes have both prev and next, traversal is possible <strong>forward</strong> and <strong>backward</strong>.</p>

          <p><strong>Common operations & their complexities:</strong></p>
          <ul className="list-disc pl-6">
            <li>Insert at head: O(1)</li>
            <li>Insert at tail: O(1) if tail pointer exists, otherwise O(n)</li>
            <li>Insert at position: O(n) (must traverse)</li>
            <li>Delete head/tail: O(1) if pointers known</li>
            <li>Delete at position: O(n)</li>
            <li>Search by value: O(n)</li>
          </ul>

          <p><strong>Pointer-level notes for learners:</strong></p>
          <ol className="list-decimal pl-6">
            <li>When inserting, always update both next and prev pointers carefully to avoid breaking the chain.</li>
            <li>When deleting, reconnect neighbors: prev.next = next and next.prev = prev, then free the node.</li>
            <li>Edge cases: empty list, single-node list (head==tail), insert/delete at ends.</li>
          </ol>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white p-4 rounded-lg shadow flex flex-wrap gap-3 items-center">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Value"
          className="border p-2 rounded w-36"
          disabled={isDisabled}
        />
        <input
          value={position}
          onChange={(e) => setPosition(e.target.value)}
          placeholder="Position (1-indexed)"
          className="border p-2 rounded w-36"
          disabled={isDisabled}
        />
        <button onClick={insertHead} className="px-3 py-2 bg-blue-600 text-white rounded" disabled={isDisabled}>
          Insert Head
        </button>
        <button onClick={insertTail} className="px-3 py-2 bg-green-600 text-white rounded" disabled={isDisabled}>
          Insert Tail
        </button>
        <button onClick={insertAtPosition} className="px-3 py-2 bg-teal-600 text-white rounded" disabled={isDisabled}>
          Insert @Pos
        </button>

        <button onClick={deleteHead} className="px-3 py-2 bg-red-600 text-white rounded" disabled={isDisabled}>
          Delete Head
        </button>
        <button onClick={deleteTail} className="px-3 py-2 bg-orange-500 text-white rounded" disabled={isDisabled}>
          Delete Tail
        </button>
        <button onClick={deleteAtPosition} className="px-3 py-2 bg-purple-600 text-white rounded" disabled={isDisabled}>
          Delete @Pos
        </button>

        <input
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          placeholder="Search value"
          className="border p-2 rounded w-36"
          disabled={isDisabled}
        />
        <button
          onClick={searchNode}
          className="px-3 py-2 bg-yellow-500 text-white rounded"
          disabled={isDisabled}
        >
          Search
        </button>

        <button onClick={() => animateTraversal("forward")} className="px-3 py-2 bg-sky-600 text-white rounded" disabled={isDisabled}>
          Traverse → (Forward)
        </button>
        <button onClick={() => animateTraversal("backward")} className="px-3 py-2 bg-sky-600 text-white rounded" disabled={isDisabled}>
          ← Traverse (Backward)
        </button>
      </div>

      {/* Visualization */}
      <div className="bg-white p-4 rounded-lg shadow">
        <h2 className="font-semibold mb-3">List Visualization</h2>
        <div className="flex items-center gap-3 flex-wrap">
          {list.length === 0 ? (
            <div className="text-gray-500 italic">Doubly linked list is empty</div>
          ) : (
            list.map((val, idx) => {
              const isHead = idx === 0;
              const isTail = idx === list.length - 1;
              const isHighlighted = idx === highlightedIndex;
              return (
                <div key={idx} className="flex items-center gap-2">
                  {idx > 0 && <ArrowLeft size={20} className="text-gray-400" />}
                  <motion.div
                    layout
                    initial={{ opacity: 0.6, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`w-24 h-20 flex flex-col items-center justify-center rounded shadow
                      ${isHighlighted ? "bg-yellow-300 ring-2 ring-yellow-500" : "bg-purple-500"}
                      text-white`}
                  >
                    <div className="text-xs text-white/90">{idx}</div>
                    <div className="font-semibold">{val}</div>
                    <div className="text-[10px]">{isHead ? "Head" : isTail ? "Tail" : "Node"}</div>
                  </motion.div>
                  {idx < list.length - 1 && <ArrowRight size={20} className="text-gray-400" />}
                </div>
              );
            })
          )}
        </div>

        {list.length > 0 && (
          <div className="mt-3 text-sm text-gray-600 flex gap-6">
            <div><strong>Head →</strong> {list[0]}</div>
            <div><strong>Tail →</strong> {list[list.length - 1]}</div>
            <div className="ml-auto">Size: {list.length}</div>
          </div>
        )}
      </div>

      {/* Operation Explanation (detailed) */}
      <div className="bg-white p-4 rounded-lg shadow">
        <h2 className="font-semibold mb-2">Operation Explanation (Detailed)</h2>
        {operation ? (
          <div className="text-sm text-gray-800 space-y-3">
            <div className="text-xs text-gray-500">
              Performed: {operation.type} — {operation.timestamp?.toLocaleString?.()}
            </div>

            <div>
              <strong>Before:</strong>
              <div className="mt-1 font-mono text-xs text-gray-700">{operation.before}</div>
            </div>

            <div>
              <strong>After:</strong>
              <div className="mt-1 font-mono text-xs text-gray-700">{operation.after}</div>
            </div>

            <div>
              <strong>Step-by-step (pointer-level):</strong>
              <ol className="list-decimal pl-6 mt-2 text-sm space-y-1">
                {operation.steps.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
            </div>

            <div>
              <strong>Complexity:</strong>
              <div className="text-xs text-gray-600">
                Time: {operation.complexity?.time} • Space: {operation.complexity?.space}
              </div>
            </div>

            {operation.message && <div className="text-sm text-red-600">{operation.message}</div>}
          </div>
        ) : (
          <div className="text-sm text-gray-500">Perform an operation to see a detailed explanation here.</div>
        )}
      </div>

      

      {/* Code Tab Panel */}
      <div className="bg-white p-4 rounded-lg shadow">
        <h2 className="font-semibold mb-2">Doubly Linked List — Example Code</h2>
        <div className="flex gap-2 mb-3">
          {["C", "C++", "Java", "Python"].map((lang) => (
            <button
              key={lang}
              onClick={() => setActiveTab(lang)}
              className={`px-3 py-1 rounded ${activeTab === lang ? "bg-blue-600 text-white" : "bg-gray-100"}`}
            >
              {lang}
            </button>
          ))}
        </div>
        <div className="bg-black text-green-400 p-3 rounded overflow-x-auto">
          <pre className="text-sm whitespace-pre-wrap"><code>{codeSnippets[activeTab]}</code></pre>
        </div>
      </div>
    </div>
    <Footer/>
    </>
  );
}

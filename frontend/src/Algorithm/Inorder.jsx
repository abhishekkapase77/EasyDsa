import React, { useState, useEffect } from "react";
import Navbar from "../component/navbar";
import Footer from "../component/Footer";
// ==== BST Builder ====
function buildBSTWithReason(arr) {
  
  const nums = arr.map(Number).filter((n) => !isNaN(n));
  const steps = [];
  let root = null;

  function insert(node, val, parent = null, depth = 0) {
    if (!node) {
      const newNode = { value: val, left: null, right: null, parent, depth };
      const reason = parent
        ? val < parent.value
          ? `Inserted as left child of ${parent.value} because ${val} < ${parent.value}`
          : `Inserted as right child of ${parent.value} because ${val} > ${parent.value}`
        : "Inserted as root node";
      steps.push({ node: newNode, reason });
      return newNode;
    }
    if (val < node.value) node.left = insert(node.left, val, node, depth + 1);
    else node.right = insert(node.right, val, node, depth + 1);
    return node;
  }

  nums.forEach((num) => {
    root = insert(root, num);
  });

  return { root, steps };
}

// ==== Layout Tree ====
function layoutTree(root) {
  const positions = [];
  let x = 0;
  function assignPos(node, depth = 0) {
    if (!node) return;
    assignPos(node.left, depth + 1);
    node.x = x * 100;
    node.y = depth * 100;
    x++;
    positions.push(node);
    assignPos(node.right, depth + 1);
  }
  assignPos(root);
  return positions;
}

// ==== Inorder Traversal ====
function inorderTraversalWithReason(root) {
  const steps = [];
  function traverse(node) {
    if (!node) return;
    traverse(node.left);

    let reason = `We visit node ${node.value} because in inorder traversal, after finishing its left subtree we process the current node.`;
    if (!node.parent) {
      reason += " This is the root node, so it appears after its entire left subtree.";
    } else if (node.parent.left === node) {
      reason += ` Node ${node.value} is the left child of ${node.parent.value}, so it is visited before its parent.`;
    } else {
      reason += ` Node ${node.value} is the right child of ${node.parent.value}, so we visit it after visiting its parent.`;
    }

    steps.push({ node, reason });
    traverse(node.right);
  }
  traverse(root);
  return steps;
}

// ==== Algorithm Component ====
function Algorithm() {
  const [input, setInput] = useState("4 2 6 1 3 5 7");
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);
  const [buildSteps, setBuildSteps] = useState([]);
  const [inorderSteps, setInorderSteps] = useState([]);
  const [currentBuildStep, setCurrentBuildStep] = useState(0);
  const [currentInStep, setCurrentInStep] = useState(0);
  const [showInorder, setShowInorder] = useState(false);
  const [rootNode, setRootNode] = useState(null);
  const [activeTab, setActiveTab] = useState("Java"); // Default tab

  // ---- Build BST ----
  const handleBuild = () => {
    const arr = input.trim().split(/\s+/);
    const { root, steps } = buildBSTWithReason(arr);
    if (!root) return;
    const positionedNodes = layoutTree(root);

    const edgeList = [];
    positionedNodes.forEach((n) => {
      if (n.left) edgeList.push({ from: n, to: n.left });
      if (n.right) edgeList.push({ from: n, to: n.right });
    });

    setNodes(positionedNodes);
    setEdges(edgeList);
    setBuildSteps(steps);
    setRootNode(root);
    setCurrentBuildStep(0);
    setShowInorder(false);
    setCurrentInStep(0);
  };

  // ---- Inorder Traversal ----
  const handleInorder = () => {
    if (!rootNode) return;
    const steps = inorderTraversalWithReason(rootNode);
    setInorderSteps(steps);
    setCurrentInStep(0);
    setShowInorder(true);
  };

  // ---- Animate Build ----
  useEffect(() => {
    if (!buildSteps.length) return;
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setCurrentBuildStep(i);
      if (i >= buildSteps.length) clearInterval(interval);
    }, 800);
    return () => clearInterval(interval);
  }, [buildSteps]);

  // ---- Animate Inorder ----
  useEffect(() => {
    if (!inorderSteps.length) return;
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setCurrentInStep(i);
      if (i >= inorderSteps.length) clearInterval(interval);
    }, 1000);
    return () => clearInterval(interval);
  }, [inorderSteps]);

  // ==== Code Snippets ====
  const codeSnippets = {
    C: `#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *left, *right;
};

struct Node* newNode(int value) {
    struct Node* node = (struct Node*)malloc(sizeof(struct Node));
    node->data = value;
    node->left = node->right = NULL;
    return node;
}

void inorder(struct Node* root) {
    struct Node* stack[100];
    int top = -1;
    struct Node* curr = root;
    while (curr != NULL || top != -1) {
        while (curr != NULL) {
            stack[++top] = curr;
            curr = curr->left;
        }
        curr = stack[top--];
        printf("%d ", curr->data);
        curr = curr->right;
    }
}

int main() {
    struct Node* root = newNode(4);
    root->left = newNode(2);
    root->right = newNode(6);
    root->left->left = newNode(1);
    root->left->right = newNode(3);
    root->right->left = newNode(5);
    root->right->right = newNode(7);

    printf("Inorder Traversal: ");
    inorder(root);
    return 0;
}`,
    "C++": `#include <iostream>
#include <stack>
using namespace std;

struct Node {
    int data;
    Node* left;
    Node* right;
    Node(int value) : data(value), left(NULL), right(NULL) {}
};

void inorder(Node* root) {
    stack<Node*> st;
    Node* curr = root;
    while (curr != NULL || !st.empty()) {
        while (curr != NULL) {
            st.push(curr);
            curr = curr->left;
        }
        curr = st.top(); st.pop();
        cout << curr->data << " ";
        curr = curr->right;
    }
}

int main() {
    Node* root = new Node(4);
    root->left = new Node(2);
    root->right = new Node(6);
    root->left->left = new Node(1);
    root->left->right = new Node(3);
    root->right->left = new Node(5);
    root->right->right = new Node(7);

    cout << "Inorder Traversal: ";
    inorder(root);
    return 0;
}`,
    Java: `import java.util.Scanner;
import java.util.Stack;

class Node {
    int data;
    Node left, right;

    Node(int value) {
        data = value;
        left = right = null;
    }
}

class BST {
    Node root;

    BST() {
        root = null;
    }

    void createBST() {
        Scanner sc = new Scanner(System.in);
        System.out.println("How many nodes you want to create :");
        int n = sc.nextInt();
        for (int i = 0; i < n; i++) {
            System.out.println("Enter Data :");
            int value = sc.nextInt();
            Node newnode = new Node(value);

            if (root == null) {
                root = newnode;
                continue;
            }
            Node t = root, parent = null;
            while (t != null) {
                parent = t;
                if (value < t.data) {
                    t = t.left;
                } else {
                    t = t.right;
                }
            }
            if (value < parent.data) {
                parent.left = newnode;
            } else {
                parent.right = newnode;
            }
        }
    }

    void displayInorder() {
        Stack<Node> stack = new Stack<>();
        Node curr = root;
        while (curr != null || !stack.isEmpty()) {
            while (curr != null) {
                stack.push(curr);
                curr = curr.left;
            }
            curr = stack.pop();
            System.out.print(curr.data + "\t");
            curr = curr.right;
        }
    }
}

public class NonRecursiveTree {
    public static void main(String[] args) {
        BST b1 = new BST();
        b1.createBST();
        System.out.println("\nInorder :");
        b1.displayInorder();
    }
}`,
    Python: `class Node:
    def __init__(self, value):
        self.data = value
        self.left = None
        self.right = None

def inorder(root):
    stack = []
    curr = root
    while curr or stack:
        while curr:
            stack.append(curr)
            curr = curr.left
        curr = stack.pop()
        print(curr.data, end=" ")
        curr = curr.right

root = Node(4)
root.left = Node(2)
root.right = Node(6)
root.left.left = Node(1)
root.left.right = Node(3)
root.right.left = Node(5)
root.right.right = Node(7)

print("Inorder Traversal:")
inorder(root)`
  };

  return (
    <>
    <Navbar/>
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2 style={{ fontSize: "26px", fontWeight: "bold", marginBottom: "10px", color: "#1e3a8a" }}>
        Inorder Tree Traversal
      </h2>

      {/* Input & Build */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{ padding: "8px", width: "350px", border: "2px solid #6366f1", borderRadius: "6px" }}
        />
        <button
          onClick={handleBuild}
          style={{
            marginLeft: "10px",
            padding: "8px 16px",
            background: "#4f46e5",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Build BST
        </button>
      </div>

      {/* Tree Visualization */}
      <div style={{ display: "flex", justifyContent: "center", gap: "40px" }}>
        <div style={{ overflow: "auto", border: "1px solid #ccc", padding: "10px", width: "800px", height: "500px" }}>
          <svg width={Math.max(...nodes.map((n) => n.x), 0) + 200} height="500">
            {/* Edges */}
            {edges.map((e, i) => {
              const fromStep = buildSteps.findIndex((s) => s.node.value === e.from.value);
              const toStep = buildSteps.findIndex((s) => s.node.value === e.to.value);
              if (fromStep === -1 || toStep >= currentBuildStep) return null;
              return (
                <line
                  key={i}
                  x1={e.from.x + 50}
                  y1={e.from.y + 50}
                  x2={e.to.x + 50}
                  y2={e.to.y + 50}
                  stroke="#6366f1"
                  strokeWidth="2"
                />
              );
            })}
            {/* Nodes */}
            {nodes.map((n, i) => {
              const stepIndex = buildSteps.findIndex((s) => s.node.value === n.value);
              if (stepIndex === -1 || stepIndex >= currentBuildStep) return null;
              return (
                <g key={i}>
                  <circle
                    cx={n.x + 50}
                    cy={n.y + 50}
                    r={30}
                    fill="#4f46e5"
                    stroke="#fff"
                    strokeWidth="2"
                    style={{
                      transition: "all 0.5s ease-in-out",
                      filter:
                        inorderSteps.slice(0, currentInStep).some((s) => s.node.value === n.value)
                          ? "drop-shadow(0 0 12px gold)"
                          : "none",
                    }}
                  />
                  <text
                    x={n.x + 50}
                    y={n.y + 55}
                    textAnchor="middle"
                    fill="white"
                    fontSize="16"
                    fontWeight="bold"
                  >
                    {n.value}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Build Steps */}
        <div style={{ width: "320px", textAlign: "left", overflowY: "auto", maxHeight: "500px" }}>
          <h3 style={{ fontWeight: "bold", marginBottom: "10px" }}>BST Build Reasoning:</h3>
          <ol>
            {buildSteps.slice(0, currentBuildStep).map((s, idx) => (
              <li key={idx} style={{ marginBottom: "8px" }}>
                <b>{s.node.value}</b> → {s.reason}
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Buttons */}
      <div style={{ marginTop: "20px" }}>
        {nodes.length > 0 && (
          <button
            onClick={handleInorder}
            style={{
              padding: "8px 16px",
              background: "#f59e0b",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Show Inorder Traversal with Reason
          </button>
        )}
      </div>

      {/* Inorder */}
      {showInorder && (
        <div style={{ marginTop: "20px", width: "800px", margin: "auto", textAlign: "left" }}>
          <h3 style={{ fontWeight: "bold", marginBottom: "10px" }}>Inorder Traversal Steps with Reasoning:</h3>
          <ol>
            {inorderSteps.slice(0, currentInStep).map((s, idx) => (
              <li key={idx} style={{ marginBottom: "8px" }}>
                <b>{s.node.value}</b> → {s.reason}
              </li>
            ))}
          </ol>

          <h3 style={{ fontWeight: "bold", marginTop: "20px" }}>Inorder Traversal Order:</h3>
          <ul style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {inorderSteps.slice(0, currentInStep).map((s, idx) => (
              <li
                key={idx}
                style={{
                  padding: "8px 12px",
                  background: "#4f46e5",
                  color: "white",
                  borderRadius: "8px",
                  fontWeight: "bold",
                  transform: "scale(0)",
                  animation: "popIn 0.5s forwards",
                  animationDelay: `${idx * 0.3}s`,
                }}
              >
                {s.node.value}
              </li>
            ))}
          </ul>
          <style>
            {`
              @keyframes popIn {
                to {
                  transform: scale(1);
                }
              }
            `}
          </style>

          {/* ===== TAB PANEL ===== */}
          <div style={{ marginTop: "30px" }}>
            <h3 style={{ fontWeight: "bold", marginBottom: "10px" }}>Code Implementation in Different Languages:</h3>
            <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
              {["C", "C++", "Java", "Python"].map((lang) => (
                <button
                  key={lang}
                  onClick={() => setActiveTab(lang)}
                  style={{
                    padding: "6px 12px",
                    background: activeTab === lang ? "#4f46e5" : "#e5e7eb",
                    color: activeTab === lang ? "white" : "black",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                    fontWeight: "bold",
                  }}
                >
                  {lang}
                </button>
              ))}
            </div>
            <div className="bg-black text-green-400">
            <pre
              style={{
                background: "#111827",
                color: "#f9fafb",
                padding: "20px",
                borderRadius: "8px",
                textAlign: "left",
                overflowX: "auto",
                fontSize: "14px",
              }}
            >
              {codeSnippets[activeTab]}
            </pre>
            </div>
          </div>
        </div>
      )}
    </div>
    <Footer/>
    </>
  );

  
}

export default Algorithm;

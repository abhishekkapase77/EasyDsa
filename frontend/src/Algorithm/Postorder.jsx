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

// ==== Postorder Traversal ====
function postorderTraversalWithReason(root) {
  const steps = [];
  function traverse(node) {
    if (!node) return;
    traverse(node.left);
    traverse(node.right);

    let reason = `We visit node ${node.value} because in postorder traversal, after finishing its left and right subtrees we process the current node.`;
    if (!node.parent) {
      reason += " This is the root node, so it is visited last after all its children.";
    } else if (node.parent.left === node) {
      reason += ` Node ${node.value} is the left child of ${node.parent.value}, so it is visited before its parent but after left and right subtrees.`;
    } else {
      reason += ` Node ${node.value} is the right child of ${node.parent.value}, so it is visited before its parent but after left and right subtrees.`;
    }

    steps.push({ node, reason });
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
  const [postorderSteps, setPostorderSteps] = useState([]);
  const [currentBuildStep, setCurrentBuildStep] = useState(0);
  const [currentPostStep, setCurrentPostStep] = useState(0);
  const [showPostorder, setShowPostorder] = useState(false);
  const [rootNode, setRootNode] = useState(null);
  const [activeTab, setActiveTab] = useState("Java"); // Default tab is Java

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
    setShowPostorder(false);
    setCurrentPostStep(0);
  };

  // ---- Postorder Traversal ----
  const handlePostorder = () => {
    if (!rootNode) return;
    const steps = postorderTraversalWithReason(rootNode);
    setPostorderSteps(steps);
    setCurrentPostStep(0);
    setShowPostorder(true);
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

  // ---- Animate Postorder ----
  useEffect(() => {
    if (!postorderSteps.length) return;
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setCurrentPostStep(i);
      if (i >= postorderSteps.length) clearInterval(interval);
    }, 1000);
    return () => clearInterval(interval);
  }, [postorderSteps]);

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

void postorder(struct Node* root) {
    struct Node* stack[100];
    struct Node* output[100];
    int top = -1, outTop = -1;
    struct Node* curr = root;
    while (curr != NULL || top != -1) {
        while (curr != NULL) {
            output[++outTop] = curr;
            stack[++top] = curr;
            curr = curr.right;
        }
        curr = stack[top--];
        curr = curr->left;
    }
    for (int i = outTop; i >= 0; i--) {
        printf("%d ", output[i]->data);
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

    printf("Postorder Traversal: ");
    postorder(root);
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

void postorder(Node* root) {
    stack<Node*> st, out;
    Node* curr = root;
    while (curr || !st.empty()) {
        while (curr) {
            out.push(curr);
            st.push(curr);
            curr = curr->right;
        }
        curr = st.top(); st.pop();
        curr = curr->left;
    }
    while (!out.empty()) {
        cout << out.top()->data << " ";
        out.pop();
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

    cout << "Postorder Traversal: ";
    postorder(root);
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

    // Iterative Postorder Traversal
    void displayPostorder() {
        Stack<Node> stack1 = new Stack<>();
        Stack<Node> stack2 = new Stack<>();
        if (root != null) stack1.push(root);
        while (!stack1.isEmpty()) {
            Node node = stack1.pop();
            stack2.push(node);
            if (node.left != null) stack1.push(node.left);
            if (node.right != null) stack1.push(node.right);
        }
        while (!stack2.isEmpty()) {
            System.out.print(stack2.pop().data + "\\t");
        }
    }
}

public class NonRecursiveTree {
    public static void main(String[] args) {
        BST b1 = new BST();
        b1.createBST();

        System.out.println("\\nPostorder :");
        b1.displayPostorder();
    }
}`,

    Python: `class Node:
    def __init__(self, value):
        self.data = value
        self.left = None
        self.right = None

def postorder(root):
    stack1, stack2 = [], []
    if root:
        stack1.append(root)
    while stack1:
        curr = stack1.pop()
        stack2.append(curr)
        if curr.left:
            stack1.append(curr.left)
        if curr.right:
            stack1.append(curr.right)
    while stack2:
        print(stack2.pop().data, end=" ")

root = Node(4)
root.left = Node(2)
root.right = Node(6)
root.left.left = Node(1)
root.left.right = Node(3)
root.right.left = Node(5)
root.right.right = Node(7)

print("Postorder Traversal:")
postorder(root)`
  };

  return (
    <>
    <Navbar/>
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2 style={{ fontSize: "26px", fontWeight: "bold", marginBottom: "10px", color: "#1e3a8a" }}>
        Postorder Tree Traversal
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
                        postorderSteps.slice(0, currentPostStep).some((s) => s.node.value === n.value)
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
            onClick={handlePostorder}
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
            Show Postorder Traversal with Reason
          </button>
        )}
      </div>

      {/* Postorder */}
      {showPostorder && (
        <div style={{ marginTop: "20px", width: "800px", margin: "auto", textAlign: "left" }}>
          <h3 style={{ fontWeight: "bold", marginBottom: "10px" }}>Postorder Traversal Steps with Reasoning:</h3>
          <ol>
            {postorderSteps.slice(0, currentPostStep).map((s, idx) => (
              <li key={idx} style={{ marginBottom: "8px" }}>
                <b>{s.node.value}</b> → {s.reason}
              </li>
            ))}
          </ol>

          <h3 style={{ fontWeight: "bold", marginTop: "20px" }}>Postorder Traversal Order:</h3>
          <ul style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {postorderSteps.slice(0, currentPostStep).map((s, idx) => (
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
            
            <pre
              style={{
                background: "#000000ff",
                color: "#17ff07fff" ,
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
      )}
    </div>
     <Footer/>
    </>
   
  );
}

export default Algorithm;

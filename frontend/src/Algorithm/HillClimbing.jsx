//HillClimbing
import React, { useState } from "react";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";
// Node component to display heuristic value
const HCNode = ({ name, h, current, nextBest }) => {
  let bg = "bg-gray-200";
  if (current) bg = "bg-green-500 text-white";
  else if (nextBest) bg = "bg-yellow-400";
  return (
    <div className="flex flex-col items-center m-2">
      <div className={`w-16 h-16 flex items-center justify-center rounded ${bg} border`}>
        {name}
      </div>
      <div className="text-sm mt-1">h: {h}</div>
    </div>
  );
};

export default function HillClimbingVisualizer() {
  const [nodesInput, setNodesInput] = useState("A:3\nB:6\nC:4\nD:7\nE:2");
  const [nodes, setNodes] = useState([
    { name: "A", h: 3 },
    { name: "B", h: 6 },
    { name: "C", h: 4 },
    { name: "D", h: 7 },
    { name: "E", h: 2 }
  ]);

  const [currentNode, setCurrentNode] = useState(null);
  const [nextBestNode, setNextBestNode] = useState(null);
  const [log, setLog] = useState([]);
  const [running, setRunning] = useState(false);
  const [activeTab, setActiveTab] = useState("c");

  const parseNodesInput = (input) => {
    return input.split("\n").map(line => {
      const [name, h] = line.split(":");
      return { name: name.trim(), h: Number(h.trim()) };
    });
  };

  const applyNodesInput = () => {
    const parsed = parseNodesInput(nodesInput);
    setNodes(parsed);
    setCurrentNode(null);
    setNextBestNode(null);
    setLog([]);
  };

  const hillClimbing = async () => {
    setRunning(true);
    let current = nodes[0]; // start with first node
    setCurrentNode(current.name);
    setLog([`Starting at node ${current.name} with h=${current.h}`]);

    while (true) {
      // Find neighbors with higher heuristic
      let betterNeighbors = nodes.filter(n => n.h > current.h && n.name !== current.name);
      if (betterNeighbors.length === 0) {
        setLog(prev => [...prev, `No better neighbors found. Local maximum at ${current.name} (h=${current.h})`]);
        break;
      }
      // Pick the best neighbor
      let nextBest = betterNeighbors.reduce((a, b) => (b.h > a.h ? b : a));
      setNextBestNode(nextBest.name);
      setLog(prev => [...prev, `Moving to node ${nextBest.name} with h=${nextBest.h}`]);
      await new Promise(res => setTimeout(res, 1000));
      setCurrentNode(nextBest.name);
      current = nextBest;
    }

    setNextBestNode(null);
    setRunning(false);
  };

  const codeSnippets = {
    c: `#include <stdio.h>

typedef struct Node {
    char name;
    int h; // heuristic value
} Node;

int main() {
    Node nodes[] = { {'A',3}, {'B',6}, {'C',4}, {'D',7}, {'E',2} };
    int n = 5;
    Node current = nodes[0];
    printf("Starting at node %c with h=%d\n", current.name, current.h);

    while (1) {
        int maxH = current.h;
        Node *next = NULL;
        for (int i = 0; i < n; i++) {
            if (nodes[i].h > maxH && nodes[i].name != current.name) {
                maxH = nodes[i].h;
                next = &nodes[i];
            }
        }
        if (next == NULL) {
            printf("Local maximum reached at node %c with h=%d\n", current.name, current.h);
            break;
        }
        current = *next;
        printf("Moving to node %c with h=%d\n", current.name, current.h);
    }
    return 0;
}
`,
    cpp: `#include <bits/stdc++.h>
using namespace std;

struct Node {
    string name;
    int h; // heuristic
};

int main() {
    vector<Node> nodes = { {"A",3}, {"B",6}, {"C",4}, {"D",7}, {"E",2} };
    Node current = nodes[0];
    cout << "Starting at node " << current.name << " with h=" << current.h << endl;

    while(true) {
        int maxH = current.h;
        Node* next = nullptr;
        for(auto &n : nodes) {
            if(n.h > maxH && n.name != current.name) {
                maxH = n.h;
                next = &n;
            }
        }
        if(next == nullptr) {
            cout << "Local maximum reached at node " << current.name << " with h=" << current.h << endl;
            break;
        }
        current = *next;
        cout << "Moving to node " << current.name << " with h=" << current.h << endl;
    }
}
`,
    java: `class Node {
    String name;
    int h;
    Node(String name, int h){ this.name = name; this.h = h; }
}

public class HillClimbing {
    public static void main(String[] args) {
        Node[] nodes = { new Node("A",3), new Node("B",6), new Node("C",4), new Node("D",7), new Node("E",2) };
        Node current = nodes[0];
        System.out.println("Starting at node " + current.name + " with h=" + current.h);

        while(true){
            int maxH = current.h;
            Node next = null;
            for(Node n : nodes){
                if(n.h > maxH && !n.name.equals(current.name)){
                    maxH = n.h;
                    next = n;
                }
            }
            if(next == null){
                System.out.println("Local maximum reached at node " + current.name + " with h=" + current.h);
                break;
            }
            current = next;
            System.out.println("Moving to node " + current.name + " with h=" + current.h);
        }
    }
}
`,
    python: `nodes = [("A",3), ("B",6), ("C",4), ("D",7), ("E",2)]
current = nodes[0]
print(f"Starting at node {current[0]} with h={current[1]}")

while True:
    better_neighbors = [n for n in nodes if n[1] > current[1] and n[0] != current[0]]
    if not better_neighbors:
        print(f"Local maximum reached at node {current[0]} with h={current[1]}")
        break
    next_best = max(better_neighbors, key=lambda x: x[1])
    print(f"Moving to node {next_best[0]} with h={next_best[1]}")
    current = next_best
`
  };

  return (
    <>
    <Navbar/>
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      {/* Theory */}
      <div className="shadow-md border rounded p-6 space-y-4">
        <h1 className="text-3xl font-bold">Hill Climbing Algorithm</h1>
        <p className="text-lg">
          Hill Climbing is a heuristic search algorithm that starts from an initial node 
          and moves to the neighbor with the highest heuristic value. The process repeats 
          until no neighbor has a higher value (local maximum).
        </p>
      </div>

      {/* User Input */}
      <div className="shadow-md border rounded p-6 space-y-4">
        <h2 className="text-2xl font-semibold">Custom Nodes Input</h2>
        <label className="font-semibold">Nodes (node:heuristic)</label>
        <textarea
          rows={5}
          className="w-full border rounded p-2"
          value={nodesInput}
          onChange={(e) => setNodesInput(e.target.value)}
        />
        <button
          onClick={applyNodesInput}
          className="px-4 py-2 bg-green-500 text-white rounded mt-2"
        >
          Apply
        </button>
      </div>

      {/* Visualization */}
      <div className="shadow-md border rounded p-6 space-y-4">
        <h2 className="text-2xl font-semibold">Visualization</h2>
        <button
          disabled={running}
          onClick={hillClimbing}
          className="px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50"
        >
          Start Hill Climbing
        </button>

        <div className="flex flex-wrap mt-4 justify-center">
          {nodes.map(n => (
            <HCNode
              key={n.name}
              name={n.name}
              h={n.h}
              current={n.name === currentNode}
              nextBest={n.name === nextBestNode}
            />
          ))}
        </div>

        {/* Step Log */}
        <div className="p-3 border rounded bg-green-50 mt-4">
          <h3 className="font-semibold">Step Log</h3>
          <ul className="list-disc list-inside space-y-1">
            {log.map((entry, i) => <li key={i}>{entry}</li>)}
          </ul>
        </div>
      </div>

      {/* Code Tabs */}
      <div className="shadow-md border rounded p-6">
        <h2 className="text-2xl font-semibold mb-4">Code in Different Languages</h2>
        <div className="flex space-x-2 mb-4">
          {["c", "cpp", "java", "python"].map(lang => (
            <button
              key={lang}
              onClick={() => setActiveTab(lang)}
              className={`px-4 py-2 rounded ${
                activeTab === lang ? "bg-blue-500 text-white" : "bg-gray-200 text-black"
              }`}
            >
              {lang.toUpperCase()}
            </button>
          ))}
        </div>
        <pre className="bg-black text-green-400 p-4 rounded overflow-auto text-sm">
          {codeSnippets[activeTab]}
        </pre>
      </div>
    </div>
    <Footer/>
    </>
  );
}

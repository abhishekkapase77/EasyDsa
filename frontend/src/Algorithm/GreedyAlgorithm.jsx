//GreedyAlgorithm
import React, { useState } from "react";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";
// Node component with edges visualization
const Node = ({ name, neighbors, visited, frontier, start, goal }) => {
  let bg = "bg-gray-200";
  if (start) bg = "bg-green-500 text-white";
  else if (goal) bg = "bg-red-500 text-white";
  else if (visited) bg = "bg-blue-500 text-white";
  else if (frontier) bg = "bg-yellow-400";

  return (
    <div className="flex flex-col items-center">
      <div className={`w-12 h-12 flex items-center justify-center rounded ${bg} border`}>
        {name}
      </div>
      {neighbors.length > 0 && (
        <div className="text-sm mt-1">
          {neighbors.map((n, i) => (
            <span key={i}>
              {i > 0 && ", "}→ {n}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default function GreedyBestFirstSearch() {
  const [graph, setGraph] = useState({ A: ["B", "C"], B: ["D"], C: ["D"], D: [] });
  const [heuristic, setHeuristic] = useState({ A: 7, B: 6, C: 2, D: 0 });
  const [visited, setVisited] = useState([]);
  const [frontier, setFrontier] = useState([]);
  const [log, setLog] = useState([]);
  const [running, setRunning] = useState(false);
  const [activeTab, setActiveTab] = useState("c");

  const [edgesInput, setEdgesInput] = useState("A:B,C\nB:D\nC:D\nD:");
  const [heuristicInput, setHeuristicInput] = useState("A:7\nB:6\nC:2\nD:0");
  const [startNode, setStartNode] = useState("A");
  const [goalNode, setGoalNode] = useState("D");

  const parseGraphInput = (input) => {
    const g = {};
    input.split("\n").forEach((line) => {
      const [node, neighbors] = line.split(":");
      g[node.trim()] = neighbors ? neighbors.split(",").map(n => n.trim()).filter(Boolean) : [];
    });
    return g;
  };

  const parseHeuristicInput = (input) => {
    const h = {};
    input.split("\n").forEach((line) => {
      const [node, value] = line.split(":");
      h[node.trim()] = Number(value.trim());
    });
    return h;
  };

  const greedyBFS = async (start, goal) => {
    setRunning(true);
    let frontierArr = [{ node: start, h: heuristic[start] }];
    let visitedArr = [];
    let stepLog = [];

    while (frontierArr.length > 0) {
      frontierArr.sort((a, b) => a.h - b.h);
      let current = frontierArr.shift();
      visitedArr.push(current.node);
      stepLog.push(`Visiting ${current.node}`);

      if (current.node === goal) {
        stepLog.push(`Reached goal ${goal}!`);
        break;
      }

      for (let neighbor of graph[current.node]) {
        if (!visitedArr.includes(neighbor) && !frontierArr.some(f => f.node === neighbor)) {
          frontierArr.push({ node: neighbor, h: heuristic[neighbor] });
          stepLog.push(`Adding ${neighbor} to frontier with h=${heuristic[neighbor]}`);
        }
      }

      setVisited([...visitedArr]);
      setFrontier([...frontierArr.map(f => f.node)]);
      setLog([...stepLog]);
      await new Promise((res) => setTimeout(res, 1000));
    }

    setRunning(false);
  };

  const handleApplyInput = () => {
    setGraph(parseGraphInput(edgesInput));
    setHeuristic(parseHeuristicInput(heuristicInput));
    setVisited([]);
    setFrontier([]);
    setLog([]);
  };

  const codeSnippets = {
    c: `#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    char name;
    int h; // heuristic
} Node;

// Pseudo function for Greedy BFS
void greedyBFS(char start, char goal) {
    printf("Starting Greedy BFS from %c to %c\n", start, goal);
    // Normally use a priority queue by heuristic
    // Push start node to frontier
    // While frontier not empty:
    //   Pop node with smallest h
    //   If goal, stop
    //   Add neighbors to frontier
}

int main() {
    greedyBFS('A', 'G');
    return 0;
}
`,
    cpp: `#include <bits/stdc++.h>
using namespace std;

struct Node {
    char name;
    int h; // heuristic
};

void greedyBFS(char start, char goal) {
    cout << "Starting Greedy BFS from " << start << " to " << goal << endl;
    // Use priority_queue<Node> with comparator on h
    // Push start node
    // While not empty:
    //   Pop node with smallest h
    //   If goal, break
    //   Push neighbors
}

int main() {
    greedyBFS('A', 'G');
    return 0;
}
`,
    java: `import java.util.*;

class Node {
    char name;
    int h; // heuristic
    Node(char n, int heuristic) { name = n; h = heuristic; }
}

public class GreedyBFS {
    public static void greedyBFS(char start, char goal) {
        System.out.println("Starting Greedy BFS from " + start + " to " + goal);
        // Use PriorityQueue<Node> sorted by h
        // Add start node
        // While queue not empty:
        //   Poll node with smallest h
        //   If goal, break
        //   Add neighbors
    }

    public static void main(String[] args) {
        greedyBFS('A', 'G');
    }
}
`,
    python: `import heapq

def greedy_bfs(start, goal, graph, heuristic):
    pq = [(heuristic[start], start)]
    visited = []
    while pq:
        _, node = heapq.heappop(pq)
        if node in visited:
            continue
        visited.append(node)
        print(f"Visiting {node}")
        if node == goal:
            print(f"Reached {goal}!")
            break
        for neighbor in graph.get(node, []):
            if neighbor not in visited:
                heapq.heappush(pq, (heuristic[neighbor], neighbor))

graph = {
    'A': ['B', 'C'],
    'B': ['D', 'E'],
    'C': ['F'],
    'D': [],
    'E': ['G'],
    'F': ['G'],
    'G': []
}

heuristic = {'A':7, 'B':6, 'C':2, 'D':5, 'E':1, 'F':2, 'G':0}

greedy_bfs('A', 'G', graph, heuristic)
`
  };

  return (
    <>
    <Navbar/>
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      {/* Theory Section */}
      <div className="shadow-md border rounded p-6 space-y-4">
        <h1 className="text-3xl font-bold">Greedy Best First Search</h1>
        <p className="text-lg">
          Greedy Best First Search (GBFS) is a heuristic search algorithm.
          It selects the next node to visit based on the heuristic h(n) value
          that estimates closeness to the goal.
        </p>
      </div>

      {/* User Input */}
      <div className="shadow-md border rounded p-6 space-y-4">
        <h2 className="text-2xl font-semibold">Custom Graph Input</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="font-semibold">Edges (node:neighbor1,neighbor2)</label>
            <textarea
              rows={5}
              className="w-full border rounded p-2"
              value={edgesInput}
              onChange={(e) => setEdgesInput(e.target.value)}
            />
          </div>
          <div>
            <label className="font-semibold">Heuristic (node:value)</label>
            <textarea
              rows={5}
              className="w-full border rounded p-2"
              value={heuristicInput}
              onChange={(e) => setHeuristicInput(e.target.value)}
            />
          </div>
        </div>
        <div className="flex space-x-4 mt-2">
          <input
            className="border rounded p-2 w-24"
            placeholder="Start"
            value={startNode}
            onChange={(e) => setStartNode(e.target.value)}
          />
          <input
            className="border rounded p-2 w-24"
            placeholder="Goal"
            value={goalNode}
            onChange={(e) => setGoalNode(e.target.value)}
          />
          <button
            onClick={handleApplyInput}
            className="px-4 py-2 bg-green-500 text-white rounded"
          >
            Apply
          </button>
        </div>
      </div>

      {/* Visualization */}
      <div className="shadow-md border rounded p-6 space-y-4">
        <h2 className="text-2xl font-semibold">Graph Visualization</h2>
        <button
          disabled={running}
          onClick={() => greedyBFS(startNode, goalNode)}
          className="px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50"
        >
          Start Search
        </button>

        {/* Node Graph */}
        <div className="flex flex-wrap gap-6 mt-4 justify-center">
          {Object.keys(graph).map((node) => (
            <Node
              key={node}
              name={node}
              neighbors={graph[node]}
              visited={visited.includes(node)}
              frontier={frontier.includes(node)}
              start={node === startNode}
              goal={node === goalNode}
            />
          ))}
        </div>

        {/* Logs */}
        <div className="grid grid-cols-2 gap-4 mt-4">
          <div className="p-3 border rounded bg-blue-50">
            <h3 className="font-semibold">Visited Nodes</h3>
            <p>{visited.join(", ") || "None"}</p>
          </div>
          <div className="p-3 border rounded bg-yellow-50">
            <h3 className="font-semibold">Frontier</h3>
            <p>{frontier.join(", ") || "Empty"}</p>
          </div>
        </div>
        <div className="p-3 border rounded bg-green-50">
          <h3 className="font-semibold">Step Log</h3>
          <ul className="list-disc list-inside space-y-1">
            {log.map((entry, i) => (
              <li key={i}>{entry}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Simple Tab Panel */}
      <div className="shadow-md border rounded p-6">
        <h2 className="text-2xl font-semibold mb-4">Code in Different Languages</h2>
        <div className="flex space-x-2 mb-4">
          {["c", "cpp", "java", "python"].map((lang) => (
            <button
              key={lang}
              onClick={() => setActiveTab(lang)}
              className={`px-4 py-2 rounded ${
                activeTab === lang
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200 text-black"
              }`}
            >
              {lang.toUpperCase()}
            </button>
          ))}
        </div>
        <pre className="bg-black text-green-400p-4 rounded overflow-auto text-sm">
          {codeSnippets[activeTab]}
        </pre>
      </div>
    </div>
    <Footer/>
    </>
  );
}

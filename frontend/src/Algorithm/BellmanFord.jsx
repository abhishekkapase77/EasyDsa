//BellmanFord
import React, { useState } from "react";
import Navbar from "../component/navbar";
import Footer from "../component/Footer";
// Node component showing distance and update highlight
const BFNode = ({ name, distance, updated, start }) => {
  let bg = start ? "bg-green-500 text-white" : updated ? "bg-yellow-400" : "bg-gray-200";
  return (
    <div className="flex flex-col items-center">
      <div className={`w-16 h-16 flex items-center justify-center rounded ${bg} border`}>
        {name}
      </div>
      <div className="text-sm mt-1">dist: {distance === Infinity ? "∞" : distance}</div>
    </div>
  );
};

// Edge component
const Edge = ({ from, to, weight }) => (
  <div className="text-sm text-center">{from} → {to} ({weight})</div>
);

export default function BellmanFordVisualizer() {
  const [graph, setGraph] = useState({
    A: [{ to: "B", w: 4 }, { to: "C", w: 2 }],
    B: [{ to: "C", w: 3 }, { to: "D", w: 2 }],
    C: [{ to: "B", w: 1 }, { to: "D", w: 4 }],
    D: []
  });
  const [startNode, setStartNode] = useState("A");
  const [distances, setDistances] = useState({});
  const [log, setLog] = useState([]);
  const [updatedNodes, setUpdatedNodes] = useState([]);
  const [running, setRunning] = useState(false);
  const [activeTab, setActiveTab] = useState("c");

  // User input
  const [edgesInput, setEdgesInput] = useState("A:B,4,C,2\nB:C,3,D,2\nC:B,1,D,4\nD:");

  const parseGraphInput = (input) => {
    const g = {};
    input.split("\n").forEach((line) => {
      const [node, rest] = line.split(":");
      g[node.trim()] = [];
      if (rest) {
        const arr = rest.split(",");
        for (let i = 0; i < arr.length; i += 2) {
          g[node.trim()].push({ to: arr[i].trim(), w: Number(arr[i + 1]) });
        }
      }
    });
    return g;
  };

  const applyGraphInput = () => {
    const g = parseGraphInput(edgesInput);
    setGraph(g);
    const dist = {};
    Object.keys(g).forEach(node => dist[node] = Infinity);
    dist[startNode] = 0;
    setDistances(dist);
    setLog([]);
    setUpdatedNodes([]);
  };

  const bellmanFord = async (start) => {
    setRunning(true);
    let dist = {};
    Object.keys(graph).forEach(node => dist[node] = Infinity);
    dist[start] = 0;
    let stepLog = [];
    const nodes = Object.keys(graph);
    const n = nodes.length;

    for (let i = 1; i <= n - 1; i++) {
      stepLog.push(`Iteration ${i}`);
      let updatedThisIteration = [];
      for (let u of nodes) {
        for (let edge of graph[u]) {
          if (dist[u] + edge.w < dist[edge.to]) {
            dist[edge.to] = dist[u] + edge.w;
            stepLog.push(`Relaxing edge ${u} → ${edge.to} with weight ${edge.w}`);
            updatedThisIteration.push(edge.to);
          }
        }
      }
      setDistances({ ...dist });
      setUpdatedNodes(updatedThisIteration);
      setLog([...stepLog]);
      await new Promise(res => setTimeout(res, 1000));
    }

    // Check for negative cycles
    for (let u of nodes) {
      for (let edge of graph[u]) {
        if (dist[u] + edge.w < dist[edge.to]) {
          stepLog.push(`Graph contains a negative weight cycle!`);
          setLog([...stepLog]);
          setRunning(false);
          return;
        }
      }
    }

    setUpdatedNodes([]);
    setLog([...stepLog]);
    setRunning(false);
  };

  const codeSnippets = {
    c: `#include <stdio.h>
#include <limits.h>

#define V 5 // number of vertices

void bellmanFord(int graph[V][V], int start) {
    int dist[V];
    for(int i=0;i<V;i++) dist[i] = INT_MAX;
    dist[start] = 0;

    for(int i=1;i<V;i++) {
        for(int u=0;u<V;u++) {
            for(int v=0;v<V;v++) {
                if(graph[u][v] != 0 && dist[u] != INT_MAX && dist[u] + graph[u][v] < dist[v])
                    dist[v] = dist[u] + graph[u][v];
            }
        }
    }

    // Print distances
    for(int i=0;i<V;i++)
        printf("Distance from %d to %d: %d\n", start, i, dist[i]);
}

int main() {
    int graph[V][V] = { /* adjacency matrix with weights */ };
    bellmanFord(graph, 0);
    return 0;
}
`,
    cpp: `#include <bits/stdc++.h>
using namespace std;

void bellmanFord(int V, vector<tuple<int,int,int>> edges, int start) {
    vector<int> dist(V, INT_MAX);
    dist[start] = 0;

    for(int i=1;i<V;i++) {
        for(auto [u,v,w]: edges) {
            if(dist[u] != INT_MAX && dist[u]+w < dist[v])
                dist[v] = dist[u]+w;
        }
    }

    for(int i=0;i<V;i++)
        cout << "Distance from " << start << " to " << i << ": " << dist[i] << endl;
}

int main() {
    int V = 5;
    vector<tuple<int,int,int>> edges = { /* {u,v,weight} */ };
    bellmanFord(V, edges, 0);
}
`,
    java: `import java.util.*;

class Edge {
    int from, to, weight;
    Edge(int u, int v, int w){ from=u; to=v; weight=w; }
}

public class BellmanFord {
    public static void bellmanFord(int V, List<Edge> edges, int start){
        int[] dist = new int[V];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[start] = 0;

        for(int i=1;i<V;i++){
            for(Edge e : edges){
                if(dist[e.from] != Integer.MAX_VALUE && dist[e.from]+e.weight < dist[e.to])
                    dist[e.to] = dist[e.from]+e.weight;
            }
        }

        for(int i=0;i<V;i++)
            System.out.println("Distance from " + start + " to " + i + ": " + dist[i]);
    }

    public static void main(String[] args){
        int V = 5;
        List<Edge> edges = new ArrayList<>(); // add edges
        bellmanFord(V, edges, 0);
    }
}
`,
    python: `def bellman_ford(V, edges, start):
    dist = [float('inf')] * V
    dist[start] = 0

    for i in range(V-1):
        for u,v,w in edges:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w

    for i in range(V):
        print(f"Distance from {start} to {i}: {dist[i]}")

# Example usage
V = 5
edges = [(0,1,6),(0,2,7),(1,2,8),(1,3,5),(1,4,-4),(2,3,-3),(2,4,9),(3,1,-2),(4,0,2),(4,3,7)]
bellman_ford(V, edges, 0)
`
  };

  return (
    <>
    <Navbar/>
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      {/* Theory */}
      <div className="shadow-md border rounded p-6 space-y-4">
        <h1 className="text-3xl font-bold">Bellman-Ford Algorithm</h1>
        <p className="text-lg">
          Bellman-Ford finds shortest paths from a single source node to all other nodes in a weighted graph.
          It works with negative edge weights and relaxes all edges V-1 times, checking for negative cycles.
        </p>
      </div>

      {/* User Input */}
      <div className="shadow-md border rounded p-6 space-y-4">
        <h2 className="text-2xl font-semibold">Custom Graph Input</h2>
        <label className="font-semibold">Edges (node:neighbor,weight,...)</label>
        <textarea
          rows={5}
          className="w-full border rounded p-2"
          value={edgesInput}
          onChange={e => setEdgesInput(e.target.value)}
        />
        <div className="flex space-x-4 mt-2">
          <input
            className="border rounded p-2 w-24"
            placeholder="Start Node"
            value={startNode}
            onChange={(e) => setStartNode(e.target.value)}
          />
          <button
            onClick={applyGraphInput}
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
          onClick={() => bellmanFord(startNode)}
          className="px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50"
        >
          Start Algorithm
        </button>

        {/* Node visualization */}
        <div className="flex flex-wrap gap-6 mt-4 justify-center">
          {Object.keys(graph).map(node => (
            <BFNode
              key={node}
              name={node}
              distance={distances[node]}
              updated={updatedNodes.includes(node)}
              start={node === startNode}
            />
          ))}
        </div>

        {/* Edge list */}
        <div className="flex flex-wrap gap-6 mt-2 justify-center">
          {Object.keys(graph).map(u =>
            graph[u].map((edge, idx) => (
              <Edge key={`${u}-${idx}`} from={u} to={edge.to} weight={edge.w} />
            ))
          )}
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

import React, { useState } from "react";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer"

export default function BFSWithCode() {
  const [visitedNodes, setVisitedNodes] = useState([]);
  const [queueNodes, setQueueNodes] = useState([]);
  const [reasonLog, setReasonLog] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const [selectedLang, setSelectedLang] = useState("C");

  // Graph (adjacency list)
  const graph = {
    1: [2, 4],
    2: [1, 3, 5],
    3: [2],
    4: [1],
    5: [2]
  };

  // Node positions
  const positions = {
    1: { x: 150, y: 50 },
    2: { x: 50, y: 150 },
    3: { x: 50, y: 250 },
    4: { x: 250, y: 150 },
    5: { x: 150, y: 250 }
  };

  // BFS animation
  const bfs = async (start) => {
    setIsRunning(true);
    let visited = new Set();
    let queue = [start];
    setQueueNodes([...queue]);
    setVisitedNodes([]);
    setReasonLog([`Starting BFS from node ${start}`]);
    visited.add(start);

    while (queue.length > 0) {
      const node = queue.shift();
      setQueueNodes([...queue]);
      setVisitedNodes((prev) => [...prev, node]);
      setReasonLog((prev) => [...prev, `Visited node ${node}`]);
      await new Promise((r) => setTimeout(r, 800));

      for (let neighbor of graph[node]) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
          setQueueNodes([...queue]);
          setReasonLog((prev) => [...prev, `Neighbor node ${neighbor} added to the queue`]);
          await new Promise((r) => setTimeout(r, 800));
        }
      }
      setReasonLog((prev) => [...prev, `Queue after visiting node ${node}: [${queue.join(", ")}]`]);
    }

    setReasonLog((prev) => [...prev, "BFS Completed!"]);
    setQueueNodes([]);
    setIsRunning(false);
  };

  // BFS programs for different languages
  const bfsPrograms = {
    C: `#include <stdio.h>
#include <stdlib.h>
void BFS(int graph[5][5], int start) {
    int visited[5] = {0}, queue[5], front = 0, rear = 0;
    queue[rear++] = start;
    visited[start-1] = 1;
    while(front < rear){
        int node = queue[front++];
        printf("%d ", node);
        for(int i=0; i<5; i++){
            if(graph[node-1][i] && !visited[i]){
                queue[rear++] = i+1;
                visited[i] = 1;
            }
        }
    }
}
int main() { int graph[5][5] = { ... }; BFS(graph, 1); return 0; }`,
    CPP: `#include <bits/stdc++.h>
using namespace std;
void BFS(vector<int> graph[], int start){
    vector<bool> visited(6,false);
    queue<int> q;
    q.push(start); visited[start]=true;
    while(!q.empty()){
        int node = q.front(); q.pop();
        cout << node << " ";
        for(int neighbor: graph[node]){
            if(!visited[neighbor]){
                visited[neighbor]=true; q.push(neighbor);
            }
        }
    }
}
int main(){ vector<int> graph[6]; ... BFS(graph,1); return 0; }`,
    Java: `import java.util.*;
class BFS {
    public static void main(String[] args){
        int[][] graph = { ... };
        boolean[] visited = new boolean[graph.length];
        Queue<Integer> q = new LinkedList<>();
        q.add(1); visited[1]=true;
        while(!q.isEmpty()){
            int node = q.poll();
            System.out.print(node + " ");
            for(int i=0;i<graph[node].length;i++){
                if(graph[node][i]==1 && !visited[i]){
                    q.add(i); visited[i]=true;
                }
            }
        }
    }
}`,
    Python: `from collections import deque
def BFS(graph,start):
    visited = set()
    queue = deque([start])
    visited.add(start)
    while queue:
        node = queue.popleft()
        print(node,end=' ')
        for neighbor in graph[node]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)
graph = {1:[2,4],2:[1,3,5],3:[2],4:[1],5:[2]}
BFS(graph,1)`
  };

  return (
    <><Navbar/>
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-center mb-4">Breadth-First Search (BFS)</h1>

      {/* BFS Information */} <div className="border p-4 rounded-lg bg-gray-100"> <h2 className="text-xl font-semibold mb-2">What is BFS?</h2> <p className="mb-2"> BFS (Breadth-First Search) visits nodes level by level using a queue. It explores all neighbors of a node before going deeper. </p> <ul className="list-disc ml-5 mb-2"> <li>Visits each node exactly once</li> <li>Explores neighbors first before moving deeper</li> <li>Useful for shortest paths in unweighted graphs</li> <li>Uses a queue to track nodes to visit</li> </ul> <p> Example Graph:<br /> 1 → 2, 4<br /> 2 → 1, 3, 5<br /> 3 → 2<br /> 4 → 1<br /> 5 → 2 </p> </div>
      {/* Run BFS Button */}
      <div className="text-center">
        <button
          className={`px-6 py-2 rounded text-white ${isRunning ? "bg-gray-400" : "bg-blue-500"}`}
          onClick={() => bfs(1)}
          disabled={isRunning}
        >
          {isRunning ? "BFS Running..." : "Run BFS from Node 1"}
        </button>
      </div>

      {/* Panels */}
      <div className="flex flex-col md:flex-row gap-6 mt-4">
        {/* Graph Panel */}
        <div className="flex-1 relative w-full h-[300px] border bg-gray-50 rounded-lg p-2">
          {Object.keys(graph).map((node) =>
            graph[node].map((neighbor, idx) => {
              const x1 = positions[node].x + 15;
              const y1 = positions[node].y + 15;
              const x2 = positions[neighbor].x + 15;
              const y2 = positions[neighbor].y + 15;
              return (
                <svg key={`${node}-${neighbor}-${idx}`} className="absolute top-0 left-0 w-full h-full pointer-events-none">
                  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="black" strokeWidth="2" />
                </svg>
              );
            })
          )}
          {Object.keys(positions).map((node) => (
            <div
              key={node}
              className={`absolute w-10 h-10 rounded-full flex items-center justify-center font-bold text-white transition-colors duration-500 ${
                visitedNodes.includes(Number(node))
                  ? "bg-green-500"
                  : queueNodes.includes(Number(node))
                  ? "bg-yellow-500 animate-pulse"
                  : "bg-blue-500"
              }`}
              style={{ left: positions[node].x, top: positions[node].y }}
            >
              {node}
            </div>
          ))}
        </div>

        {/* Queue & Documentation Panel */}
        <div className="flex-1 flex flex-col gap-4">
          {/* Queue */}
          <div className="border p-4 rounded-lg bg-gray-100">
            <h2 className="font-bold mb-2">Queue</h2>
            {queueNodes.length > 0 ? (
              <div className="flex gap-2 flex-wrap">
                {queueNodes.map((q) => (
                  <div key={q} className="px-3 py-1 bg-yellow-400 rounded">{q}</div>
                ))}
              </div>
            ) : <p className="text-gray-500">Queue is empty</p>}
          </div>

          {/* Documentation */}
          <div className="border p-4 rounded-lg bg-gray-100 h-[300px] overflow-y-auto">
            <h2 className="font-bold mb-2">Step-by-Step Documentation</h2>
            <ul className="list-disc ml-5">
              {reasonLog.map((r,i) => <li key={i}>{r}</li>)}
            </ul>
          </div>
        </div>
      </div>

      {/* Traversal Order */}
      {visitedNodes.length > 0 && <p className="mt-4 text-center font-semibold">Traversal Order: {visitedNodes.join(" → ")}</p>}

      {/* Language Buttons */}
      <div className="flex gap-4 mt-6 justify-center">
        {["C","CPP","Java","Python"].map((lang) => (
          <button
            key={lang}
            className={`px-4 py-2 rounded ${selectedLang===lang ? "bg-blue-500 text-white" : "bg-gray-300"}`}
            onClick={() => setSelectedLang(lang)}
          >
            {lang}
          </button>
        ))}
      </div>

      {/* Code Display */}
      <div className="border p-4 rounded-lg bg-black text-green-400 font-mono mt-4 whitespace-pre-wrap overflow-x-auto">
        {bfsPrograms[selectedLang]}
      </div>
    </div>
    <Footer/></>
  );
}

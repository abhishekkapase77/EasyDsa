import React, { useState } from "react";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer"

export default function DFSWithCode() {
  const [visitedNodes, setVisitedNodes] = useState([]);
  const [stackNodes, setStackNodes] = useState([]);
  const [reasonLog, setReasonLog] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const [selectedLang, setSelectedLang] = useState("C");

  const graph = { 1: [2,4], 2: [1,3,5], 3: [2], 4: [1], 5: [2] };
  const positions = { 1: { x:150,y:50 }, 2:{x:50,y:150}, 3:{x:50,y:250}, 4:{x:250,y:150}, 5:{x:150,y:250} };

  // DFS recursive animation
  const dfs = async (node, visited, stack) => {
    visited.add(node);
    stack.push(node);
    setStackNodes([...stack]);
    setVisitedNodes((prev) => [...prev, node]);
    setReasonLog((prev) => [...prev, `Visit node ${node}`]);
    await new Promise(r => setTimeout(r, 800));

    for(let neighbor of graph[node]){
      if(!visited.has(neighbor)){
        setReasonLog((prev) => [...prev, `Go deeper from ${node} to neighbor ${neighbor}`]);
        await dfs(neighbor, visited, stack);
      }
    }
    stack.pop();
    setStackNodes([...stack]);
  };

  const startDFS = async (start) => {
    setIsRunning(true);
    setVisitedNodes([]);
    setStackNodes([]);
    setReasonLog([`Starting DFS from node ${start}`]);
    let visited = new Set();
    await dfs(start, visited, []);
    setReasonLog((prev) => [...prev, "DFS Completed!"]);
    setIsRunning(false);
  };

  const dfsPrograms = {
    C: `#include <stdio.h>

int visited[5] = {0};
int graph[5][5] = {
    {0,1,0,1,0},
    {1,0,1,0,1},
    {0,1,0,0,0},
    {1,0,0,0,0},
    {0,1,0,0,0}
};

void DFS(int node) {
    printf("%d ", node+1);
    visited[node] = 1;
    for(int i=0;i<5;i++){
        if(graph[node][i] && !visited[i]){
            DFS(i);
        }
    }
}

int main() {
    DFS(0); // Start DFS from node 1 (index 0)
    return 0;
}
`,
    CPP: `#include <bits/stdc++.h>
using namespace std;

vector<int> graph[5];
bool visited[5];

void DFS(int node){
    cout << node+1 << " ";
    visited[node] = true;
    for(int neighbor : graph[node]){
        if(!visited[neighbor]){
            DFS(neighbor);
        }
    }
}

int main(){
    graph[0] = {1,3};
    graph[1] = {0,2,4};
    graph[2] = {1};
    graph[3] = {0};
    graph[4] = {1};

    DFS(0); // Start DFS from node 1
    return 0;
}
`,
    Java: `import java.util.*;

public class DFS {
    static boolean[] visited = new boolean[5];
    static List<Integer>[] graph = new List[5];

    static void DFS(int node){
        System.out.print((node+1) + " ");
        visited[node] = true;
        for(int neighbor : graph[node]){
            if(!visited[neighbor]){
                DFS(neighbor);
            }
        }
    }

    public static void main(String[] args){
        for(int i=0;i<5;i++) graph[i] = new ArrayList<>();
        graph[0].addAll(Arrays.asList(1,3));
        graph[1].addAll(Arrays.asList(0,2,4));
        graph[2].add(1);
        graph[3].add(0);
        graph[4].add(1);

        DFS(0); // Start DFS from node 1
    }
}
`,
    Python: `graph = {1:[2,4], 2:[1,3,5], 3:[2], 4:[1], 5:[2]}
visited = set()

def DFS(node):
    print(node, end=' ')
    visited.add(node)
    for neighbor in graph[node]:
        if neighbor not in visited:
            DFS(neighbor)

DFS(1)  # Start DFS from node 1
`
  };

  return (
    <><Navbar/>
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-center mb-4">Depth-First Search (DFS)</h1>

      <div className="border p-4 rounded-lg bg-gray-100">

      {/* What is DFS */}
      <div className="border p-4 rounded-lg bg-gray-100">
        <h2 className="text-xl font-semibold mb-2">What is DFS?</h2>
        <p>
          DFS is a way to <strong>traverse or visit all nodes</strong> in a graph or tree. 
          It goes <strong>deep into one branch</strong> before backtracking to explore other branches.
        </p>
        <p className="mt-2 italic">
          Imagine walking through a maze by always taking a path as far as possible until you hit a dead end, then coming back.
        </p>
      </div>

      {/* Key Points */}
      <div className="border p-4 rounded-lg bg-gray-100">
        <h2 className="text-xl font-semibold mb-2">Key Points</h2>
        <ul className="list-disc ml-5 space-y-1">
          <li><strong>Traversal Type:</strong> Goes deep first, then backtracks.</li>
          <li><strong>Data Structure:</strong> Uses a stack (recursion stack or explicit stack).</li>
          <li><strong>Visits:</strong> Each node is visited once.</li>
        </ul>
      </div>

      {/* Uses */}
      <div className="border p-4 rounded-lg bg-gray-100">
        <h2 className="text-xl font-semibold mb-2">Uses</h2>
        <ul className="list-disc ml-5 space-y-1">
          <li>Finding paths in mazes or puzzles</li>
          <li>Detecting cycles in a graph</li>
          <li>Topological sorting in tasks</li>
          <li>Checking connectivity in networks</li>
        </ul>
      </div>
      </div>

      <div className="text-center">
        <button className={`px-6 py-2 rounded text-white ${isRunning?"bg-gray-400":"bg-blue-500"}`} onClick={()=>startDFS(1)} disabled={isRunning}>
          {isRunning ? "DFS Running..." : "Run DFS from Node 1"}
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-6 mt-4">
        {/* Graph Panel */}
        <div className="flex-1 relative w-full h-[300px] border bg-gray-50 rounded-lg p-2">
          {Object.keys(graph).map(node =>
            graph[node].map((neighbor,idx) => {
              const x1 = positions[node].x+15, y1=positions[node].y+15;
              const x2 = positions[neighbor].x+15, y2=positions[neighbor].y+15;
              return <svg key={`${node}-${neighbor}-${idx}`} className="absolute top-0 left-0 w-full h-full pointer-events-none">
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="black" strokeWidth="2"/>
              </svg>
            })
          )}
          {Object.keys(positions).map(node=>(
            <div key={node} className={`absolute w-10 h-10 rounded-full flex items-center justify-center font-bold text-white transition-colors duration-500 ${
              visitedNodes.includes(Number(node))?"bg-green-500":stackNodes.includes(Number(node))?"bg-yellow-500 animate-pulse":"bg-blue-500"
            }`} style={{left:positions[node].x, top:positions[node].y}}>{node}</div>
          ))}
        </div>

        {/* Stack & Documentation */}
        <div className="flex-1 flex flex-col gap-4">
          <div className="border p-4 rounded-lg bg-gray-100">
            <h2 className="font-bold mb-2">Stack</h2>
            {stackNodes.length>0? <div className="flex gap-2 flex-wrap">{stackNodes.map(n=><div key={n} className="px-3 py-1 bg-yellow-400 rounded">{n}</div>)}</div> : <p className="text-gray-500">Stack is empty</p>}
          </div>

          <div className="border p-4 rounded-lg bg-gray-100 h-[300px] overflow-y-auto">
            <h2 className="font-bold mb-2">Steps</h2>
            <ul className="list-disc ml-5">{reasonLog.map((r,i)=><li key={i}>{r}</li>)}</ul>
          </div>
        </div>
      </div>

      {visitedNodes.length>0 && <p className="mt-4 text-center font-semibold">Traversal Order: {visitedNodes.join(" → ")}</p>}

      {/* Language Buttons */}
      <div className="flex gap-4 mt-6 justify-center">
        {["C","CPP","Java","Python"].map(lang=>(
          <button key={lang} className={`px-4 py-2 rounded ${selectedLang===lang?"bg-blue-500 text-white":"bg-gray-300"}`} onClick={()=>setSelectedLang(lang)}>{lang}</button>
        ))}
      </div>

      {/* Code Display */}
      <div className="border p-4 rounded-lg bg-black text-green-400 font-mono mt-4 whitespace-pre-wrap overflow-x-auto">
        {dfsPrograms[selectedLang]}
      </div>
    </div>
    <Footer/></>
  );
}

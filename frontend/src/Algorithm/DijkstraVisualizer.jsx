import React, { useState } from "react";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer"

export default function DijkstraVisualizer() {
  const [distances, setDistances] = useState([]);
  const [visitedNodes, setVisitedNodes] = useState([]);
  const [currentNode, setCurrentNode] = useState(null);
  const [reasonLog, setReasonLog] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const [selectedLang, setSelectedLang] = useState("C");

  // Graph adjacency matrix with weights
  const graph = [
    [0, 4, 2, 0, 0],
    [4, 0, 5, 10, 0],
    [2, 5, 0, 3, 0],
    [0, 10, 3, 0, 1],
    [0, 0, 0, 1, 0],
  ];

  const positions = {
    0: { x: 150, y: 50 },
    1: { x: 50, y: 150 },
    2: { x: 50, y: 250 },
    3: { x: 250, y: 150 },
    4: { x: 150, y: 250 },
  };

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  const runDijkstra = async (start) => {
    setIsRunning(true);
    const V = graph.length;
    let dist = Array(V).fill(Infinity);
    let visited = Array(V).fill(false);
    dist[start] = 0;
    setDistances([...dist]);
    setVisitedNodes([]);
    setReasonLog([`Start at node ${start + 1}. Distance = 0. All others = ∞.`]);

    for (let count = 0; count < V; count++) {
      let u = -1;
      for (let i = 0; i < V; i++)
        if (!visited[i] && (u === -1 || dist[i] < dist[u])) u = i;

      visited[u] = true;
      setCurrentNode(u);
      setVisitedNodes((prev) => [...prev, u]);
      setReasonLog((prev) => [
        ...prev,
        `Choose unvisited node with smallest distance: Node ${u + 1}`,
      ]);
      await sleep(800);

      for (let v = 0; v < V; v++) {
        if (graph[u][v] !== 0 && !visited[v]) {
          if (dist[u] + graph[u][v] < dist[v]) {
            dist[v] = dist[u] + graph[u][v];
            setDistances([...dist]);
            setReasonLog((prev) => [
              ...prev,
              `Check neighbor node ${v + 1}. Distance via node ${u + 1} = ${dist[v]}`,
              `Distance of node ${v + 1} updated to ${dist[v]} via node ${u + 1}`,
            ]);
            await sleep(800);
          } else {
            setReasonLog((prev) => [
              ...prev,
              `Check neighbor node ${v + 1}. No update needed (current distance ${dist[v]})`,
            ]);
            await sleep(500);
          }
        }
      }

      setReasonLog((prev) => [
        ...prev,
        `Node ${u + 1} is visited. It will not be processed again.`,
      ]);
      await sleep(500);
    }

    setReasonLog((prev) => [...prev, "All nodes visited. Shortest distances are ready."]);
    setCurrentNode(null);
    setIsRunning(false);
  };

  // Sample programs for different languages
  const programs = {
    C: `#include <stdio.h>
#include <limits.h>

#define V 5

int minDistance(int dist[], int visited[]) {
    int min = INT_MAX, min_index;
    for(int i=0;i<V;i++)
        if(!visited[i] && dist[i]<=min)
            min = dist[i], min_index = i;
    return min_index;
}

void dijkstra(int graph[V][V], int src) {
    int dist[V], visited[V] = {0};
    for(int i=0;i<V;i++) dist[i]=INT_MAX;
    dist[src] = 0;

    for(int count=0; count<V-1; count++){
        int u = minDistance(dist, visited);
        visited[u] = 1;

        for(int v=0;v<V;v++)
            if(!visited[v] && graph[u][v] && dist[u]!=INT_MAX && dist[u]+graph[u][v]<dist[v])
                dist[v] = dist[u]+graph[u][v];
    }

    for(int i=0;i<V;i++)
        printf("Distance from %d to %d: %d\n", src+1, i+1, dist[i]);
}

int main() {
    int graph[V][V] = {
        {0,4,2,0,0},
        {4,0,5,10,0},
        {2,5,0,3,0},
        {0,10,3,0,1},
        {0,0,0,1,0}
    };
    dijkstra(graph,0);
    return 0;
}
`,
    CPP: `#include <bits/stdc++.h>
using namespace std;

const int V=5;
int dijkstra(int graph[V][V], int src){
    vector<int> dist(V, INT_MAX);
    vector<bool> visited(V, false);
    dist[src]=0;

    for(int i=0;i<V;i++){
        int u=-1;
        for(int j=0;j<V;j++)
            if(!visited[j] && (u==-1 || dist[j]<dist[u])) u=j;

        visited[u]=true;
        for(int v=0;v<V;v++)
            if(graph[u][v]!=0 && dist[u]+graph[u][v]<dist[v])
                dist[v]=dist[u]+graph[u][v];
    }

    for(int i=0;i<V;i++) cout<<"Distance from "<<src+1<<" to "<<i+1<<": "<<dist[i]<<endl;
    return 0;
}

int main(){
    int graph[V][V]={{0,4,2,0,0},{4,0,5,10,0},{2,5,0,3,0},{0,10,3,0,1},{0,0,0,1,0}};
    dijkstra(graph,0);
}
`,
    Java: `import java.util.*;

public class Dijkstra {
    static int V=5;

    static int minDistance(int dist[], boolean visited[]){
        int min = Integer.MAX_VALUE, min_index=-1;
        for(int i=0;i<V;i++)
            if(!visited[i] && dist[i]<=min) min=dist[i]; 
        return Arrays.asList(dist).indexOf(min);
    }

    static void dijkstra(int graph[][], int src){
        int dist[]=new int[V];
        boolean visited[]=new boolean[V];
        Arrays.fill(dist,Integer.MAX_VALUE);
        dist[src]=0;

        for(int count=0; count<V-1; count++){
            int u=-1;
            for(int i=0;i<V;i++) if(!visited[i] && (u==-1 || dist[i]<dist[u])) u=i;
            visited[u]=true;
            for(int v=0;v<V;v++)
                if(graph[u][v]!=0 && dist[u]+graph[u][v]<dist[v])
                    dist[v]=dist[u]+graph[u][v];
        }

        for(int i=0;i<V;i++) System.out.println("Distance from "+(src+1)+" to "+(i+1)+": "+dist[i]);
    }

    public static void main(String[] args){
        int graph[][]={{0,4,2,0,0},{4,0,5,10,0},{2,5,0,3,0},{0,10,3,0,1},{0,0,0,1,0}};
        dijkstra(graph,0);
    }
}
`,
    Python: `import sys

graph = [
    [0,4,2,0,0],
    [4,0,5,10,0],
    [2,5,0,3,0],
    [0,10,3,0,1],
    [0,0,0,1,0]
]

def dijkstra(graph, start):
    V = len(graph)
    visited = [False]*V
    dist = [sys.maxsize]*V
    dist[start] = 0

    for _ in range(V):
        u = min((d, idx) for idx, d in enumerate(dist) if not visited[idx])[1]
        visited[u] = True

        for v in range(V):
            if graph[u][v] != 0 and not visited[v] and dist[u]+graph[u][v]<dist[v]:
                dist[v] = dist[u]+graph[u][v]

    for i in range(V):
        print(f"Distance from {start+1} to {i+1}: {dist[i]}")

dijkstra(graph, 0)
`
  };

  return (
    <><Navbar/>
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-center mb-4">Dijkstra’s Algorithm Visualization</h1>

      {/* Information Panel */}
      <div className="border p-4 rounded-lg bg-gray-100">
        <h2 className="text-xl font-semibold mb-2">About Dijkstra's Algorithm</h2>
        <p>It finds the shortest distance from a starting node to all other nodes in a weighted graph.</p>
        <ul className="list-disc ml-5">
          <li>Uses a priority approach to pick the node with the smallest distance</li>
          <li>Works only with graphs that have non-negative weights</li>
          <li>Distances are updated when a shorter path is found</li>
        </ul>
      </div>

      <div className="text-center">
        <button
          className={`px-6 py-2 rounded text-white ${isRunning ? "bg-gray-400" : "bg-blue-500"}`}
          onClick={() => runDijkstra(0)}
          disabled={isRunning}
        >
          {isRunning ? "Running..." : "Run Dijkstra from Node 1"}
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-6 mt-4">
        {/* Graph Panel */}
        <div className="flex-1 relative w-full h-[300px] border bg-gray-50 rounded-lg p-2">
          {graph.map((row, i) =>
            row.map((weight, j) =>
              weight !== 0 ? (
                <svg key={`${i}-${j}`} className="absolute top-0 left-0 w-full h-full pointer-events-none">
                  <line x1={positions[i].x+15} y1={positions[i].y+15} x2={positions[j].x+15} y2={positions[j].y+15} stroke="black" strokeWidth="2" />
                  <text x={(positions[i].x+positions[j].x)/2+10} y={(positions[i].y+positions[j].y)/2+10} className="text-sm font-bold fill-black">{weight}</text>
                </svg>
              ) : null
            )
          )}
          {Object.keys(positions).map((node) => (
            <div key={node} className={`absolute w-10 h-10 rounded-full flex items-center justify-center font-bold text-white transition-colors duration-500 ${
              visitedNodes.includes(Number(node)) ? "bg-green-500" : currentNode===Number(node) ? "bg-yellow-500 animate-pulse" : "bg-blue-500"
            }`} style={{left:positions[node].x, top:positions[node].y}}>{Number(node)+1}</div>
          ))}
        </div>

        {/* Distance & Documentation Panel */}
        <div className="flex-1 flex flex-col gap-4">
          <div className="border p-4 rounded-lg bg-gray-100">
            <h2 className="font-bold mb-2">Distances</h2>
            {distances.map((d,i)=> <p key={i}>Node {i+1}: {d===Infinity ? "∞" : d}</p>)}
          </div>

          <div className="border p-4 rounded-lg bg-gray-100 h-[300px] overflow-y-auto">
            <h2 className="font-bold mb-2">Step-by-Step</h2>
            <ul className="list-disc ml-5">{reasonLog.map((r,i)=><li key={i}>{r}</li>)}</ul>
          </div>
        </div>
      </div>

      {/* Program Buttons */}
      <div className="flex gap-4 mt-6 justify-center">
        {["C","CPP","Java","Python"].map((lang)=>(
          <button key={lang} className={`px-4 py-2 rounded ${selectedLang===lang ? "bg-blue-500 text-white":"bg-gray-300"}`} onClick={()=>setSelectedLang(lang)}>{lang}</button>
        ))}
      </div>

      {/* Code Display */}
      <div className="border p-4 rounded-lg bg-gray-900 text-white font-mono mt-4 whitespace-pre-wrap overflow-x-auto">
        {programs[selectedLang]}
      </div>
    </div>
    <Footer/></>
  );
}

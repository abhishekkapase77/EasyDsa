import React, { useState } from "react";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer"

export default function AStarVisualizer() {
  const [visitedNodes, setVisitedNodes] = useState([]);
  const [pathNodes, setPathNodes] = useState([]);
  const [reasonLog, setReasonLog] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const [selectedLang, setSelectedLang] = useState("C");

  const positions = {
    0: { x: 50, y: 50 },
    1: { x: 150, y: 50 },
    2: { x: 250, y: 50 },
    3: { x: 50, y: 150 },
    4: { x: 150, y: 150 },
    5: { x: 250, y: 150 },
    6: { x: 50, y: 250 },
    7: { x: 150, y: 250 },
    8: { x: 250, y: 250 },
  };

  const edges = [
    [0, 1, 1], [1, 2, 2], [0, 3, 4], [1, 4, 2], [2, 5, 1],
    [3, 4, 3], [4, 5, 2], [3, 6, 2], [4, 7, 2], [5, 8, 3],
    [6, 7, 1], [7, 8, 2]
  ];

  const heuristic = [4, 3, 4, 2, 2, 2, 0, 1, 0]; // simple heuristic example
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  const runAStar = async (start, end) => {
    setIsRunning(true);
    setVisitedNodes([]);
    setPathNodes([]);
    setReasonLog([`Starting A* from node ${start + 1} to node ${end + 1}`]);

    const openSet = [start];
    const cameFrom = Array(9).fill(null);
    const gScore = Array(9).fill(Infinity);
    const fScore = Array(9).fill(Infinity);
    gScore[start] = 0;
    fScore[start] = heuristic[start];

    while (openSet.length > 0) {
      // Find node with smallest fScore
      let current = openSet.reduce((a, b) => fScore[a] < fScore[b] ? a : b);
      setVisitedNodes([...visitedNodes, current]);
      setReasonLog(prev => [...prev, `Visiting node ${current + 1}`]);
      await sleep(600);

      if (current === end) {
        // reconstruct path
        let path = [];
        let temp = current;
        while (temp !== null) {
          path.push(temp);
          temp = cameFrom[temp];
        }
        setPathNodes(path.reverse());
        setReasonLog(prev => [...prev, `Reached target. Path found: ${path.map(n => n+1).join(" → ")}`]);
        break;
      }

      openSet.splice(openSet.indexOf(current), 1);

      for (let [u, v, w] of edges) {
        if (u === current || v === current) {
          let neighbor = u === current ? v : u;
          let tentativeG = gScore[current] + w;
          if (tentativeG < gScore[neighbor]) {
            cameFrom[neighbor] = current;
            gScore[neighbor] = tentativeG;
            fScore[neighbor] = tentativeG + heuristic[neighbor];
            if (!openSet.includes(neighbor)) openSet.push(neighbor);
            setReasonLog(prev => [
              ...prev,
              `Neighbor node ${neighbor + 1} updated: g=${gScore[neighbor]}, f=${fScore[neighbor]} via node ${current + 1}`
            ]);
            await sleep(600);
          } else {
            setReasonLog(prev => [...prev, `Neighbor node ${neighbor + 1}: no update needed (current g=${gScore[neighbor]})`]);
            await sleep(300);
          }
        }
      }
    }

    setIsRunning(false);
  };

  const programs = {
    C: `#include <stdio.h>
#include <limits.h>

#define V 9

int minF(int f[], int openSet[], int openCount) {
    int min = INT_MAX, index = -1;
    for(int i=0;i<openCount;i++){
        int node = openSet[i];
        if(f[node] < min){
            min = f[node];
            index = node;
        }
    }
    return index;
}

void reconstructPath(int cameFrom[], int current){
    if(current == -1) return;
    reconstructPath(cameFrom, cameFrom[current]);
    printf("%d ", current+1);
}

void AStar(int graph[V][V], int start, int goal, int h[V]){
    int g[V], f[V], cameFrom[V], openSet[V], openCount=1;
    for(int i=0;i<V;i++){ g[i]=INT_MAX; f[i]=INT_MAX; cameFrom[i]=-1; }
    g[start]=0; f[start]=h[start];
    openSet[0]=start;

    while(openCount>0){
        int current = minF(f, openSet, openCount);
        if(current==goal){ printf("Path: "); reconstructPath(cameFrom,current); printf("\n"); return; }

        // remove current from openSet
        for(int i=0;i<openCount;i++) if(openSet[i]==current) openSet[i]=openSet[--openCount];

        for(int neighbor=0;neighbor<V;neighbor++){
            if(graph[current][neighbor]>0){
                int tentative = g[current]+graph[current][neighbor];
                if(tentative < g[neighbor]){
                    cameFrom[neighbor]=current;
                    g[neighbor]=tentative;
                    f[neighbor]=g[neighbor]+h[neighbor];
                    openSet[openCount++]=neighbor;
                }
            }
        }
    }
    printf("No path found\n");
}

int main(){
    int graph[V][V] = {
        {0,1,0,4,0,0,0,0,0},
        {1,0,2,0,2,0,0,0,0},
        {0,2,0,0,0,3,0,0,0},
        {4,0,0,0,1,0,2,0,0},
        {0,2,0,1,0,2,0,3,0},
        {0,0,3,0,2,0,0,0,1},
        {0,0,0,2,0,0,0,1,0},
        {0,0,0,0,3,0,1,0,2},
        {0,0,0,0,0,1,0,2,0}
    };
    int h[V] = {4,3,4,2,2,2,1,1,0};
    AStar(graph, 0, 8, h);
    return 0;
}
`,
    CPP: `#include <bits/stdc++.h>
using namespace std;
#define V 9

void reconstructPath(vector<int>& cameFrom, int current){
    if(current == -1) return;
    reconstructPath(cameFrom, cameFrom[current]);
    cout << current+1 << " ";
}

void AStar(int graph[V][V], int start, int goal, int h[V]){
    vector<int> g(V, INT_MAX), f(V, INT_MAX), cameFrom(V, -1);
    vector<int> openSet = {start};
    g[start]=0; f[start]=h[start];

    while(!openSet.empty()){
        int current = *min_element(openSet.begin(), openSet.end(), [&](int a,int b){ return f[a]<f[b]; });
        if(current==goal){ cout<<"Path: "; reconstructPath(cameFrom,current); cout<<endl; return; }
        openSet.erase(remove(openSet.begin(), openSet.end(), current), openSet.end());

        for(int neighbor=0;neighbor<V;neighbor++){
            if(graph[current][neighbor]>0){
                int tentative = g[current]+graph[current][neighbor];
                if(tentative<g[neighbor]){
                    cameFrom[neighbor]=current;
                    g[neighbor]=tentative;
                    f[neighbor]=g[neighbor]+h[neighbor];
                    if(find(openSet.begin(), openSet.end(), neighbor)==openSet.end())
                        openSet.push_back(neighbor);
                }
            }
        }
    }
    cout<<"No path found\n";
}

int main(){
    int graph[V][V] = {
        {0,1,0,4,0,0,0,0,0},
        {1,0,2,0,2,0,0,0,0},
        {0,2,0,0,0,3,0,0,0},
        {4,0,0,0,1,0,2,0,0},
        {0,2,0,1,0,2,0,3,0},
        {0,0,3,0,2,0,0,0,1},
        {0,0,0,2,0,0,0,1,0},
        {0,0,0,0,3,0,1,0,2},
        {0,0,0,0,0,1,0,2,0}
    };
    int h[V] = {4,3,4,2,2,2,1,1,0};
    AStar(graph, 0, 8, h);
}
`,
    Java: `import java.util.*;

public class AStar {
    static final int V=9;
    static void reconstructPath(int[] cameFrom, int current){
        if(current==-1) return;
        reconstructPath(cameFrom, cameFrom[current]);
        System.out.print((current+1)+" ");
    }

    static void AStarAlgorithm(int[][] graph, int start, int goal, int[] h){
        int[] g = new int[V]; Arrays.fill(g, Integer.MAX_VALUE);
        int[] f = new int[V]; Arrays.fill(f, Integer.MAX_VALUE);
        int[] cameFrom = new int[V]; Arrays.fill(cameFrom, -1);

        List<Integer> openSet = new ArrayList<>(); openSet.add(start);
        g[start]=0; f[start]=h[start];

        while(!openSet.isEmpty()){
            int current = openSet.get(0);
            for(int node:openSet) if(f[node]<f[current]) current=node;

            if(current==goal){
                System.out.print("Path: "); reconstructPath(cameFrom,current); System.out.println(); return;
            }

            openSet.remove((Integer)current);

            for(int neighbor=0;neighbor<V;neighbor++){
                if(graph[current][neighbor]>0){
                    int tentative = g[current]+graph[current][neighbor];
                    if(tentative<g[neighbor]){
                        cameFrom[neighbor]=current;
                        g[neighbor]=tentative;
                        f[neighbor]=g[neighbor]+h[neighbor];
                        if(!openSet.contains(neighbor)) openSet.add(neighbor);
                    }
                }
            }
        }
        System.out.println("No path found");
    }

    public static void main(String[] args){
        int[][] graph = {
            {0,1,0,4,0,0,0,0,0},
            {1,0,2,0,2,0,0,0,0},
            {0,2,0,0,0,3,0,0,0},
            {4,0,0,0,1,0,2,0,0},
            {0,2,0,1,0,2,0,3,0},
            {0,0,3,0,2,0,0,0,1},
            {0,0,0,2,0,0,0,1,0},
            {0,0,0,0,3,0,1,0,2},
            {0,0,0,0,0,1,0,2,0}
        };
        int[] h = {4,3,4,2,2,2,1,1,0};
        AStarAlgorithm(graph, 0, 8, h);
    }
}
`,
Python:`graph = [
    [0,1,0,4,0,0,0,0,0],
    [1,0,2,0,2,0,0,0,0],
    [0,2,0,0,0,3,0,0,0],
    [4,0,0,0,1,0,2,0,0],
    [0,2,0,1,0,2,0,3,0],
    [0,0,3,0,2,0,0,0,1],
    [0,0,0,2,0,0,0,1,0],
    [0,0,0,0,3,0,1,0,2],
    [0,0,0,0,0,1,0,2,0]
]

h = [4,3,4,2,2,2,1,1,0]
start, goal = 0, 8
import heapq

def AStar(graph, start, goal, h):
    V = len(graph)
    g = [float('inf')]*V
    f = [float('inf')]*V
    cameFrom = [None]*V
    g[start] = 0
    f[start] = h[start]
    openSet = [(f[start], start)]

    while openSet:
        current = heapq.heappop(openSet)[1]
        if current==goal:
            path=[]
            while current is not None:
                path.append(current+1)
                current = cameFrom[current]
            print("Path:", " → ".join(map(str, path[::-1])))
            return
        for neighbor in range(V):
            if graph[current][neighbor]>0:
                tentative = g[current]+graph[current][neighbor]
                if tentative<g[neighbor]:
                    cameFrom[neighbor]=current
                    g[neighbor]=tentative
                    f[neighbor]=tentative+h[neighbor]
                    heapq.heappush(openSet,(f[neighbor],neighbor))
    print("No path found")

AStar(graph,start,goal,h)
`
  };

  return (
    <><Navbar/>
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-center mb-4">A* Algorithm Visualization</h1>

      {/* Information Panel */}
      <div className="border p-4 rounded-lg bg-gray-100">
        <h2 className="text-xl font-semibold mb-2">About A* Algorithm</h2>
        <p>A* finds the shortest path between a start and end node using cost + heuristic.</p>
        <ul className="list-disc ml-5">
          <li>Uses a priority approach (f = g + h)</li>
          <li>g = cost from start, h = heuristic estimate to target</li>
          <li>Always picks the node with smallest f-score</li>
          <li>Efficient for pathfinding in grids and graphs</li>
        </ul>
      </div>

      <div className="text-center">
        <button
          className={`px-6 py-2 rounded text-white ${isRunning ? "bg-gray-400" : "bg-blue-500"}`}
          onClick={() => runAStar(0, 8)}
          disabled={isRunning}
        >
          {isRunning ? "Running..." : "Run A* from Node 1 to Node 9"}
        </button>
      </div>

      {/* Graph & Panels */}
      <div className="flex flex-col md:flex-row gap-6 mt-4">
        {/* Graph Panel */}
        <div className="flex-1 relative w-full h-[300px] border bg-gray-50 rounded-lg p-2">
          {edges.map(([u, v, w], idx) => (
            <svg key={idx} className="absolute top-0 left-0 w-full h-full pointer-events-none">
              <line
                x1={positions[u].x + 15} y1={positions[u].y + 15}
                x2={positions[v].x + 15} y2={positions[v].y + 15}
                stroke="black" strokeWidth="2"
              />
              <text
                x={(positions[u].x + positions[v].x)/2 + 5} y={(positions[u].y + positions[v].y)/2 + 5}
                className="text-sm font-bold fill-black"
              >
                {w}
              </text>
            </svg>
          ))}

          {Object.keys(positions).map(node => (
            <div
              key={node}
              className={`absolute w-10 h-10 rounded-full flex items-center justify-center font-bold text-white transition-colors duration-500 ${
                pathNodes.includes(Number(node)) ? "bg-green-500" :
                visitedNodes.includes(Number(node)) ? "bg-yellow-500 animate-pulse" :
                "bg-blue-500"
              }`}
              style={{ left: positions[node].x, top: positions[node].y }}
            >
              {Number(node) + 1}
            </div>
          ))}
        </div>

        {/* Documentation Panel */}
        <div className="flex-1 flex flex-col gap-4">
          <div className="border p-4 rounded-lg bg-gray-100 h-[300px] overflow-y-auto">
            <h2 className="font-bold mb-2">Step-by-Step Documentation</h2>
            <ul className="list-disc ml-5">{reasonLog.map((r, i) => <li key={i}>{r}</li>)}</ul>
          </div>
        </div>
      </div>

      {/* Program Buttons */}
      <div className="flex gap-4 mt-6 justify-center">
        {["C","CPP","Java","Python"].map(lang => (
          <button
            key={lang}
            className={`px-4 py-2 rounded ${selectedLang===lang ? "bg-blue-500 text-white":"bg-gray-300"}`}
            onClick={() => setSelectedLang(lang)}
          >
            {lang}
          </button>
        ))}
      </div>

      {/* Code Display */}
      <div className="border p-4 rounded-lg bg-black text-green-400 font-mono mt-4 whitespace-pre-wrap overflow-x-auto">
        {programs[selectedLang]}
      </div>
    </div>
    <Footer/></>
  );
}

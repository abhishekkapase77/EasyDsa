import React, { useState } from "react";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer"

export default function FloydWarshallVisualizer() {
  const INF = 9999;
  const [distances, setDistances] = useState([]);
  const [reasonLog, setReasonLog] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const [currentK, setCurrentK] = useState(null);
  const [currentI, setCurrentI] = useState(null);
  const [currentJ, setCurrentJ] = useState(null);
  const [selectedLang, setSelectedLang] = useState("C");

  const graph = [
    [0, 4, 2, INF, INF],
    [4, 0, 5, 10, INF],
    [2, 5, 0, 3, INF],
    [INF, 10, 3, 0, 1],
    [INF, INF, INF, 1, 0],
  ];

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  const runFloydWarshall = async () => {
    setIsRunning(true);
    const V = graph.length;
    let dist = graph.map(row => [...row]);
    setDistances([...dist]);
    setReasonLog(["Start Floyd-Warshall Algorithm."]);

    for (let k = 0; k < V; k++) {
      setCurrentK(k);
      setReasonLog(prev => [...prev, `Using node ${k + 1} as intermediate.`]);
      await sleep(800);

      for (let i = 0; i < V; i++) {
        setCurrentI(i);
        for (let j = 0; j < V; j++) {
          setCurrentJ(j);
          await sleep(400);

          if (dist[i][k] + dist[k][j] < dist[i][j]) {
            let old = dist[i][j];
            dist[i][j] = dist[i][k] + dist[k][j];
            setDistances([...dist]);
            setReasonLog(prev => [
              ...prev,
              `Distance updated from Node ${i + 1} → ${j + 1}: ${old} → ${dist[i][j]} via Node ${k + 1}`
            ]);
            await sleep(500);
          } else {
            setReasonLog(prev => [
              ...prev,
              `Check Node ${i + 1} → ${j + 1} via Node ${k + 1}: no update needed (${dist[i][j]})`
            ]);
          }
        }
      }
    }

    setCurrentK(null);
    setCurrentI(null);
    setCurrentJ(null);
    setReasonLog(prev => [...prev, "Floyd-Warshall Completed. All distances ready."]);
    setIsRunning(false);
  };

  const programs = {
    C: `#include <stdio.h>
#define V 5
#define INF 9999

void floydWarshall(int graph[V][V]) {
    int dist[V][V], i, j, k;
    for(i=0;i<V;i++) for(j=0;j<V;j++) dist[i][j]=graph[i][j];
    for(k=0;k<V;k++)
      for(i=0;i<V;i++)
        for(j=0;j<V;j++)
          if(dist[i][k]+dist[k][j]<dist[i][j]) dist[i][j]=dist[i][k]+dist[k][j];
    for(i=0;i<V;i++){
        for(j=0;j<V;j++){
            if(dist[i][j]==INF) printf("INF ");
            else printf("%d ",dist[i][j]);
        }
        printf("\\n");
    }
}

int main(){
    int graph[V][V] = {
        {0,4,2,INF,INF},
        {4,0,5,10,INF},
        {2,5,0,3,INF},
        {INF,10,3,0,1},
        {INF,INF,INF,1,0}
    };
    floydWarshall(graph);
    return 0;
}`,
    CPP: `#include <bits/stdc++.h>
using namespace std;
const int V=5, INF=9999;
void floydWarshall(int graph[V][V]){
    int dist[V][V];
    for(int i=0;i<V;i++) for(int j=0;j<V;j++) dist[i][j]=graph[i][j];
    for(int k=0;k<V;k++)
      for(int i=0;i<V;i++)
        for(int j=0;j<V;j++)
          if(dist[i][k]+dist[k][j]<dist[i][j]) dist[i][j]=dist[i][k]+dist[k][j];
    for(int i=0;i<V;i++){
        for(int j=0;j<V;j++){
            if(dist[i][j]==INF) cout<<"INF ";
            else cout<<dist[i][j]<<" ";
        }
        cout<<endl;
    }
}
int main(){
    int graph[V][V]={{0,4,2,INF,INF},{4,0,5,10,INF},{2,5,0,3,INF},{INF,10,3,0,1},{INF,INF,INF,1,0}};
    floydWarshall(graph);
}`,
    Java: `class FloydWarshall {
    static final int V=5, INF=9999;
    static void floydWarshall(int[][] graph){
        int[][] dist=new int[V][V];
        for(int i=0;i<V;i++) for(int j=0;j<V;j++) dist[i][j]=graph[i][j];
        for(int k=0;k<V;k++)
          for(int i=0;i<V;i++)
            for(int j=0;j<V;j++)
              if(dist[i][k]+dist[k][j]<dist[i][j]) dist[i][j]=dist[i][k]+dist[k][j];
        for(int i=0;i<V;i++){
            for(int j=0;j<V;j++){
                if(dist[i][j]==INF) System.out.print("INF ");
                else System.out.print(dist[i][j]+" ");
            }
            System.out.println();
        }
    }
    public static void main(String[] args){
        int[][] graph={{0,4,2,INF,INF},{4,0,5,10,INF},{2,5,0,3,INF},{INF,10,3,0,1},{INF,INF,INF,1,0}};
        floydWarshall(graph);
    }
}`,
    Python: `INF = 9999
graph = [
[0,4,2,INF,INF],
[4,0,5,10,INF],
[2,5,0,3,INF],
[INF,10,3,0,1],
[INF,INF,INF,1,0]
]

def floydWarshall(graph):
    V = len(graph)
    dist = [row[:] for row in graph]
    for k in range(V):
        for i in range(V):
            for j in range(V):
                if dist[i][k]+dist[k][j]<dist[i][j]:
                    dist[i][j] = dist[i][k]+dist[k][j]
    for row in dist:
        print(row)

floydWarshall(graph)`
  };

  return (
    <><Navbar/>
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-center mb-4">Floyd-Warshall Algorithm Visualization</h1>

      {/* Info Panel */}
      <div className="border p-4 rounded-lg bg-gray-100">
        <h2 className="text-xl font-semibold mb-2">About Floyd-Warshall</h2>
        <p>It finds the shortest paths between all pairs of nodes in a weighted graph.</p>
        <ul className="list-disc ml-5">
          <li>Works with positive and zero weights</li>
          <li>Uses dynamic programming to update distances iteratively</li>
          <li>Updates distance[i][j] if a shorter path via k is found</li>
        </ul>
      </div>

      <div className="text-center">
        <button
          className={`px-6 py-2 rounded text-white ${isRunning ? "bg-gray-400" : "bg-blue-500"}`}
          onClick={runFloydWarshall}
          disabled={isRunning}
        >
          {isRunning ? "Running..." : "Run Floyd-Warshall"}
        </button>
      </div>

      {/* Distance Matrix */}
      <div className="overflow-x-auto mt-4">
        <table className="table-auto border-collapse border border-gray-400 w-full text-center">
          <tbody>
            {distances.map((row, i) => (
              <tr key={i}>
                {row.map((d, j) => (
                  <td
                    key={j}
                    className={`border px-2 py-1 ${
                      i === currentI && j === currentJ
                        ? "bg-yellow-300 font-bold"
                        : j === currentK || i === currentK
                        ? "bg-blue-200"
                        : ""
                    }`}
                  >
                    {d >= INF ? "∞" : d}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Step-by-Step */}
      <div className="border p-4 rounded-lg bg-gray-100 h-[300px] overflow-y-auto mt-4">
        <h2 className="font-bold mb-2">Step-by-Step</h2>
        <ul className="list-disc ml-5">{reasonLog.map((r, i) => <li key={i}>{r}</li>)}</ul>
      </div>

      {/* Program Buttons */}
      <div className="flex gap-4 mt-6 justify-center">
        {["C","CPP","Java","Python"].map(lang => (
          <button key={lang} className={`px-4 py-2 rounded ${selectedLang===lang ? "bg-blue-500 text-white":"bg-gray-300"}`} onClick={()=>setSelectedLang(lang)}>{lang}</button>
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

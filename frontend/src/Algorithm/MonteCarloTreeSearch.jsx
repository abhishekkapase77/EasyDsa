//MonteCarloTreeSearch Algorithm
import React, { useState } from "react";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";
// Node component to show MCTS info
const MCTSNode = ({ name, visits, value, currentStep }) => {
  let bg = "bg-gray-200";
  if (currentStep === "selected") bg = "bg-green-400 text-white";
  else if (currentStep === "expanded") bg = "bg-yellow-400";
  else if (currentStep === "simulated") bg = "bg-blue-400 text-white";
  else if (currentStep === "backpropagated") bg = "bg-purple-400 text-white";

  return (
    <div className="flex flex-col items-center m-2">
      <div className={`w-16 h-16 flex items-center justify-center rounded ${bg} border`}>
        {name}
      </div>
      <div className="text-sm mt-1">V:{value} / N:{visits}</div>
    </div>
  );
};

export default function MCTSVisualizer() {
  const initialNodes = [
    { name: "Root", visits: 0, value: 0 },
    { name: "A", visits: 0, value: 0 },
    { name: "B", visits: 0, value: 0 },
    { name: "C", visits: 0, value: 0 }
  ];

  const [nodes, setNodes] = useState(initialNodes);
  const [currentStep, setCurrentStep] = useState({});
  const [log, setLog] = useState([]);
  const [simulations, setSimulations] = useState(5);
  const [running, setRunning] = useState(false);
  const [activeTab, setActiveTab] = useState("c");

  const runMCTS = async () => {
    setRunning(true);
    let n = [...nodes];
    let stepLog = [];

    for (let sim = 1; sim <= simulations; sim++) {
      stepLog.push(`Simulation ${sim} started`);

      // 1. Selection (pick node with max UCB1 or simple max value)
      let selected = n.reduce((a, b) => (a.value / (a.visits+1) > b.value / (b.visits+1) ? a : b));
      setCurrentStep({ [selected.name]: "selected" });
      stepLog.push(`Selected node ${selected.name}`);
      await new Promise(res => setTimeout(res, 800));

      // 2. Expansion (pick a child node, here random)
      let children = n.filter(nd => nd.name !== "Root"); // example simple tree
      let expanded = children[Math.floor(Math.random() * children.length)];
      setCurrentStep({ [expanded.name]: "expanded" });
      stepLog.push(`Expanded node ${expanded.name}`);
      await new Promise(res => setTimeout(res, 800));

      // 3. Simulation (random value)
      let simulatedValue = Math.floor(Math.random() * 10);
      setCurrentStep({ [expanded.name]: "simulated" });
      stepLog.push(`Simulated value ${simulatedValue} at node ${expanded.name}`);
      await new Promise(res => setTimeout(res, 800));

      // 4. Backpropagation (update node and root)
      expanded.visits += 1;
      expanded.value += simulatedValue;
      n[0].visits += 1;
      n[0].value += simulatedValue;
      setNodes([...n]);
      setCurrentStep({ [expanded.name]: "backpropagated", Root: "backpropagated" });
      stepLog.push(`Backpropagated value ${simulatedValue} to Root and ${expanded.name}`);
      await new Promise(res => setTimeout(res, 800));
    }

    setCurrentStep({});
    setLog(stepLog);
    setRunning(false);
  };

  const codeSnippets = {
    c: `#include <stdio.h>
#include <stdlib.h>
#include <time.h>

typedef struct Node {
    char name;
    int visits;
    int value;
} Node;

int main() {
    srand(time(NULL));
    Node nodes[] = { {'R',0,0}, {'A',0,0}, {'B',0,0}, {'C',0,0} };
    int n = 4;
    int simulations = 5;

    for(int sim=1; sim<=simulations; sim++){
        printf("Simulation %d\n", sim);

        // Selection: pick node with max value/visits
        Node* selected = &nodes[0];
        for(int i=1;i<n;i++){
            if(nodes[i].value/(nodes[i].visits+1) > selected->value/(selected->visits+1))
                selected = &nodes[i];
        }
        printf("Selected node %c\n", selected->name);

        // Expansion: pick a random child node (simplified)
        Node* expanded = &nodes[1 + rand() % (n-1)];
        printf("Expanded node %c\n", expanded->name);

        // Simulation: assign random value
        int simVal = rand()%10;
        printf("Simulated value %d at node %c\n", simVal, expanded->name);

        // Backpropagation
        expanded->visits += 1;
        expanded->value += simVal;
        nodes[0].visits += 1;
        nodes[0].value += simVal;
        printf("Backpropagated value %d to Root and %c\n\n", simVal, expanded->name);
    }
    return 0;
}
`,
    cpp: `#include <bits/stdc++.h>
using namespace std;

struct Node {
    string name;
    int visits;
    int value;
};

int main() {
    srand(time(0));
    vector<Node> nodes = { {"R",0,0}, {"A",0,0}, {"B",0,0}, {"C",0,0} };
    int simulations = 5;

    for(int sim=1; sim<=simulations; sim++){
        cout << "Simulation " << sim << endl;

        // Selection: max value/visits
        Node* selected = &nodes[0];
        for(auto &n : nodes){
            if(n.value/(n.visits+1.0) > selected->value/(selected->visits+1.0))
                selected = &n;
        }
        cout << "Selected node " << selected->name << endl;

        // Expansion: random child node
        Node* expanded = &nodes[1 + rand() % (nodes.size()-1)];
        cout << "Expanded node " << expanded->name << endl;

        // Simulation: random value
        int simVal = rand() % 10;
        cout << "Simulated value " << simVal << " at node " << expanded->name << endl;

        // Backpropagation
        expanded->visits++;
        expanded->value += simVal;
        nodes[0].visits++;
        nodes[0].value += simVal;
        cout << "Backpropagated value " << simVal << " to Root and " << expanded->name << "\n\n";
    }
}
`,
    java: `import java.util.*;

class Node {
    String name;
    int visits;
    int value;
    Node(String name){ this.name = name; visits=0; value=0; }
}

public class MCTS {
    public static void main(String[] args){
        Random rand = new Random();
        Node[] nodes = { new Node("R"), new Node("A"), new Node("B"), new Node("C") };
        int simulations = 5;

        for(int sim=1; sim<=simulations; sim++){
            System.out.println("Simulation " + sim);

            // Selection: max value/visits
            Node selected = nodes[0];
            for(Node n : nodes){
                if((double)n.value/(n.visits+1) > (double)selected.value/(selected.visits+1))
                    selected = n;
            }
            System.out.println("Selected node " + selected.name);

            // Expansion: random child node
            Node expanded = nodes[1 + rand.nextInt(nodes.length-1)];
            System.out.println("Expanded node " + expanded.name);

            // Simulation: random value
            int simVal = rand.nextInt(10);
            System.out.println("Simulated value " + simVal + " at node " + expanded.name);

            // Backpropagation
            expanded.visits++;
            expanded.value += simVal;
            nodes[0].visits++;
            nodes[0].value += simVal;
            System.out.println("Backpropagated value " + simVal + " to Root and " + expanded.name + "\n");
        }
    }
}
`,
    python: `import random

nodes = [{"name":"R","visits":0,"value":0},
         {"name":"A","visits":0,"value":0},
         {"name":"B","visits":0,"value":0},
         {"name":"C","visits":0,"value":0}]
simulations = 5

for sim in range(1, simulations+1):
    print(f"Simulation {sim}")

    # Selection: max value/visits
    selected = max(nodes, key=lambda x: x["value"]/(x["visits"]+1))
    print(f"Selected node {selected['name']}")

    # Expansion: pick random child
    children = [n for n in nodes if n["name"] != "R"]
    expanded = random.choice(children)
    print(f"Expanded node {expanded['name']}")

    # Simulation: random value
    simVal = random.randint(0,9)
    print(f"Simulated value {simVal} at node {expanded['name']}")

    # Backpropagation
    expanded["visits"] += 1
    expanded["value"] += simVal
    nodes[0]["visits"] += 1
    nodes[0]["value"] += simVal
    print(f"Backpropagated value {simVal} to Root and {expanded['name']}\n")
`
  };

  return (
    <>
    <Navbar/>
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      {/* Theory */}
      <div className="shadow-md border rounded p-6 space-y-4">
        <h1 className="text-3xl font-bold">Monte Carlo Tree Search (MCTS)</h1>
        <p className="text-lg">
          MCTS is a heuristic search algorithm for decision processes in games. 
          It repeatedly performs: selection, expansion, simulation, and backpropagation 
          to estimate the best moves in a tree.
        </p>
      </div>

      {/* Visualization */}
      <div className="shadow-md border rounded p-6 space-y-4">
        <h2 className="text-2xl font-semibold">Visualization</h2>
        <input
          type="number"
          min="1"
          value={simulations}
          onChange={(e) => setSimulations(Number(e.target.value))}
          className="border rounded p-2 w-24 mr-4"
        />
        <button
          disabled={running}
          onClick={runMCTS}
          className="px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50"
        >
          Run MCTS
        </button>

        <div className="flex flex-wrap mt-4 justify-center">
          {nodes.map(n => (
            <MCTSNode
              key={n.name}
              name={n.name}
              visits={n.visits}
              value={n.value}
              currentStep={currentStep[n.name]}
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

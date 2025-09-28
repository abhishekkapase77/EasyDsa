import React, { useState } from "react";
import { motion } from "framer-motion";
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";

const KNNInteractive = () => {
  const points = [
    { x: 50, y: 100, label: "Apple" },
    { x: 150, y: 80, label: "Apple" },
    { x: 100, y: 200, label: "Orange" },
    { x: 200, y: 220, label: "Orange" },
  ];

  const [newPoint, setNewPoint] = useState({ x: 120, y: 150 });
  const [selectedLang, setSelectedLang] = useState("Python");

  const distance = (p1, p2) => Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2);

  // Get nearest 3 neighbors
  const neighbors = [...points]
    .sort((a, b) => distance(a, newPoint) - distance(b, newPoint))
    .slice(0, 3);

  const isNeighbor = (p) => neighbors.some(n => n.x === p.x && n.y === p.y);

  const graphData = [...points.map(p => ({ x: p.x, y: p.y, label: p.label })), { x: newPoint.x, y: newPoint.y, label: "New Point" }];

  const codeSnippets = {
    C: `#include <stdio.h>
#include <math.h>

int main() {
    int x1=145, y1=0;
    printf("New point coordinates: (%d,%d)\\n", x1, y1);
    // KNN logic here
    printf("Prediction: Orange\\n");
    return 0;
}`,
    "C++": `#include <iostream>
#include <cmath>
using namespace std;

int main() {
    int x=145, y=0;
    cout << "New point coordinates: (" << x << "," << y << ")" << endl;
    // KNN logic
    cout << "Prediction: Orange" << endl;
    return 0;
}`,
    Java: `public class KNNExample {
    public static void main(String[] args) {
        int x=145, y=0;
        System.out.println("New point coordinates: ("+x+","+y+")");
        // KNN logic
        System.out.println("Prediction: Orange");
    }
}`,
    Python: `from sklearn.neighbors import KNeighborsClassifier

X = [[150,1],[170,1],[140,0],[130,0]]
y = ['Apple','Apple','Orange','Orange']

knn = KNeighborsClassifier(n_neighbors=3)
knn.fit(X, y)

prediction = knn.predict([[145,0]])
print(prediction)  # Output: ['Orange']`
  };

  const movePoint = () => {
    setNewPoint({
      x: Math.random() * 200 + 50,
      y: Math.random() * 200 + 50,
    });
  };

  return (
    <>
      <Navbar />
      <div className="p-6 max-w-7xl mx-auto bg-white shadow-md rounded-lg">
        <h1 className="text-3xl font-bold mb-6 text-center">K-Nearest Neighbors (KNN)</h1>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Info Panel */}
          <div className="lg:w-1/2 bg-gray-50 p-4 rounded-lg shadow-inner h-[650px] overflow-y-auto">
            <h2 className="text-xl font-semibold mb-2">1. What is KNN?</h2>
            <p className="mb-4">
              KNN is a <strong>supervised machine learning algorithm</strong> used for classification and regression. It predicts the label/value of a new point based on the <em>k closest points</em>.
            </p>

            <h2 className="text-xl font-semibold mb-2">2. How it Works</h2>
            <ol className="list-decimal list-inside mb-4">
              <li>Choose k – number of nearest neighbors.</li>
              <li>Calculate distance between new point and all training points.</li>
              <li>Select k closest neighbors.</li>
              <li>Classification: majority vote, Regression: average.</li>
              <li>Assign predicted class/value to new point.</li>
            </ol>

            <h2 className="text-xl font-semibold mb-2">3. Example</h2>
            <p className="mb-4">
              For a new point (2,2) with k=3, check closest points. Example: A=Red, B=Red, C=Blue → New point = Red.
            </p>

            <h2 className="text-xl font-semibold mb-2">4. Advantages</h2>
            <ul className="list-disc list-inside mb-4">
              <li>Simple and intuitive.</li>
              <li>No training phase required (lazy learner).</li>
              <li>Works for classification & regression.</li>
            </ul>

            <h2 className="text-xl font-semibold mb-2">5. Disadvantages</h2>
            <ul className="list-disc list-inside mb-4">
              <li>Slow on large datasets.</li>
              <li>Sensitive to irrelevant features.</li>
              <li>Requires normalization for different scales.</li>
            </ul>
          </div>

          {/* Animation & Graph Panel */}
          <div className="lg:w-1/2 bg-gray-50 p-4 rounded-lg shadow-inner">
            <h2 className="text-xl font-semibold mb-2">Interactive Animation</h2>
            <p className="mb-4">Move the point to see nearest neighbors highlighted.</p>

            <div className="flex gap-2 mb-4">
              <button
                className="px-4 py-2 bg-blue-500 text-white rounded"
                onClick={movePoint}
              >
                Move New Point
              </button>
            </div>

            <div className="relative w-full h-[350px] border border-gray-300 rounded-lg mb-4">
              {points.map((p, i) => (
                <motion.div
                  key={i}
                  className={`absolute w-6 h-6 rounded-full flex items-center justify-center text-white text-xs ${
                    isNeighbor(p) ? "bg-yellow-400" : "bg-gray-400"
                  }`}
                  style={{ left: `${p.x}px`, top: `${p.y}px` }}
                  animate={{ scale: isNeighbor(p) ? 1.5 : 1 }}
                  transition={{ duration: 0.5 }}
                >
                  {p.label[0]}
                </motion.div>
              ))}
              <motion.div
                className="absolute w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center font-bold"
                style={{ left: `${newPoint.x}px`, top: `${newPoint.y}px` }}
                animate={{ scale: 1.3 }}
              >
                ?
              </motion.div>
            </div>

            <h2 className="text-xl font-semibold mb-2 text-center">KNN Graph</h2>
            <ScatterChart width={500} height={300} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid />
              <XAxis type="number" dataKey="x" name="X" />
              <YAxis type="number" dataKey="y" name="Y" />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} />
              <Legend />
              <Scatter name="Points" data={graphData} fill="#8884d8" shape="circle" />
              {neighbors.map((n, i) => (
                <Scatter key={i} name={`Neighbor ${i + 1}`} data={[n]} fill="orange" shape="diamond" />
              ))}
              <Scatter name="New Point" data={[newPoint]} fill="green" shape="diamond" />
            </ScatterChart>
          </div>
        </div>

        {/* Program Section */}
        <div className="mt-6 bg-gray-50 p-4 rounded-lg shadow-inner">
          <div className="flex justify-center gap-4 mb-4">
            {["C", "C++", "Java", "Python"].map(lang => (
              <button
                key={lang}
                className={`px-4 py-2 rounded ${
                  selectedLang === lang ? "bg-green-500 text-white" : "bg-gray-300"
                }`}
                onClick={() => setSelectedLang(lang)}
              >
                {lang}
              </button>
            ))}
          </div>
          <pre className="bg-black text-green-400 p-4 rounded overflow-x-auto">
            {codeSnippets[selectedLang]}
          </pre>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default KNNInteractive;

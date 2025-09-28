import React, { useState } from "react";
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import { motion } from "framer-motion";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";

const KMeansSideBySide = () => {
  const [points, setPoints] = useState([
    { x: 50, y: 60 },
    { x: 150, y: 80 },
    { x: 200, y: 200 },
    { x: 100, y: 180 },
    { x: 220, y: 120 },
  ]);

  const [centroids, setCentroids] = useState([
    { x: 60, y: 70 },
    { x: 180, y: 150 },
  ]);

  const [newPoint, setNewPoint] = useState({ x: 0, y: 0 });
  const [nearestCentroid, setNearestCentroid] = useState(null);
  const [selectedLang, setSelectedLang] = useState("Python");

  const codeSnippets = {
    C: `#include <stdio.h>
int main() {
    printf("K-Means logic in C (simplified)\\n");
    return 0;
}`,
    "C++": `#include <iostream>
using namespace std;
int main() {
    cout << "K-Means logic in C++ (simplified)" << endl;
    return 0;
}`,
    Java: `public class KMeansExample {
    public static void main(String[] args) {
        System.out.println("K-Means logic in Java (simplified)");
    }
}`,
    Python: `from sklearn.cluster import KMeans
import numpy as np

X = np.array([[50,60],[150,80],[200,200],[100,180],[220,120]])
kmeans = KMeans(n_clusters=2, random_state=0).fit(X)
print("Centroids:", kmeans.cluster_centers_)
print("Labels:", kmeans.labels_)`
  };

  const calculateNearest = (point) => {
    let minDist = Infinity;
    let nearest = null;
    centroids.forEach((c, i) => {
      const dist = Math.sqrt((c.x - point.x) ** 2 + (c.y - point.y) ** 2);
      if (dist < minDist) {
        minDist = dist;
        nearest = i;
      }
    });
    setNearestCentroid(nearest);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...newPoint, [name]: Number(value) };
    setNewPoint(updated);
    calculateNearest(updated);
  };

  const addPoint = () => {
    setPoints([...points, newPoint]);
    setNewPoint({ x: 0, y: 0 });
    setNearestCentroid(null);
  };

  const moveCentroids = () => {
    setCentroids(
      centroids.map(c => ({
        x: Math.random() * 200 + 50,
        y: Math.random() * 200 + 50
      }))
    );
  };

  // Helper to check if point is the newPoint
  const isNewPoint = (p) => p.x === newPoint.x && p.y === newPoint.y;

  return (
    <>
      <Navbar/>
      <div className="p-6 max-w-7xl mx-auto bg-white shadow-md rounded-lg">
        <h1 className="text-3xl font-bold mb-6 text-center">K-Means Clustering Algorithm</h1>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Info Panel */}
          <div className="lg:w-1/2 bg-gray-50 p-4 rounded-lg shadow-inner overflow-y-auto h-[700px]">
            <h2 className="text-xl font-semibold mb-2">1. What is K-Means?</h2>
            <p className="mb-4">
              K-Means is an <strong>unsupervised machine learning algorithm</strong> used to group data points into <strong>clusters</strong> based on similarity. It finds <em>k centroids</em> and assigns points to the nearest centroid.
            </p>
            <h2 className="text-xl font-semibold mb-2">2. How it Works</h2>
            <ol className="list-decimal list-inside mb-4">
              <li>Choose k – the number of clusters.</li>
              <li>Initialize k centroids randomly.</li>
              <li>Assign each data point to the nearest centroid.</li>
              <li>Recalculate centroids as the mean of assigned points.</li>
              <li>Repeat steps 3–4 until centroids stop moving (convergence).</li>
            </ol>
            <h2 className="text-xl font-semibold mb-2">3. Example</h2>
            <p className="mb-4">
              Suppose we have points on a 2D plane. If k=2, K-Means will place 2 centroids, assign points to the nearest centroid, and adjust the centroids until stable clusters are formed.
            </p>
            <h2 className="text-xl font-semibold mb-2">4. Advantages</h2>
            <ul className="list-disc list-inside mb-4">
              <li>Simple and easy to understand.</li>
              <li>Works well for large datasets.</li>
              <li>Fast and scalable.</li>
            </ul>
            <h2 className="text-xl font-semibold mb-2">5. Disadvantages</h2>
            <ul className="list-disc list-inside">
              <li>Needs the number of clusters (k) beforehand.</li>
              <li>Sensitive to initial placement of centroids.</li>
              <li>Not ideal for non-spherical clusters.</li>
              <li>Outliers can skew the centroids.</li>
            </ul>
          </div>

          {/* Animation & Graph Panel */}
          <div className="lg:w-1/2 bg-gray-50 p-4 rounded-lg shadow-inner">
            <h2 className="text-xl font-semibold mb-2">Interactive Clustering</h2>
            <p className="mb-4">Enter coordinates to add a new point and see which centroid it belongs to.</p>

            {/* User Input */}
            <div className="flex gap-2 mb-4">
              <input
                type="number"
                name="x"
                placeholder="X coordinate"
                value={newPoint.x}
                onChange={handleInputChange}
                className="border p-2 rounded w-1/2"
              />
              <input
                type="number"
                name="y"
                placeholder="Y coordinate"
                value={newPoint.y}
                onChange={handleInputChange}
                className="border p-2 rounded w-1/2"
              />
              <button
                onClick={addPoint}
                className="px-4 py-2 bg-blue-500 text-white rounded"
              >
                Add Point
              </button>
            </div>

            {nearestCentroid !== null && (
              <p className="mb-4 font-semibold">
                Nearest Centroid: <span className="text-red-500">C{nearestCentroid + 1}</span>
              </p>
            )}

            {/* Animation */}
            <div className="relative w-full h-[300px] border border-gray-300 rounded-lg mb-4">
              {points.map((p, i) => (
                <motion.div
                  key={i}
                  className={`absolute w-6 h-6 rounded-full flex items-center justify-center text-white text-xs ${
                    isNewPoint(p) ? "bg-red-400" : "bg-blue-400"
                  }`}
                  style={{ left: `${p.x}px`, top: `${p.y}px` }}
                >
                  P{i + 1}
                </motion.div>
              ))}
              {centroids.map((c, i) => (
                <motion.div
                  key={i}
                  className="absolute w-8 h-8 rounded-full bg-red-500 flex items-center justify-center text-white font-bold"
                  style={{ left: `${c.x}px`, top: `${c.y}px` }}
                  animate={{ scale: 1.3 }}
                  transition={{ duration: 0.5 }}
                >
                  C{i + 1}
                </motion.div>
              ))}
              <div className="mt-2 flex justify-center">
                <button
                  className="px-4 py-2 bg-green-500 text-white rounded"
                  onClick={moveCentroids}
                >
                  Move Centroids
                </button>
              </div>
            </div>

            {/* Graph */}
            <ScatterChart width={500} height={300} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid />
              <XAxis type="number" dataKey="x" name="X" />
              <YAxis type="number" dataKey="y" name="Y" />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} />
              <Legend />
              <Scatter name="Points" data={points} fill="#8884d8" shape="circle" />
              <Scatter name="Centroids" data={centroids} fill="red" shape="diamond" />
            </ScatterChart>

            {/* Language Buttons */}
            <div className="mt-6 flex justify-center gap-4">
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

            {/* Display Code Snippet */}
            <pre className="bg-black text-green-400 p-4 rounded mt-4 overflow-x-auto">
              {codeSnippets[selectedLang]}
            </pre>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default KMeansSideBySide;

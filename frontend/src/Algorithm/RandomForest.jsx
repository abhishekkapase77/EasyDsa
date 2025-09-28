import React, { useState } from "react";
import { motion } from "framer-motion";
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";

const RandomForestInteractive = () => {
  const points = [
    { x: 50, y: 100, label: "Class A" },
    { x: 150, y: 80, label: "Class A" },
    { x: 100, y: 200, label: "Class B" },
    { x: 200, y: 220, label: "Class B" },
  ];

  const [newPoint, setNewPoint] = useState({ x: 120, y: 150 });
  const [selectedLang, setSelectedLang] = useState("Python");

  // Simulate Random Forest votes
  const trees = [
    { name: "Tree 1", prediction: "Class A" },
    { name: "Tree 2", prediction: "Class B" },
    { name: "Tree 3", prediction: "Class A" },
    { name: "Tree 4", prediction: "Class B" },
    { name: "Tree 5", prediction: "Class A" },
  ];

  const votes = trees.reduce((acc, t) => {
    acc[t.prediction] = (acc[t.prediction] || 0) + 1;
    return acc;
  }, {});
  const majorityClass = Object.keys(votes).reduce((a, b) =>
    votes[a] > votes[b] ? a : b
  );

  const movePoint = () => {
    setNewPoint({
      x: Math.random() * 200 + 50,
      y: Math.random() * 200 + 50,
    });
  };

  const codeSnippets = {
    C: `#include <stdio.h>
int main() {
    printf("Random Forest logic in C (simplified)\\n");
    return 0;
}`,
    "C++": `#include <iostream>
using namespace std;
int main() {
    cout << "Random Forest logic in C++ (simplified)" << endl;
    return 0;
}`,
    Java: `public class RandomForestExample {
    public static void main(String[] args) {
        System.out.println("Random Forest logic in Java (simplified)");
    }
}`,
    Python: `from sklearn.ensemble import RandomForestClassifier
import numpy as np

X = [[50,100],[150,80],[100,200],[200,220]]
y = ['A','A','B','B']

clf = RandomForestClassifier(n_estimators=5)
clf.fit(X, y)

prediction = clf.predict([[120,150]])
print(prediction)  # Output: ['A']`
  };

  return (
    <>
      <Navbar />
      <div className="p-6 max-w-7xl mx-auto bg-white shadow-md rounded-lg">
        <h1 className="text-3xl font-bold mb-6 text-center">Random Forest Algorithm</h1>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Info Panel */}
          <div className="lg:w-1/2 bg-gray-50 p-4 rounded-lg shadow-inner h-[650px] overflow-y-auto">
            <h2 className="text-xl font-semibold mb-2">1. What is Random Forest?</h2>
            <p className="mb-4">
              Random Forest is a <strong>supervised machine learning algorithm</strong> that combines multiple decision trees to improve accuracy and prevent overfitting.
            </p>

            <h2 className="text-xl font-semibold mb-2">2. How it Works</h2>
            <ol className="list-decimal list-inside mb-4">
              <li>Create multiple random subsets of training data.</li>
              <li>Train a decision tree on each subset.</li>
              <li>Predict new points using all trees.</li>
              <li>Final prediction is by majority vote of all trees.</li>
            </ol>

            <h2 className="text-xl font-semibold mb-2">3. Advantages</h2>
            <ul className="list-disc list-inside mb-4">
              <li>High accuracy and robust to overfitting.</li>
              <li>Works for both classification and regression.</li>
              <li>Handles large datasets and high-dimensional data.</li>
            </ul>

            <h2 className="text-xl font-semibold mb-2">4. Disadvantages</h2>
            <ul className="list-disc list-inside mb-4">
              <li>Complex and harder to interpret.</li>
              <li>Slower to train due to multiple trees.</li>
              <li>Requires more memory and computation.</li>
            </ul>

            <h2 className="text-xl font-semibold mb-2">Majority Vote</h2>
            <p className="font-semibold mb-2">New Point Prediction: <span className="text-green-500">{majorityClass}</span></p>
            <ul className="list-disc list-inside">
              {trees.map((t, i) => (
                <li key={i}>{t.name}: {t.prediction}</li>
              ))}
            </ul>
          </div>

          {/* Animation & Graph Panel */}
          <div className="lg:w-1/2 bg-gray-50 p-4 rounded-lg shadow-inner">
            <h2 className="text-xl font-semibold mb-2">Interactive Animation</h2>
            <p className="mb-4">Move the point to see how trees vote for classification.</p>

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
                    p.label === majorityClass ? "bg-green-500" : "bg-gray-400"
                  }`}
                  style={{ left: `${p.x}px`, top: `${p.y}px` }}
                  animate={{ scale: p.label === majorityClass ? 1.5 : 1 }}
                  transition={{ duration: 0.5 }}
                >
                  {p.label[0]}
                </motion.div>
              ))}
              <motion.div
                className="absolute w-8 h-8 rounded-full bg-purple-500 text-white flex items-center justify-center font-bold"
                style={{ left: `${newPoint.x}px`, top: `${newPoint.y}px` }}
                animate={{ scale: 1.3 }}
              >
                ?
              </motion.div>
            </div>

            <h2 className="text-xl font-semibold mb-2 text-center">Graph</h2>
            <ScatterChart width={500} height={300} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid />
              <XAxis type="number" dataKey="x" name="X" />
              <YAxis type="number" dataKey="y" name="Y" />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} />
              <Legend />
              <Scatter name="Points" data={points} fill="#8884d8" shape="circle" />
              <Scatter name="New Point" data={[newPoint]} fill="purple" shape="diamond" />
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

export default RandomForestInteractive;

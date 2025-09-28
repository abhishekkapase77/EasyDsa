import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
} from "recharts";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";

const SVMInteractive = () => {
  const points = [
    { x: 50, y: 100, label: "Class A" },
    { x: 150, y: 80, label: "Class A" },
    { x: 100, y: 200, label: "Class B" },
    { x: 200, y: 220, label: "Class B" },
  ];

  const [newPoint, setNewPoint] = useState({ x: 120, y: 150 });
  const [selectedLang, setSelectedLang] = useState("Python");

  const supportVectors = [points[1], points[2]]; // Example support vectors

  const codeSnippets = {
    C: `#include <stdio.h>
int main() {
    printf("SVM logic in C (simplified)\\n");
    return 0;
}`,
    "C++": `#include <iostream>
using namespace std;
int main() {
    cout << "SVM logic in C++ (simplified)" << endl;
    return 0;
}`,
    Java: `public class SVMExample {
    public static void main(String[] args) {
        System.out.println("SVM logic in Java (simplified)");
    }
}`,
    Python: `from sklearn import svm
import numpy as np

X = np.array([[50,100],[150,80],[100,200],[200,220]])
y = ['A','A','B','B']

clf = svm.SVC(kernel='linear')
clf.fit(X, y)

prediction = clf.predict([[120,150]])
print(prediction)  # Output: ['B']`,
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
        <h1 className="text-3xl font-bold mb-6 text-center">
          Support Vector Machine (SVM)
        </h1>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Info Panel */}
          <div className="lg:w-1/2 bg-gray-50 p-4 rounded-lg shadow-inner h-[650px] overflow-y-auto">
            <h2 className="text-xl font-semibold mb-2">1. What is SVM?</h2>
            <p className="mb-4">
              SVM is a <strong>supervised machine learning algorithm</strong>{" "}
              used for classification and regression. It finds a{" "}
              <em>hyperplane</em> that best separates data points of different
              classes.
            </p>

            <h2 className="text-xl font-semibold mb-2">2. How it Works</h2>
            <ol className="list-decimal list-inside mb-4">
              <li>Map data into higher dimensions if necessary.</li>
              <li>Find the hyperplane that maximizes the margin between classes.</li>
              <li>Support vectors are points closest to the hyperplane.</li>
              <li>
                Classify new points based on which side of the hyperplane they
                fall.
              </li>
            </ol>

            <h2 className="text-xl font-semibold mb-2">3. Advantages</h2>
            <ul className="list-disc list-inside mb-4">
              <li>Effective in high-dimensional spaces.</li>
              <li>Works well with clear margin of separation.</li>
              <li>Can use different kernel functions.</li>
            </ul>

            <h2 className="text-xl font-semibold mb-2">4. Disadvantages</h2>
            <ul className="list-disc list-inside mb-4">
              <li>Not suitable for large datasets (high computation).</li>
              <li>Less effective if classes overlap significantly.</li>
              <li>Choosing the right kernel can be tricky.</li>
            </ul>
          </div>

          {/* Animation & Graph Panel */}
          <div className="lg:w-1/2 bg-gray-50 p-4 rounded-lg shadow-inner">
            <h2 className="text-xl font-semibold mb-2">Interactive Animation</h2>
            <p className="mb-4">
              Move the point to see its relation to support vectors and
              hyperplane.
            </p>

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
                    supportVectors.includes(p) ? "bg-red-500" : "bg-gray-400"
                  }`}
                  style={{ left: p.x, top: p.y }}
                  animate={{ scale: supportVectors.includes(p) ? 1.5 : 1 }}
                  transition={{ duration: 0.5 }}
                >
                  {p.label[0]}
                </motion.div>
              ))}
              <motion.div
                className="absolute w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center font-bold"
                style={{ left: newPoint.x, top: newPoint.y }}
                animate={{ scale: 1.3 }}
              >
                ?
              </motion.div>
            </div>

            <h2 className="text-xl font-semibold mb-2 text-center">SVM Graph</h2>
            <ScatterChart
              width={500}
              height={300}
              margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
            >
              <CartesianGrid />
              <XAxis type="number" dataKey="x" name="X" />
              <YAxis type="number" dataKey="y" name="Y" />
              <Tooltip cursor={{ strokeDasharray: "3 3" }} />
              <Legend />
              <Scatter name="Points" data={points} fill="#8884d8" shape="circle" />
              {supportVectors.map((sv, i) => (
                <Scatter
                  key={i}
                  name={`Support Vector ${i + 1}`}
                  data={[sv]}
                  fill="red"
                  shape="star"
                />
              ))}
              <Scatter
                name="New Point"
                data={[newPoint]}
                fill="green"
                shape="diamond"
              />
              {/* Hyperplane example line */}
              <ReferenceLine x={0} y={150} stroke="black" />
            </ScatterChart>
          </div>
        </div>

        {/* Program Section */}
        <div className="mt-6 bg-gray-50 p-4 rounded-lg shadow-inner">
          <div className="flex justify-center gap-4 mb-4">
            {["C", "C++", "Java", "Python"].map((lang) => (
              <button
                key={lang}
                className={`px-4 py-2 rounded ${
                  selectedLang === lang
                    ? "bg-green-500 text-white"
                    : "bg-gray-300"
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

export default SVMInteractive;

import React, { useState } from "react";
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";

const PolynomialRegressionInteractive = () => {
  const [points, setPoints] = useState([
    { x: 1, y: 2 },
    { x: 2, y: 4 },
    { x: 3, y: 7 },
    { x: 4, y: 13 },
    { x: 5, y: 20 },
  ]);

  const [newX, setNewX] = useState(6);
  const [predictedY, setPredictedY] = useState(null);
  const [selectedLang, setSelectedLang] = useState("Python");

  // Simple quadratic equation: y = x^2 + 1
  const predictY = (x) => {
    const a = 1, b = 0, c = 1;
    return a * x ** 2 + b * x + c;
  };

  const handleInputChange = (e) => {
    const value = Number(e.target.value);
    setNewX(value);
    setPredictedY(predictY(value));
  };

  const codeSnippets = {
    C: `// C Program: Polynomial Regression (Simplified)
#include <stdio.h>

int main() {
    int x = 6;
    int y = x*x + 0*x + 1; // y = x^2 + 1
    printf("Predicted y = %d\\n", y);
    return 0;
}`,
    "C++": `// C++ Program: Polynomial Regression (Simplified)
#include <iostream>
using namespace std;

int main() {
    int x = 6;
    int y = x*x + 0*x + 1; // y = x^2 + 1
    cout << "Predicted y = " << y << endl;
    return 0;
}`,
    Java: `// Java Program: Polynomial Regression (Simplified)
public class PolynomialRegression {
    public static void main(String[] args) {
        int x = 6;
        int y = x*x + 0*x + 1; // y = x^2 + 1
        System.out.println("Predicted y = " + y);
    }
}`,
    Python: `# Python Program: Polynomial Regression
import numpy as np
from sklearn.preprocessing import PolynomialFeatures
from sklearn.linear_model import LinearRegression

X = np.array([1, 2, 3, 4, 5]).reshape(-1,1)
y = np.array([2, 4, 7, 13, 20])

poly = PolynomialFeatures(degree=2)
X_poly = poly.fit_transform(X)

model = LinearRegression()
model.fit(X_poly, y)

new_x = np.array([[6]])
pred = model.predict(poly.transform(new_x))
print(pred)  # Predicted y`
  };

  return (
    <>
      <Navbar />
      <div className="p-6 max-w-6xl mx-auto bg-white shadow-md rounded-lg">
        <h1 className="text-3xl font-bold mb-6 text-center">Polynomial Regression Interactive</h1>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Info Section */}
          <div className="lg:w-1/2 bg-gray-50 p-4 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-2">What is Polynomial Regression?</h2>
            <p className="mb-4">
              Polynomial Regression models the relationship between variables as an{" "}
              <strong>nth degree polynomial</strong>. It is useful when data shows a curved pattern.
            </p>

            <h2 className="text-xl font-semibold mb-2">How it Works</h2>
            <ol className="list-decimal list-inside mb-4">
              <li>Choose the degree of the polynomial.</li>
              <li>Fit the equation to the dataset.</li>
              <li>Predict values by substituting x into the polynomial.</li>
            </ol>

            <h2 className="text-xl font-semibold mb-2">Advantages</h2>
            <ul className="list-disc list-inside mb-4">
              <li>Can model non-linear data patterns.</li>
              <li>More flexible than linear regression.</li>
            </ul>

            <h2 className="text-xl font-semibold mb-2">Disadvantages</h2>
            <ul className="list-disc list-inside">
              <li>High-degree polynomials can overfit.</li>
              <li>Harder to interpret than linear regression.</li>
            </ul>
          </div>

          {/* Graph & Input */}
          <div className="lg:w-1/2 bg-gray-50 p-4 rounded-lg shadow flex flex-col items-center">
            <div className="flex gap-4 mb-4 w-full">
              <input
                type="number"
                placeholder="Enter x"
                value={newX}
                onChange={handleInputChange}
                className="border p-2 rounded w-1/2"
              />
              <button
                onClick={() => setPredictedY(predictY(newX))}
                className="px-4 py-2 bg-blue-500 text-white rounded w-1/2"
              >
                Predict
              </button>
            </div>

            {predictedY !== null && (
              <p className="mb-4 font-semibold">
                Predicted y = <span className="text-green-500">{predictedY.toFixed(2)}</span>
              </p>
            )}

            <ScatterChart width={500} height={400} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid />
              <XAxis type="number" dataKey="x" name="X" />
              <YAxis type="number" dataKey="y" name="Y" />
              <Tooltip cursor={{ strokeDasharray: "3 3" }} />
              <Legend />
              <Scatter name="Data Points" data={points} fill="#8884d8" shape="circle" />
              {predictedY !== null && (
                <Scatter name="Predicted Point" data={[{ x: newX, y: predictedY }]} fill="green" shape="diamond" />
              )}
            </ScatterChart>
          </div>
        </div>

        {/* Code Section */}
        <div className="mt-6">
          <div className="flex justify-center gap-4 mb-4">
            {["C", "C++", "Java", "Python"].map((lang) => (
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
          <pre className="bg-black text-green-400 p-4 rounded overflow-x-auto">{codeSnippets[selectedLang]}</pre>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default PolynomialRegressionInteractive;

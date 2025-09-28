import React from "react";

export default function Result({ result }) {
  if (!result) return null;

  return (
    <div className="p-4 bg-green-50 border rounded shadow">
      <h2 className="text-xl font-bold mb-2">Result</h2>
      <pre className="bg-gray-100 p-2 rounded">
        {JSON.stringify(result, null, 2)}
      </pre>
    </div>
  );
}

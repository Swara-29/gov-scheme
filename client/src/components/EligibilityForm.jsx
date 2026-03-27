import React, { useState } from "react";
import axios from "axios";

const EligibilityForm = () => {
  const [name, setName] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await axios.post("http://localhost:5000/api/schemes/check", {
  age: 20,
  income: 300000,
  category: "OBC",
  occupation: "Student"
});


      console.log("API RESPONSE:", response.data);

      setResult(response.data); // store backend response
    } catch (error) {
      console.error("API ERROR:", error);
      setResult({ message: "Something went wrong ❌" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="p-2 border rounded w-full"
        />

        <button
          type="submit"
          className="bg-purple-600 text-white px-4 py-2 rounded mt-2"
        >
          {loading ? "Checking..." : "Check Eligibility"}
        </button>
      </form>

      {/* Show Result */}
      {result && (
        <div className="mt-4 p-4 bg-white rounded shadow">
          {JSON.stringify(result)}
        </div>
      )}
    </div>
  );
};

export default EligibilityForm;

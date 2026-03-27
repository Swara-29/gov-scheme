import React, { useState } from "react";

const Aadhaar = () => {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");

  const handleVerify = () => {
    if (!file) return setStatus("Please upload your Aadhaar!");
    setStatus("Aadhaar verified successfully ✅");
  };

  return (
    <div className="max-w-3xl mx-auto bg-white/50 backdrop-blur-lg p-8 rounded-2xl shadow-2xl">
      <h1 className="text-2xl font-bold mb-6 text-center">Aadhaar Upload & Verification</h1>
      <input type="file" accept=".pdf,.jpg,.png" onChange={e => setFile(e.target.files[0])} className="border p-3 rounded w-full mb-4" />
      <button onClick={handleVerify} className="bg-purple-600 text-white py-3 px-6 rounded-lg hover:bg-purple-700 transition w-full">Verify Aadhaar</button>
      {status && <div className="mt-4 text-center text-green-700 font-semibold">{status}</div>}
    </div>
  );
};

export default Aadhaar;

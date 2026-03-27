// import React, { useState } from "react";

// const AadhaarUpload = () => {
//   const [file, setFile] = useState(null);
//   const [verified, setVerified] = useState(false);

//   const handleUpload = (e) => {
//     setFile(e.target.files[0]);
//   };

//   const simulateVerification = () => {
//     if (file) {
//       setVerified(true);
//     } else {
//       alert("Please upload Aadhaar card first");
//     }
//   };

//   return (
//     <div className="p-8">
//       <h2 className="text-3xl font-bold text-orange-600 mb-6">
//         Aadhaar Verification (Simulation)
//       </h2>

//       <div className="bg-white p-6 rounded shadow-lg max-w-md">
//         <input
//           type="file"
//           onChange={handleUpload}
//           className="mb-4"
//         />

//         <button
//           onClick={simulateVerification}
//           className="bg-green-600 text-white px-4 py-2 rounded"
//         >
//           Verify Aadhaar
//         </button>

//         {verified && (
//           <p className="text-green-700 mt-4 font-semibold">
//             ✅ Aadhaar Verified Successfully
//           </p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default AadhaarUpload;

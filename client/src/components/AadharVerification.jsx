// import React, { useState } from "react";

// const AadharVerification = () => {
//   const [otpSent, setOtpSent] = useState(false);
//   const [verified, setVerified] = useState(false);

//   const sendOtp = () => {
//     alert("OTP Sent: 1234 (Simulation)");
//     setOtpSent(true);
//   };

//   const verifyOtp = (otp) => {
//     if (otp === "1234") {
//       setVerified(true);
//       alert("Aadhaar Verified ✅");
//     }
//   };

//   return (
//     <div className="mt-6 bg-white p-4 rounded-xl shadow">
//       <h3 className="font-bold">Aadhaar Verification</h3>

//       <button onClick={sendOtp} className="bg-blue-500 text-white p-2 mt-2 rounded">
//         Send OTP
//       </button>

//       {otpSent && (
//         <input
//           placeholder="Enter OTP"
//           onBlur={(e) => verifyOtp(e.target.value)}
//           className="border p-2 mt-2"
//         />
//       )}
//     </div>
//   );
// };

// export default AadharVerification;

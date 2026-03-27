import React from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";


const Results = ({ schemes }) => {
  if (!schemes || schemes.length === 0) {
  return (
    <div className="text-center text-red-500 mt-6">
      No eligible schemes found.
    </div>
  );
}



const downloadPDF = async () => {
  const input = document.getElementById("resultsSection");
  const canvas = await html2canvas(input);
  const imgData = canvas.toDataURL("image/png");

  const pdf = new jsPDF();
  pdf.addImage(imgData, "PNG", 10, 10, 180, 0);
  pdf.save("eligibility-report.pdf");
};

  return (
    <div className="mt-10" id="resultsSection"
  style={{
    backgroundColor: "#ffffff",
    color: "#000000",
    padding: "20px"
  }}>
      <h2 className="text-3xl font-bold text-red-400 mb-6 text-center">
        🎯 Eligibility Results
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {schemes.map((scheme, index) => {
          const isEligible = scheme.score >= 60;

          return (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-2xl p-6 hover:scale-105 transition-all duration-300"
            >
              {/* Scheme Name */}
              <h3 className="text-xl font-bold text-purple-700 mb-2">
                {scheme.name}
              </h3>

              <p className="text-gray-600 mb-4">
                {scheme.description}
              </p>

              {/* Eligibility Badge */}
              <div className="flex items-center justify-between mb-3">
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    isEligible
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {isEligible ? "Eligible ✅" : "Not Fully Eligible ❌"}
                </span>

                <span className="font-bold text-lg text-purple-600">
                  {scheme.score}%
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
                <div
                  className={`h-3 rounded-full ${
                    isEligible ? "bg-green-500" : "bg-red-500"
                  }`}
                  style={{ width: `${scheme.score}%` }}
                ></div>
              </div>

              {/* Explanation Section */}
              <div className="bg-gray-50 p-4 rounded-lg mb-4">
                <h4 className="font-semibold text-purple-600 mb-2">
                  📋 Eligibility Explanation
                </h4>

                <ul className="list-disc ml-6 text-sm text-gray-700">
                  {scheme.explanation &&
                    scheme.explanation.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                </ul>
              </div>

              {/* What To Improve */}
              {!isEligible && (
                <div className="bg-yellow-50 p-3 rounded-lg mb-4">
                  <h4 className="font-semibold text-yellow-700 mb-1">
                    💡 What You Can Improve
                  </h4>
                  <p className="text-sm text-yellow-700">
                    Try checking schemes with better matching age, income,
                    category, or occupation details.
                  </p>
                </div>
              )}

              {/* Official Link */}
              <a
                href={scheme.link}
                target="_blank"
                rel="noreferrer"
                className="block text-center bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition"
              >
                Visit Official Website 🔗
              </a>
              <button
  onClick={downloadPDF}
  className="bg-green-600 text-white px-4 py-2 rounded mb-6"
>
  Download PDF 📄
</button>

            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Results;

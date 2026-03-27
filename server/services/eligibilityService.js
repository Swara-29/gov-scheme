// import Scheme from "../models/Scheme.js";

// export function calculateEligibility(user, scheme) {
//   let score = 0;
//   let total = 5;

//   if (user.age >= scheme.minAge && user.age <= scheme.maxAge)
//     score++;

//   if (user.income <= scheme.maxIncome)
//     score++;

//   if (user.category === scheme.category)
//     score++;

//   if (user.occupation === scheme.occupation)
//     score++;

//   if (user.state === scheme.state)
//     score++;

//   const percentage = Math.round((score / total) * 100);

//   const missingDocs = scheme.requiredDocuments.filter(
//     doc => !user.documents.includes(doc)
//   );

//   return {
//     percentage,
//     missingDocs
//   };
// }
export const checkEligibility = (user) => {
  let schemes = [];

  if (user.age >= 60)
    schemes.push("Indira Gandhi National Old Age Pension Scheme");

  if (user.income < 250000)
    schemes.push("Pradhan Mantri Awas Yojana");

  if (user.category === "SC")
    schemes.push("Post Matric Scholarship for SC Students");

  if (user.gender === "Female")
    schemes.push("Beti Bachao Beti Padhao");

  return schemes;
};

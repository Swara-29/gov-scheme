export const simulateAadhaar = (req, res) => {
  const { name, age, gender, state, income, category } = req.body;

  const fakeAadhaar = {
    aadhaarNumber: Math.floor(100000000000 + Math.random() * 900000000000),
    name,
    age,
    gender,
    state,
    income,
    category,
  };

  res.json(fakeAadhaar);
};

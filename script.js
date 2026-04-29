function calculate() {
  const cost = document.getElementById("dailyCost").value;

  if (!cost || cost <= 0) return;

  const monthly = cost * 30;
  const yearly = cost * 365;

  document.getElementById("monthly").innerText = 
    `Monthly: ₹${monthly.toLocaleString()}`;

  document.getElementById("yearly").innerText = 
    `Yearly: ₹${yearly.toLocaleString()}`;

  // Reality comparisons
  let message = "";

  if (yearly < 10000) {
    message = "That's a weekend getaway 🌴";
    document.body.style.background = "linear-gradient(135deg, #065f46, #022c22)";
  } 
  else if (yearly < 30000) {
    message = "That's a new smartphone 📱";
    document.body.style.background = "linear-gradient(135deg, #1e3a8a, #172554)";
  } 
  else if (yearly < 100000) {
    message = "That's a luxury trip ✈️";
    document.body.style.background = "linear-gradient(135deg, #7c2d12, #431407)";
  } 
  else {
    message = "That's months of rent 🏠";
    document.body.style.background = "linear-gradient(135deg, #7f1d1d, #450a0a)";
  }

  document.getElementById("comparison").innerText = message;

  const resultDiv = document.getElementById("result");
  resultDiv.classList.add("show");
}
const idInput = document.getElementById("idInput");
const checkBtn = document.getElementById("checkBtn");
const resultBox = document.getElementById("result");
const chips = document.querySelectorAll(".chip");

// Standard Indian MCA formats
const cinRegex = /^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$/;
const llpinRegex = /^[A-Z]{3}-[0-9]{4}$/;

function validateId() {
  const value = idInput.value.trim().toUpperCase();
  resultBox.classList.remove("hidden", "valid", "invalid");

  if (!value) {
    resultBox.classList.add("invalid");
    resultBox.innerHTML = "<strong>Error:</strong> Please enter a CIN or LLPIN number.";
    return;
  }

  if (cinRegex.test(value)) {
    const listingStatus = value[0] === "L" ? "Listed" : "Unlisted";
    const industryCode = value.slice(1, 6);
    const stateCode = value.slice(6, 8);
    const year = value.slice(8, 12);
    const ownership = value.slice(12, 15);
    const regNumber = value.slice(15, 21);

    resultBox.classList.add("valid");
    resultBox.innerHTML = `
      <strong>Valid CIN Format</strong><br />
      Status: ${listingStatus}<br />
      Industry Code: ${industryCode}<br />
      State: ${stateCode} | Year: ${year}<br />
      Type: ${ownership} | Reg No: ${regNumber}
    `;
  } else if (llpinRegex.test(value)) {
    resultBox.classList.add("valid");
    resultBox.innerHTML = `
      <strong>Valid LLPIN Format</strong><br />
      Identifier: ${value}<br />
      Type: Limited Liability Partnership (LLP)
    `;
  } else {
    resultBox.classList.add("invalid");
    resultBox.innerHTML = `
      <strong>Invalid Format</strong><br />
      • <b>CIN:</b> 21 characters (e.g., L17110MH1973PLC019786)<br />
      • <b>LLPIN:</b> 3 letters, hyphen, 4 digits (e.g., AAA-1234)
    `;
  }
}

checkBtn.addEventListener("click", validateId);

idInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") validateId();
});

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    idInput.value = chip.dataset.value;
    validateId();
  });
});

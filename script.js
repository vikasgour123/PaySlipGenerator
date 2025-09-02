function preventNegative(input) {
  input.addEventListener("input", function () {
    if (this.value < 0) {
      this.value = "";  // negative hatao
      this.setCustomValidity("Amount cannot be negative.");
    } else {
      this.setCustomValidity("");
    }
    this.reportValidity();
    calculateTotals(); // update totals
  });
}



let empClickCount = 0;

function addAnotherRow() {
  empClickCount++;

  if (empClickCount % 2 === 1) {
    // Odd click → Employee Details table
    const table1 = document.getElementById("employeeTable1").getElementsByTagName("tbody")[0];
    const newRow = table1.insertRow();

    const cell1 = newRow.insertCell(0);
    const cell2 = newRow.insertCell(1);
    const cell3 = newRow.insertCell(2); // ❌ cross button cell

    const input1 = document.createElement("input");
    input1.type = "text";
    input1.placeholder = "Enter Field";
    styleInput(input1);

    const input2 = document.createElement("input");
    input2.type = "text";
    input2.placeholder = "Enter Value";
    styleInput(input2);

    cell1.appendChild(input1);
    cell2.appendChild(input2);
    cell3.innerHTML = `<span class="remove-btn" onclick="removeRow(this)">❌</span>`;

  } else {
    // Even click → Employment Info table
    const table2 = document.getElementById("employeeTable2").getElementsByTagName("tbody")[0];
    const newRow = table2.insertRow();

    const cell1 = newRow.insertCell(0);
    const cell2 = newRow.insertCell(1);
    const cell3 = newRow.insertCell(2); // ❌ cross button cell

    const input1 = document.createElement("input");
    input1.type = "text";
    input1.placeholder = "Enter Field";
    styleInput(input1);

    const input2 = document.createElement("input");
    input2.type = "text";
    input2.placeholder = "Enter Value";
    styleInput(input2);

    cell1.appendChild(input1);
    cell2.appendChild(input2);
    cell3.innerHTML = `<span class="remove-btn" onclick="removeRow(this)">❌</span>`;
  }
}

// Add new row in Earnings or Deductions tables
function addRow(tableId) {
  const table = document.getElementById(tableId).getElementsByTagName('tbody')[0];
  const newRow = table.insertRow();

  const cell1 = newRow.insertCell(0);
  const input1 = document.createElement("input");
  input1.type = "text";
  input1.placeholder = tableId === "earningsTable" ? "Earning Type" : "Deduction Type";
  styleInput(input1);
  cell1.appendChild(input1);

  const cell2 = newRow.insertCell(1);
  const input2 = document.createElement("input");
  input2.type = "number";
  input2.placeholder = "Enter Amount";
  styleInput(input2);

  // ✅ prevent negative
  preventNegative(input2);

  cell2.appendChild(input2);

  const cell3 = newRow.insertCell(2);
  cell3.innerHTML = `<span class="remove-btn" onclick="removeRow(this)">❌</span>`;
}

// Common input styling
function styleInput(input) {
  input.style.fontWeight = "bold";
  input.style.padding = "2px";
  input.style.fontSize = "15px";
}

// Remove row
function removeRow(btn) {
  const row = btn.parentNode.parentNode;
  row.parentNode.removeChild(row);
}


// Apply validation to all existing inputs on page load
document.querySelectorAll("#earningsTable tbody input[type='number'], #deductionsTable tbody input[type='number']")
  .forEach(preventNegative);

// Calculate totals
function calculateTotals() {
  let totalEarnings = 0;
  let totalDeductions = 0;

  const earningsInputs = document.querySelectorAll("#earningsTable tbody input[type='number']");
  earningsInputs.forEach(input => {
    totalEarnings += parseFloat(input.value) || 0;
  });

  const deductionInputs = document.querySelectorAll("#deductionsTable tbody input[type='number']");
  deductionInputs.forEach(input => {
    totalDeductions += parseFloat(input.value) || 0;
  });

  const netPayable = totalEarnings - totalDeductions;

  document.querySelectorAll("#totalEarnings").forEach(el => el.textContent = totalEarnings.toFixed(2));
  document.querySelectorAll("#totalDeductions").forEach(el => el.textContent = totalDeductions.toFixed(2));
  document.getElementById("netPayable").textContent = netPayable.toFixed(2);
}

function calculateTotals() {
  let totalEarnings = 0;
  let totalDeductions = 0;

  const earningsInputs = document.querySelectorAll("#earningsTable tbody input[type='number']");
  earningsInputs.forEach(input => {
    totalEarnings += parseFloat(input.value) || 0;
  });

  const deductionInputs = document.querySelectorAll("#deductionsTable tbody input[type='number']");
  deductionInputs.forEach(input => {
    totalDeductions += parseFloat(input.value) || 0;
  });

  const netPayable = totalEarnings - totalDeductions;

  // ✅ Update both earnings fields
  document.getElementById("totalEarningsMain").textContent = totalEarnings.toFixed(2);
  document.getElementById("totalEarningsSummary").textContent = totalEarnings.toFixed(2);

  // ✅ Update both deductions fields
  document.getElementById("totalDeductionsMain").textContent = totalDeductions.toFixed(2);
  document.getElementById("totalDeductionsSummary").textContent = totalDeductions.toFixed(2);

  // ✅ Update Net payable
  document.getElementById("netPayable").textContent = netPayable.toFixed(2);
}
function resetSummary() {
  // ✅ Reset company info
  document.getElementById("companyName").value = "";
  document.getElementById("companyAddress").value = "";
  document.getElementById("empName").value = "";
  document.getElementById("empId").value = "";
  document.getElementById("payPeriod").value = "";
  document.getElementById("paidDays").value = "";
  document.getElementById("lop").value = "0";
  document.getElementById("payDate").value = "";

  document.querySelectorAll("input").forEach(input => {
    if (["text", "number", "date", "month"].includes(input.type)) {
      input.value = "";
    }
  });
  // ✅ Remove dynamically added Employee rows (inside employee-summary)
  const employeeSummary = document.getElementById("employee-summary");
  if (employeeSummary) {
    const rows = employeeSummary.querySelectorAll(".form-row");
    rows.forEach((row, index) => {
      if (index > 2) row.remove(); // sirf default 3 row rehne do
      else {
        row.querySelectorAll("input").forEach(inp => inp.value = "");
      }
    });
  }

  // ✅ Reset Earnings Table (remove extra rows + clear default rows)
  const earningsTable = document.getElementById("earningsTable");
  if (earningsTable) {
    const rows = earningsTable.querySelectorAll("tbody tr");
    rows.forEach((row, index) => {
      if (index > 1) row.remove(); // default 2 rows rehne do
      else {
        row.querySelectorAll("input").forEach(inp => inp.value = "");
      }
    });
  }

  // ✅ Reset Deductions Table (remove extra rows + clear default rows)
  const deductionsTable = document.getElementById("deductionsTable");
  if (deductionsTable) {
    const rows = deductionsTable.querySelectorAll("tbody tr");
    rows.forEach((row, index) => {
      if (index > 1) row.remove(); // default 2 rows rehne do
      else {
        row.querySelectorAll("input").forEach(inp => inp.value = "");
      }
    });
  }

  // ✅ Reset totals (all fields)
  document.getElementById("totalEarningsMain").textContent = "00.00";
  document.getElementById("totalEarningsSummary").textContent = "00.00";
  document.getElementById("totalDeductionsMain").textContent = "00.00";
  document.getElementById("totalDeductionsSummary").textContent = "00.00";
  document.getElementById("netPayable").textContent = "00.00";

  // ✅ Reset logo section
  const logoContainer = document.getElementById("logo-upload");
  if (logoContainer) {
    logoContainer.innerHTML = `
      <input type="file" id="logoInput" accept="image/*">
      <div id="logoDefaultText">
        No file chosen <br>
        Upload Logo <br>
        240×240 pixels @72 DPI, <br>
        Maximum size of 1MB.
      </div>
    `;

    // ✅ Reattach event listener for new logo input
    const newLogoInput = document.getElementById("logoInput");
    if (newLogoInput) {
      newLogoInput.addEventListener("change", function () {
        const file = this.files[0];
        if (file) {
          if (file.size > 1024 * 1024) {
            alert("File size exceeds 1MB!");
            this.value = "";
            return;
          }
          const reader = new FileReader();
          reader.onload = function (e) {
            logoContainer.innerHTML = `
              <img src="${e.target.result}" 
                   alt="Company Logo" 
                   style="max-width:240px; max-height:240px;">
            `;
          };
          reader.readAsDataURL(file);
        }
      });
    }
  }

  // ✅ Reset Add Another Row (Employee Details & Employment Info tables)
const empTable1 = document.getElementById("employeeTable1").getElementsByTagName("tbody")[0];
while (empTable1.rows.length > 3) {   // पहली 2 default rows रहने दो
  empTable1.deleteRow(3);
}

const empTable2 = document.getElementById("employeeTable2").getElementsByTagName("tbody")[0];
while (empTable2.rows.length > 3) {   // पहली 4 default rows रहने दो
  empTable2.deleteRow(3);
}

// ✅ Reset Add Another Row click counter
empClickCount = 0;

}
// ✅ Logo upload preview (outside reset)
const logoInput = document.getElementById('logoInput');
if (logoInput) {
  logoInput.addEventListener('change', function () {
    const file = this.files[0];
    if (file) {
      if (file.size > 1024 * 1024) {
        alert("File size exceeds 1MB!");
        this.value = "";
        return;
      }
      const reader = new FileReader();
      reader.onload = function (e) {
        const logoContainer = document.getElementById('logo-upload');
        logoContainer.innerHTML = `<img src="${e.target.result}" alt="Company Logo" style="max-width:240px; max-height:240px;">`;
      }
      reader.readAsDataURL(file);
    }
  });
}


// ✅ VALIDATION PART

// Employee ID → sirf numbers
const empIdInput = document.getElementById("empId");
if (empIdInput) {
  empIdInput.addEventListener("input", function () {
    this.value = this.value.replace(/\D/g, "");
  });
}

// ✅ Employee Name → sirf alphabets + space
const empNameInput = document.getElementById("empName");
if (empNameInput) {
  empNameInput.addEventListener("input", function () {
    this.value = this.value.replace(/[^a-zA-Z\s]/g, "");
  });
}

// ✅ Company Name → sirf alphanumeric + space
const companyNameInput = document.getElementById("companyName");
if (companyNameInput) {
  companyNameInput.addEventListener("input", function () {
    this.value = this.value.replace(/[^a-zA-Z\s]/g, "");
  });
}

// ✅ Paid Days → sirf numbers
const payPeriodInput = document.getElementById("payPeriod");
const paidDaysInput = document.getElementById("paidDays");
if (paidDaysInput) {
  paidDaysInput.addEventListener("input", function () {
    this.value = this.value.replace(/\D/g, "");
  });
}

// ✅ Loss of Pay Days → sirf numbers
const lopInput = document.getElementById("lop");
if (lopInput) {
  lopInput.addEventListener("input", function () {
    this.value = this.value.replace(/\D/g, "");
  });
}

// Month ke total din nikalo
function getDaysInMonth(year, month) {
  return new Date(year, month, 0).getDate();
}

// ✅ Validation + Auto Calculate
function validateDays() {
  if (!payPeriodInput.value) return;

  const [year, month] = payPeriodInput.value.split("-").map(Number);
  const totalDays = getDaysInMonth(year, month);

  let paidDays = parseInt(paidDaysInput.value) || 0;
  let lopDays = parseInt(lopInput.value) || 0;

  if (paidDays < 0) {
    paidDaysInput.setCustomValidity("Paid Days can't be Negative.");
    paidDaysInput.reportValidity();
    paidDaysInput.value = "";
    return;
  } else if (paidDays > totalDays) {
    paidDaysInput.setCustomValidity(`Paid Days cannot be greater than ${totalDays}`);
    paidDaysInput.reportValidity();
    paidDaysInput.value = "";
    return;
  } else {
    paidDaysInput.setCustomValidity("");
  }

  if (lopDays < 0) {
    lopInput.setCustomValidity("Loss of Pay Days cannot be Negative");
    lopInput.reportValidity();
    lopInput.value = "";
    return;
  } else {
    lopInput.setCustomValidity("");
  }

  if (document.activeElement === paidDaysInput) {
    lopDays = totalDays - paidDays;
    lopInput.value = lopDays;
  }

  if ((paidDays + lopDays) > totalDays) {
    lopInput.setCustomValidity(`Paid days + Loss of pay days cannot be greater than ${totalDays}`);
    lopInput.reportValidity();
    lopInput.value = "";
  } else {
    lopInput.setCustomValidity("");
  }
}

// Event listeners
payPeriodInput.addEventListener("change", validateDays);
paidDaysInput.addEventListener("input", validateDays);
lopInput.addEventListener("input", validateDays);

function validateAndPrint() {
  const inputs = document.querySelectorAll("input, select, textarea");
  let allFilled = true;
  let firstErrorShown = false;

  inputs.forEach(input => input.setCustomValidity(""));

  for (let input of inputs) {
    if (
      input.type !== "button" &&
      input.type !== "submit" &&
      input.type !== "file"
    ) {
      if (!input.value.trim()) {
        allFilled = false;
        if (!firstErrorShown) {
          input.setCustomValidity("This field is required");
          input.reportValidity();
          firstErrorShown = true;
          break;
        }
      }
    }
  }

  if (allFilled) {
    window.print();
  }
}
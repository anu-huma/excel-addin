/*
 * Copyright (c) Microsoft Corporation. All rights reserved. Licensed under the MIT license.
 * See LICENSE in the project root for license information.
 */

/* global console, document, Excel, Office */

Office.onReady((info) => {
  logMessage("Task pane loaded successfully.");
  //alert("Addin loaded!");

  if (info.host === Office.HostType.Excel) {
    document.getElementById("btn-action1").onclick = runAction1;
  }
});

const minRange = document.getElementById('minRange');
const maxRange = document.getElementById('maxRange');
const minValue = document.getElementById('minValue');
const maxValue = document.getElementById('maxValue');

// Set initial values of the sliders on page load
minValue.textContent = `Min: ₹${minRange.value}`;
maxValue.textContent = `Max: ₹${maxRange.value}`;

minRange.addEventListener('input', () => {
  minValue.textContent = `Min: ₹${minRange.value}`;
  logMessage(`Min range adjusted to ₹${minRange.value}`);
});

maxRange.addEventListener('input', () => {
  maxValue.textContent = `Max: ₹${maxRange.value}`;
  logMessage(`Max range adjusted to ₹${maxRange.value}`);
});

export async function runAction1() {
  try {
    
    logMessage("Running action 1...");
    const minSalary = parseInt(minRange.value); // Get the updated min salary
    const maxSalary = parseInt(maxRange.value); // Get the updated max salary
    logMessage(`Min salary: ₹${minSalary}, Max salary: ₹${maxSalary}`);

    await Excel.run(async (context) => {
      const sheet = context.workbook.worksheets.getActiveWorksheet();
      const usedRange = sheet.getUsedRange();
      usedRange.load(["values", "columnCount", "rowCount"]);

      await context.sync();

      const incomeColIndex = usedRange.values[0].indexOf("Income");
      logMessage(`Income column index: ${incomeColIndex}`);

      if (incomeColIndex === -1) {
        console.error("Income column not found.");
        return;
      }

      const incomeRange = sheet.getRangeByIndexes(1, incomeColIndex, usedRange.rowCount - 1, 1);
      incomeRange.load("values, address");

      // Clear previous formatting
      incomeRange.format.fill.clear();


      await context.sync();

      const values = incomeRange.values;
      const cellsToHighlight = [];

      for (let i = 0; i < values.length; i++) {
        const raw = values[i][0];
        const value = typeof raw === "number" ? raw : parseFloat(String(raw).replace(/[^\d.-]/g, ''));
        logMessage(`Row ${i + 2}: Parsed income value = ${value}`);

        if (!isNaN(value) && (value < minSalary || value > maxSalary)) {
          cellsToHighlight.push({
            cell: incomeRange.getCell(i, 0),
            row: i + 2,
            value
          });
        }
      }

      if (cellsToHighlight.length > 0) {
        for (const c of cellsToHighlight) {
          c.cell.format.fill.color = "orange";
          logMessage(`-> Outlier at row ${c.row}, value: ₹${c.value}`);
        }
      } else {
        logMessage("No cells to highlight.");
      }

      await context.sync();
    });
  } catch (error) {
    console.error("Error in highlighting income cells:", error);
    logMessage(`Error: ${error}`);
  }
}

export function logMessage(msg) {
  const logDiv = document.getElementById("log");
  if (logDiv) {
    const entry = document.createElement("div");
    entry.textContent = msg;
    logDiv.appendChild(entry);
  }
  console.log(msg);
  }
  


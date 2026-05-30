const currentDisplay = document.getElementById("current");
const previousDisplay = document.getElementById("previous");

let expression = "";

function appendValue(value) {
  if (currentDisplay.textContent === "0" || currentDisplay.textContent === "Error") {
    expression = "";
  }

  expression += value;
  currentDisplay.textContent = expression;
}

function appendFunction(func) {
  expression += func;
  currentDisplay.textContent = expression;
}

function clearDisplay() {
  expression = "";
  currentDisplay.textContent = "0";
  previousDisplay.textContent = "";
}

function square() {
  try {
    if (expression === "") return;

    const value = eval(expression);
    expression = `(${value}*${value})`;

    currentDisplay.textContent = value * value;
  } catch {
    currentDisplay.textContent = "Error";
    expression = "";
  }
}

function calculate() {
  try {
    if (!expression) return;

    const originalExpression = expression;

    const result = eval(expression);

    if (!isFinite(result)) {
      currentDisplay.textContent = "Cannot divide by zero";
      expression = "";
      return;
    }

    previousDisplay.textContent =
      originalExpression
        .replace(/\*/g, "×")
        .replace(/\//g, "÷") +
      " =";

    currentDisplay.textContent = result;
    expression = result.toString();

  } catch (error) {
    currentDisplay.textContent = "Error";
    expression = "";
  }
}

document.addEventListener("keydown", (e) => {
  const allowed = "0123456789+-*/().";

  if (allowed.includes(e.key)) {
    appendValue(e.key);
  }

  if (e.key === "Enter") {
    calculate();
  }

  if (e.key === "Escape") {
    clearDisplay();
  }

  if (e.key === "Backspace") {
    expression = expression.slice(0, -1);
    currentDisplay.textContent = expression || "0";
  }
});
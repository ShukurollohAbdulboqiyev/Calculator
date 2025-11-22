const display = document.getElementById("screen");
let lastActionWasCalculation = false;

function appendToDisplay(value) {
    const lastChar = display.value[display.value.length - 1];

    // If the last action was a calculation, reset display for new number input
    if (lastActionWasCalculation && !["+", "-", "*", "/", "%"].includes(value)) {
        display.value = "";
        lastActionWasCalculation = false;
    }

    // Prevent multiple operators in a row (except minus for negative numbers)
    if (["+", "*", "/", "%"].includes(lastChar) && ["+", "*", "/", "%"].includes(value)) {
        return;
    }

    // Prevent leading operator except minus
    if (display.value === "" && ["+", "*", "/", "%"].includes(value)) {
        return;
    }

    // Prevent multiple decimals in the current number
    if (value === ".") {
        const parts = display.value.split(/[\+\-\*\/%]/);
        const currentNumber = parts[parts.length - 1];
        if (currentNumber.includes(".")) return;
    }

    display.value += value;
}

// Clear the display
function clearDisplay() {
    display.value = "";
    lastActionWasCalculation = false;
}

// Evaluate the expression safely
function calculate() {
    try {
        if (display.value === "") return;

        let expression = display.value.replace(/%/g, "/100");
        let result = eval(expression);

        if (result === Infinity || result === -Infinity || isNaN(result)) {
            alert("Error: Division by zero or invalid calculation");
            display.value = "";
        } else {
            display.value = result;
            lastActionWasCalculation = true; // mark that a calculation just happened
        }
    } catch (error) {
        alert("Error: Invalid expression");
    }
}

// Delete the last character
function erase() {
    display.value = display.value.substring(0, display.value.length - 1);
}

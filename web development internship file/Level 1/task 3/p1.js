let display = document.getElementById('display');
let buttons = document.querySelectorAll('.btn');

let currentInput = "";

// Function to update display
function updateDisplay(value) {
    currentInput += value;
    display.value = currentInput;
}

// Handle button clicks
buttons.forEach(button => {
    button.addEventListener('click', () => {
        let value = button.getAttribute('data-value');

        if (value === "C") {
            currentInput = "";
            display.value = "";
        }
        else if (value === "=") {
            try {
                display.value = eval(currentInput);
                currentInput = display.value;
            } catch {
                display.value = "Error";
                currentInput = "";
            }
        }
        else {
            updateDisplay(value);
        }
    });
});

// Handle keyboard input
document.addEventListener('keydown', (event) => {
    let key = event.key;

    if (!isNaN(key) || "+-*/.".includes(key)) {
        updateDisplay(key);
    }
    else if (key === "Enter") {
        try {
            display.value = eval(currentInput);
            currentInput = display.value;
        } catch {
            display.value = "Error";
            currentInput = "";
        }
    }
    else if (key === "Backspace") {
        currentInput = currentInput.slice(0, -1);
        display.value = currentInput;
    }
    else if (key === "Escape") {
        currentInput = "";
        display.value = "";
    }
});

let display = document.getElementById("display");
let historyList = document.getElementById("historyList");

// Append value
function appendValue(value) {
    display.value += value;
}

// Clear
function clearDisplay() {
    display.value = "";
}

// Delete
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate
function calculate() {
    try {
        let result = eval(display.value);
        addHistory(display.value + " = " + result);
        display.value = result;
    } catch {
        display.value = "Error";
    }
}

// Scientific functions
function scientific(op) {
    let value = parseFloat(display.value);
    if (isNaN(value)) return;

    let result;
    switch (op) {
        case "sin": result = Math.sin(value); break;
        case "cos": result = Math.cos(value); break;
        case "tan": result = Math.tan(value); break;
        case "sqrt": result = Math.sqrt(value); break;
        case "log": result = Math.log10(value); break;
        case "pow": result = Math.pow(value, 2); break;
    }

    addHistory(op + "(" + value + ") = " + result);
    display.value = result;
}

// History
function addHistory(entry) {
    let li = document.createElement("li");
    li.textContent = entry;
    historyList.prepend(li);
}

// Theme toggle
function toggleTheme() {
    document.body.classList.toggle("light");
}

// Keyboard support
document.addEventListener("keydown", function (e) {
    if ("0123456789+-*/.%()".includes(e.key)) {
        appendValue(e.key);
    } else if (e.key === "Enter") {
        calculate();
    } else if (e.key === "Backspace") {
        deleteLast();
    } else if (e.key === "Escape") {
        clearDisplay();
    }
});
// Ripple effect on buttons
document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", function (e) {
        const ripple = document.createElement("span");
        ripple.style.position = "absolute";
        ripple.style.width = ripple.style.height = "100px";
        ripple.style.background = "rgba(255,255,255,0.6)";
        ripple.style.borderRadius = "50%";
        ripple.style.left = e.offsetX - 50 + "px";
        ripple.style.top = e.offsetY - 50 + "px";
        ripple.style.animation = "ripple 0.6s linear";
        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});


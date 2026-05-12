const equationInput = document.getElementById("equation");
const numberButtons = document.querySelectorAll(".number");
const operatorButtons = document.querySelectorAll(".operator");
const clearButton = document.getElementById("clear");
const equalButton = document.getElementById("equal");


numberButtons.forEach(button => {
    button.addEventListener("click", () => {
        equationInput.value += button.textContent;
    });
});


operatorButtons.forEach(button => {
    button.addEventListener("click", () => {
        let op = button.textContent;
        if (op === "×") {
            op = " * ";
        } else if (op === "÷") {
            op = " / ";
        } else if (op === "-") {
            op = " - ";
        } else {
            op = " + ";
        }
        equationInput.value += op;
    });
});


clearButton.addEventListener("click", () => {
    equationInput.value = "";
});


equalButton.addEventListener("click", () => {
    if (equationInput.value.trim() === "") {
        return;
    }
    try {
        const result = eval(equationInput.value);
        equationInput.value = result;
    } catch (error) {
        equationInput.value = "error";
    }
});


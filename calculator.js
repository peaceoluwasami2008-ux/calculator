let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const text = button.textContent;
        if (text === "=") {
            try {
                display.value = eval(display.value);
            } catch (e) {
                display.value = "Error";
            }
        } else if (text === "AC") {
            display.value = "";
        } else {
            display.value += text;
        }
    });
});

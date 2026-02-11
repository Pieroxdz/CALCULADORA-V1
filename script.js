const displaySpan = document.querySelector("#display span")
const buttons = document.querySelectorAll("button")

const backspace = () => {
    let string = displaySpan.textContent.toString();
    displaySpan.textContent = string.slice(0, string.length - 1)
}

const limpiar = () => {
    displaySpan.textContent = "";
}

//Con JS type module no funciona eval correctamente
const calcular = (action) => {
    if (displaySpan.textContent !== "" && action === "equal") {
        displaySpan.textContent = eval(displaySpan.textContent)
    }
}

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const action = btn.id;

        switch (true) {
            case displaySpan.textContent === "" && action === "equal":
                displaySpan.textContent = "NULL"
                setTimeout(() => displaySpan.textContent = "", 2000)
                break;

            case action === "clear":
                limpiar();
                break;

            case action === "backspace":
                backspace();
                break;

            case action === "equal":
                calcular(action);
                break;

            default:
                displaySpan.textContent += btn.id;
        }

    })
})

const btnToggle = document.querySelector(".theme-toggle")
const calculadora = document.querySelector(".calculadora_structure")
let isDark = true;

btnToggle.addEventListener("click", () => {
    calculadora.classList.toggle("dark")
    btnToggle.classList.toggle("active")
    isDark = !isDark
})
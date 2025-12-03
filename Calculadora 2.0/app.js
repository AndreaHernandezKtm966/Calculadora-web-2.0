const resultado = document.getElementById("resultado");
const botones = document.querySelectorAll("button");

let reiniciar = false;


function agregarNumero(num) {
    if (reiniciar) {
        resultado.value = num;
        reiniciar = false;
        return;
    }

    if (resultado.value === "0") {
        resultado.value = num;
    } else {
        resultado.value += num;
    }
}

function agregarOperador(op) {
    if (validarOperadorInicial(op)) return;

    const operadores = "+-×÷";
    const valorActual = resultado.value;
    const ultimo = valorActual.slice(-1);

    if (operadores.includes(ultimo)) {
        resultado.value = valorActual.slice(0, -1) + op;
        return;
    }

    resultado.value += op;
}

function borrarTodo() {
    resultado.value = "0";
}

function borrarUltimo() {
    resultado.value = resultado.value.slice(0, -1);

    if (resultado.value.length === 0) {
        resultado.value = "0";
    }
}

function calcularPorcentaje() {
    try {
        resultado.value = (parseFloat(resultado.value) / 100).toString();
    } catch {
        mostrarError();
    }
}

function evaluarOperacion() {
    try {
        let operacion = convertirSimbolos(resultado.value);

        if (operacion.includes("/0")) {
            throw new Error("div0");
        }

        let respuesta = eval(operacion);

        resultado.value = respuesta;
        reiniciar = true;

    } catch (error) {
        mostrarError();
    }
}


function validarOperadorInicial(operador) {
    if (["+", "-", "×", "÷"].includes(operador) && resultado.value === "0") {
        alert("El formato usado no es válido!");
        return true;
    }
    return false;
}

function convertirSimbolos(exp) {
    return exp
        .replace(/×/g, "*")
        .replace(/÷/g, "/");
}

function mostrarError() {
    resultado.value = "Error";
    reiniciar = true;
}



botones.forEach(btn => {
    btn.addEventListener("click", () => {
        const valor = btn.textContent;

        if (!isNaN(valor)) {                     
            agregarNumero(valor);
            return;
        }

        if (valor === ".") {

        const val = resultado.value;
        const operadores = "+-×÷";
        const ultimo = val.slice(-1);
        if (val === "0") return;
        if (operadores.includes(ultimo)) return;
        const ultimoNumero = val.split(/[\+\-×÷]/).pop();
        if (ultimoNumero.includes(".")) return;
        agregarNumero(".");
        return;
        }

        if (valor === "C") {                   
            borrarTodo();
            return;
        }

        if (valor === "←") {                    
            borrarUltimo();
            return;
        }

        if (valor === "%") {                     
            calcularPorcentaje();
            return;
        }

        if (valor === "=") {                    
            evaluarOperacion();
            return;
        }


        if (["+", "-", "×", "÷"].includes(valor)) {
            agregarOperador(valor);
        }
    });
});

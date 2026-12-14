let texto = "";

function comprobarColor() {

    texto = document.getElementById("color").value;

    texto = texto.toLowerCase();

    if (texto === "rojo") {

        document.getElementById("resultado").textContent = "No puedes pasar 🚫";

    } else if (texto === "amarillo") {

        document.getElementById("resultado").textContent = "Precaución ⚠️";

    } else if (texto === "verde") {

        document.getElementById("resultado").textContent = "Adelante ✅";

    } else {

        document.getElementById("resultado").textContent = "ERROR: Introduce un color válido.";

    }

}
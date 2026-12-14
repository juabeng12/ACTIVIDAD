let contador = 0;
let meGusta = false;

function darLike() {

    if (meGusta === false) {

        contador = contador + 1;
        meGusta = true;

        document.getElementById("estado").textContent = "Te gusta";

    } else {

        contador = contador - 1;
        meGusta = false;

        document.getElementById("estado").textContent = "Ya no te gusta";

    }

    document.getElementById("contador").textContent = contador + " Me gusta";

}
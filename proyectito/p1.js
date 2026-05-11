let contador = 0;

const textoContador = document.getElementById("contador");
const boton = document.getElementById("boton");

boton.addEventListener("click", () => {
    contador++;
    textoContador.textContent = contador;
});
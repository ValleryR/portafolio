const fechaInput = document.getElementById("fecha");
const boton = document.getElementById("iniciar");

const diasSpan = document.getElementById("dias");
const horasSpan = document.getElementById("horas");
const minutosSpan = document.getElementById("minutos");
const segundosSpan = document.getElementById("segundos");
const mensaje = document.getElementById("mensaje");

let intervalo;

fechaInput.addEventListener("change", () => {
    if (fechaInput.value !== "") {
        boton.disabled = false;
    }
});

boton.addEventListener("click", () => {

    // 🔥 LIMPIA cualquier contador anterior
    clearInterval(intervalo);

    const fechaObjetivo = new Date(fechaInput.value).getTime();

    intervalo = setInterval(() => {

        const ahora = new Date().getTime();
        const diferencia = fechaObjetivo - ahora;

        if (diferencia <= 0) {
            clearInterval(intervalo);
            mensaje.textContent = "¡La fecha ha llegado!";
            diasSpan.textContent = "00";
            horasSpan.textContent = "00";
            minutosSpan.textContent = "00";
            segundosSpan.textContent = "00";
            return;
        }

        const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
        const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
        const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

        diasSpan.textContent = formatear(dias);
        horasSpan.textContent = formatear(horas);
        minutosSpan.textContent = formatear(minutos);
        segundosSpan.textContent = formatear(segundos);

    }, 1000);
});

function formatear(numero) {
    return numero < 10 ? "0" + numero : numero;
}
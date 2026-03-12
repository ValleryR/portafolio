function agregarFila() {

    let nombre = document.getElementById("nombre").value.trim();
    let email = document.getElementById("email").value.trim();
    let fecha = document.getElementById("fecha").value;
    let color = document.getElementById("color").value;
    let nivel = document.getElementById("nivel").value;

    let checkboxes = document.querySelectorAll('input[name="intereses"]:checked');
    let radios = document.querySelector('input[name="genero"]:checked');

    // VALIDACIÓN
    if (nombre === "") {
        alert("El campo Nombre está vacío");
        return;
    }

    if (email === "") {
        alert("El campo Email está vacío");
        return;
    }

    if (checkboxes.length === 0) {
        alert("Selecciona al menos un interés");
        return;
    }

    if (!radios) {
        alert("Selecciona un género");
        return;
    }

    if (fecha === "") {
        alert("Selecciona fecha y hora");
        return;
    }

    if (color === "") {
        alert("Selecciona un color");
        return;
    }

    if (nivel === "") {
        alert("Selecciona un nivel");
        return;
    }

    // Obtener valores checkbox
    let intereses = [];
    checkboxes.forEach(function(cb) {
        intereses.push(cb.value);
    });

    // Insertar fila
    let tabla = document.getElementById("tablaDatos").getElementsByTagName("tbody")[0];
    let nuevaFila = tabla.insertRow();

    nuevaFila.insertCell(0).innerHTML = nombre;
    nuevaFila.insertCell(1).innerHTML = email;
    nuevaFila.insertCell(2).innerHTML = intereses.join(", ");
    nuevaFila.insertCell(3).innerHTML = radios.value;
    nuevaFila.insertCell(4).innerHTML = fecha;
    nuevaFila.insertCell(5).innerHTML = color;
    nuevaFila.insertCell(6).innerHTML = nivel;

    // Limpiar formulario
    document.getElementById("miFormulario").reset();
}

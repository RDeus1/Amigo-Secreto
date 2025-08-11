let listaDeAmigos = [];

function agregarAmigo() {
    let input = document.getElementById("amigo");
    let nombre = input.value.trim();

    if (nombre === "") {
        alert("Por favor, ingresa un nombre válido.");
        return;
    }

    listaDeAmigos.push(nombre);

    let listaHTML = document.getElementById("listaAmigos");
    let nuevoItem = document.createElement("li");
    nuevoItem.textContent = nombre;
    listaHTML.appendChild(nuevoItem);

    input.value = ""; // limpia el campo
}

function sortearAmigo() {
    if (listaDeAmigos.length === 0) {
        alert("Agrega al menos un amigo antes de sortear.");
        return;
    }

    let indiceSorteado = Math.floor(Math.random() * listaDeAmigos.length);
    let amigoSecreto = listaDeAmigos[indiceSorteado];

    let resultadoHTML = document.getElementById("resultado");
    resultadoHTML.innerHTML = `<li>🎉 El amigo secreto es: <strong>${amigoSecreto}</strong></li>`;
}
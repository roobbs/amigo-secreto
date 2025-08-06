function agregarAmigo() {
  const nombreAmigo = document.getElementById("amigo").value;
  if (nombreAmigo.trim() === "") {
    alert("Por favor, ingresa un nombre válido.");
    return;
  }

  const listaAmigos = document.getElementById("listaAmigos");

  const nuevoAmigo = document.createElement("li");
  nuevoAmigo.textContent = nombreAmigo;
  listaAmigos.appendChild(nuevoAmigo);
  document.getElementById("amigo").value = "";

  document.getElementById("resultado").innerHTML = "";
}

function sortearAmigo() {
  const listaAmigos = document
    .getElementById("listaAmigos")
    .getElementsByTagName("li");
  if (listaAmigos.length === 0) {
    alert("No hay amigos en la lista para sortear.");
    return;
  }

  const indiceAleatorio = Math.floor(Math.random() * listaAmigos.length);
  const amigoSeleccionado = listaAmigos[indiceAleatorio].textContent;

  const resultado = document.getElementById("resultado");
  const resultadoAmigo = document.createElement("li");
  resultadoAmigo.textContent = `El amigo sorteado secreto es: ${amigoSeleccionado}`;
  resultado.appendChild(resultadoAmigo);
  document.getElementById("listaAmigos").innerHTML = "";
}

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

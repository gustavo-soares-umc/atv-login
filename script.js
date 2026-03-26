function enviar() {
  const usuario = document.getElementById("usuario").value;
  const senha = document.getElementById("senha").value;
  const resultado = document.getElementById("resultado");

  if (usuario == "admin" && senha == "1234") {
    resultado.innerText = "Login bem-sucedido";
    resultado.style.color = "green";
  } else {
    resultado.innerText = "Usuario ou senha invalido. ";
    resultado.style.color = "red";
  }
}

const btnLogin = document.getElementById("btnLogin");
const mensagem = document.getElementById("mensagem");

btnLogin.addEventListener("click", () => {
  const usuario = document.getElementById("usuario").value.trim();
  const senha = document.getElementById("senha").value.trim();

  if (usuario === "" || senha === "") {
    mensagem.style.color = "red";
    mensagem.textContent = "Preencha todos os campos!";
  } else if (usuario === "pedro" && senha === "1234") {
    mensagem.style.color = "green";
    mensagem.textContent = "Login realizado!";
  } else {
    mensagem.style.color = "red";
    mensagem.textContent = "Usuário ou senha inválidos!";
  }
});

function cadastrar() {
  let email = document.getElementById("email").value;
  let senha = document.getElementById("senha").value;
  let tipo = document.getElementById("tipo").value;

  if (!email || !senha) {
    alert("Preencha todos os campos");
    return;
  }

  let user = { email, senha, tipo, progresso: 0 };

  localStorage.setItem("user", JSON.stringify(user));
  alert("Cadastro realizado com sucesso!");
}

function login() {
  let email = document.getElementById("email").value;
  let senha = document.getElementById("senha").value;

  let user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    document.getElementById("msg").innerText = "Nenhum usuário cadastrado";
    return;
  }

  if (email === user.email && senha === user.senha) {
    if (user.tipo === "aluno") {
      window.location.href = "aluno.html";
    } else if (user.tipo === "professor") {
      window.location.href = "professor.html";
    } else {
      alert("Área do ADMIN");
    }
  } else {
    document.getElementById("msg").innerText = "Login inválido";
  }
}

if (window.location.pathname.includes("aluno.html")) {
  let user = JSON.parse(localStorage.getItem("user"));

  if (!user || user.tipo !== "aluno") {
    window.location.href = "index.html";
  } else {
    document.getElementById("userEmail").innerText = user.email;
    document.getElementById("progresso").innerText = user.progresso || 0;
  }
}

function salvarProgresso() {
  let valor = document.getElementById("progressoInput").value;

  let user = JSON.parse(localStorage.getItem("user"));
  user.progresso = valor;

  localStorage.setItem("user", JSON.stringify(user));

  document.getElementById("progresso").innerText = valor;
}

function salvarRedacao() {
  let texto = document.getElementById("redacao").value;

  localStorage.setItem("redacao", texto);

  document.getElementById("statusRedacao").innerText =
    "Redação enviada!";
}

if (window.location.pathname.includes("professor.html")) {
  let user = JSON.parse(localStorage.getItem("user"));

  if (!user || user.tipo !== "professor") {
    window.location.href = "index.html";
  }

  let redacao = localStorage.getItem("redacao");

  if (redacao) {
    document.getElementById("textoRedacao").innerText = redacao;
  }
}

function corrigirRedacao() {
  let nota = document.getElementById("nota").value;
  let feedback = document.getElementById("feedback").value;

  let correcao = { nota, feedback };

  localStorage.setItem("correcao", JSON.stringify(correcao));

  document.getElementById("statusCorrecao").innerText =
    "Correção salva!";
}

function logout() {
  window.location.href = "index.html";
}
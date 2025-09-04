const formCadastro = document.getElementById("formCadastro");

if (formCadastro) {
  formCadastro.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const login = document.getElementById("login").value;
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    try {
      const res = await fetch("http://localhost:3000/cadastro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nomecompleto: nome, login, email, senha })
      });

      const data = await res.json();

      if (res.status === 201) {
        alert("Cadastro realizado com sucesso!");
         localStorage.setItem("usuario_id", data.usuario.id);
         window.location.href = "tarefas.html";
      } else {
        alert("Erro ao cadastrar: " + data.mensagem);
      }

    } catch (erro) {
      alert("Erro na conexão com o servidor!");
      console.error(erro);
    }
  });
}

const formLogin = document.getElementById("formLogin");

if (formLogin) {
  formLogin.addEventListener("submit", async (e) => {
    e.preventDefault();

    const login = document.getElementById("loginInput").value;
    const senha = document.getElementById("senhaLogin").value;

    try {
      const res = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ login, senha })
      });

      const data = await res.json();

      if (res.status === 200) {
        alert("Login realizado com sucesso!");

        // 🔥 Guardando o usuário logado no localStorage
        localStorage.setItem("usuario_id", data.usuario.id);

        // redireciona para a tela de tarefas
        window.location.href = "tarefas.html";
      } else {
        alert("Erro ao logar: " + data.mensagem);
      }

    } catch (erro) {
      alert("Erro na conexão com o servidor!");
      console.error(erro);
    }
  });
}

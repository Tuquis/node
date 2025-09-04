// Pega o ID do usuário logado do localStorage
const usuario_id = localStorage.getItem("usuario_id");

// Se não estiver logado, redireciona para login
if (!usuario_id) {
  alert("Você precisa estar logado!");
  window.location.href = "login.html";
}

const formTarefa = document.getElementById("formTarefas");

// Adiciona nova tarefa
if (formTarefa) {
  formTarefa.addEventListener("submit", async (e) => {
    e.preventDefault(); 

    const nome_tarefa = document.getElementById("nomeTarefa").value;
    const descricao = document.getElementById("descricaoTarefa").value;
    const horario = document.getElementById("horarioTarefa").value;

    try {
      const res = await fetch(`http://localhost:3000/tarefas/${usuario_id}`, { 
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome_tarefa, descricao, horario })
      });

      const data = await res.json();

      if (res.status === 201) {
        alert("Tarefa adicionada com sucesso!");
        formTarefa.reset();
        exibirTarefas(); // atualiza lista
      } else {
        alert("Erro ao adicionar tarefa: " + data.mensagem);
      }

    } catch (erro) {
      console.error(erro);
      alert("Ocorreu um erro ao adicionar a tarefa");
    }
  });
}

// Função para exibir tarefas
async function exibirTarefas() {
  try {
    const res = await fetch(`http://localhost:3000/tarefas/${usuario_id}`);
    const data = await res.json();

    if (res.status === 200) {
      const lista = data.tarefas
        .map(t => `
          <li>
            ${t.nome_tarefa} - ${t.descricao} às ${t.horario} 
            <button onclick="editarTarefa(${t.id}, '${t.nome_tarefa}', '${t.descricao}', '${t.horario}')">Editar</button>
            <button onclick="removerTarefa(${t.id})">Remover</button>
          </li>
        `)
        .join("");

      document.getElementById("listaTarefas").innerHTML = `<ul>${lista}</ul>`;
    } else {
      alert("Erro ao buscar tarefas: " + data.mensagem);
    }
  } catch (erro) {
    console.error(erro);
    alert("Ocorreu um erro ao buscar tarefas");
  }
}

// Botão "Mostrar Tarefas"
document.getElementById("exibirTarefas")?.addEventListener("click", exibirTarefas);

// Remover tarefa
async function removerTarefa(id) {
  try {
    const res = await fetch(`http://localhost:3000/tarefas/${id}`, {
      method: "DELETE"
    });
    const data = await res.json();

    if (res.status === 200) {
      alert("Tarefa removida!");
      exibirTarefas(); // atualiza lista
    } else {
      alert("Erro ao remover tarefa: " + data.mensagem);
    }
  } catch (erro) {
    console.error(erro);
    alert("Erro ao remover tarefa");
  }
}

// Editar tarefa
async function editarTarefa(id, nome, descricao, horario) {
  const novoNome = prompt("Novo nome:", nome);
  const novaDescricao = prompt("Nova descrição:", descricao);
  const novoHorario = prompt("Novo horário:", horario);

  if (!novoNome || !novaDescricao || !novoHorario) return;

  try {
    const res = await fetch(`http://localhost:3000/tarefas/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome_tarefa: novoNome,
        descricao: novaDescricao,
        horario: novoHorario
      })
    });

    const data = await res.json();

    if (res.status === 200) {
      alert("Tarefa editada com sucesso!");
      exibirTarefas(); // atualiza lista
    } else {
      alert("Erro ao editar tarefa: " + data.mensagem);
    }
  } catch (erro) {
    console.error(erro);
    alert("Erro ao editar tarefa");
  }
}

const supabase = require("./supabase"); 
const express = require("express");
const cors = require("cors"); // <-- importando cors

const app = express();
app.use(cors()); // <-- habilitando CORS para todas as origens
app.use(express.json());

// Testa a conexão com o Supabase (opcional)
app.get("/teste", async (req, res) => {
  try {
    const { data, error } = await supabase.from("usuarios").select("*").limit(1);
    if (error) throw error;
    res.json({ mensagem: "Conexão OK!", data });
  } catch (err) {
    res.status(500).json({ mensagem: "Erro ao conectar com Supabase", error: err });
  }
});



const bcrypt = require("bcrypt");

app.post("/cadastro", async (req, res) => {
  const { nomecompleto, login, email, senha } = req.body;

  try {
    const saltRounds = 10;
    const senhaHash = await bcrypt.hash(senha, saltRounds);

    const { data, error } = await supabase
      .from("usuarios")
      .insert([{ nomecompleto, login, email, senha: senhaHash }])
      .select();

    if (error) {
      return res.status(500).json({ mensagem: "Erro ao cadastrar usuário", error });
    }

    res.status(201).json({ mensagem: "Cadastro realizado com sucesso!", usuario: data[0] });
  } catch (err) {
    res.status(500).json({ mensagem: "Erro interno no servidor", error: err });
  }
});


// Rota de login
app.post("/login", async (req, res) => {
  const { login, senha } = req.body;

  // Busca usuário pelo login
  const { data: usuario, error } = await supabase
    .from("usuarios")
    .select("*")
    .eq("login", login)
    .single();

  if (!usuario) {
    return res.status(400).json({ mensagem: "Login ou senha incorretos!" });
  }

  // Compara a senha digitada com o hash armazenado
  const senhaCorreta = await bcrypt.compare(senha, usuario.senha);

  if (!senhaCorreta) {
    return res.status(400).json({ mensagem: "Login ou senha incorretos!" });
  }

  res.status(200).json({ mensagem: "Login realizado com sucesso!", usuario });
});


// Aqui são os endpoints para gerenciar tarefas

app.post("/tarefas/:usuario_id", async (req, res) => {
  const { usuario_id } = req.params;
  const { nome_tarefa, descricao, horario } = req.body;

  const { data, error } = await supabase
    .from('tarefas')
    .insert([{ nome_tarefa, descricao, usuario_id, horario }])
    .select();

  if (error) {
    return res.status(500).json({ mensagem: "Erro ao adicionar tarefa", error });
  } else {
    res.status(201).json({
      mensagem: "Tarefa adicionada com sucesso!",
      tarefa: data[0]
    });
  }
});


app.get("/tarefas/:usuario_id", async (req, res) => {
  const { usuario_id } = req.params;

  const { data, error } = await supabase
    .from('tarefas')
    .select('*')
    .eq('usuario_id', usuario_id);

  if (error) {
    return res.status(500).json({ mensagem: "Erro ao buscar tarefas", error });
  } else {
    res.status(200).json({ tarefas: data });
  }
}); 

app.put("/tarefas/:id", async (req, res) => {
  const { id } = req.params;
  const { nome_tarefa, descricao, horario } = req.body;

  const { data, error } = await supabase
    .from('tarefas')
    .update({ nome_tarefa, descricao, horario })
    .eq('id', id)
    .select();

  if (error) {
    return res.status(500).json({ mensagem: "Erro ao atualizar tarefa", error });
  }

  res.status(200).json({ mensagem: "Tarefa atualizada com sucesso!", tarefa: data[0] });
});

app.delete("/tarefas/:id", async (req, res) => {
  const { id } = req.params;

  const { data, error } = await supabase
    .from("tarefas")
    .delete()
    .eq("id", id)
    .select(); // retorna os registros apagados

  if (error) {
    return res.status(500).json({ mensagem: "Erro ao deletar tarefa", error });
  }

  if (data.length === 0) {
    return res.status(404).json({ mensagem: "Tarefa não encontrada" });
  }

  res.status(200).json({ mensagem: "Tarefa deletada com sucesso!", tarefa: data[0] });
});


// Inicia o servidor
app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});

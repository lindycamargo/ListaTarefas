import { atualizarTarefas, listaTarefas } from "../script.js";

const BotaoEditar = (valor) => {
  const botaoEditar = document.createElement("button");
  botaoEditar.classList.add("edit-button");
  botaoEditar.innerText = "editar";

  botaoEditar.addEventListener("click", () =>
    editarTarefas(botaoEditar, valor),
  );

  return botaoEditar;
};

const editarTarefas = (botaoEditar, valor) => {
  const novaDescricao = prompt("Digite a nova tarefa:");

  if (!novaDescricao || !novaDescricao.trim()) {
    return;
  }

  //atualizar array
  const tarefaNoArray = listaTarefas.find(t => t.id === valor.id);
  tarefaNoArray.descricao = novaDescricao.trim();

  //mantem o objeto local sincronizado
  valor.descricao = novaDescricao.trim();

  //atualizar o texto na tela
  const texto = botaoEditar.parentElement.querySaelector(".content");
  texto.innerText = novaDescricao.trim();

  atualizarTarefas();
};

export default BotaoEditar;
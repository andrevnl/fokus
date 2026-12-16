// encontrar o botão adicionar tarefa

const btnAdicionarTarefa = document.querySelector(".app__button--add-task");
const formAdicionarTarefa = document.querySelector(".app__form-add-task");
const textarea = document.querySelector(".app__form-textarea");
const ulTarefas = document.querySelector(".app__section-task-list");
const btnCancelarTarefa = document.querySelector(
  ".app__form-footer__button--cancel",
);
const paragrafoDescricaoTarefa = document.querySelector(
  ".app__section-active-task-description",
);
const btnRemoverConcluidas = document.querySelector("#btn-remover-concluidas");
const btnRemoverTodas = document.querySelector("#btn-remover-todas");

let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
let tarefaSelecionada = null;
let liTarefaSelecionada = null;

function atualizarTarefas() {
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function criarElementoTarefa(tarefa) {
  const li = document.createElement("li");
  li.classList.add("app__section-task-list-item");

  const svg = document.createElement("svg");
  svg.innerHTML = `
        <svg class="app__section-task-icon-status" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="12" fill="#FFF"></circle>
            <path d="M9 16.1719L19.5938 5.57812L21 6.98438L9 18.9844L3.42188 13.4062L4.82812 12L9 16.1719Z" fill="#01080E"></path>
        </svg>`;

  const paragrafo = document.createElement("p");
  paragrafo.textContent = tarefa.descricao;
  paragrafo.classList.add("app__section-task-list-item-description");

  const botao = document.createElement("button");
  botao.classList.add("app_button-edit");

  botao.onclick = () => {
    const novaDescricao = prompt(
      "Digite a nova descrição da tarefa:",
      tarefa.descricao,
    );
    if (novaDescricao !== null && novaDescricao.trim() !== "") {
      tarefa.descricao = novaDescricao;
      paragrafo.textContent = novaDescricao;
      atualizarTarefas();
    }
  };

  const imagemBotao = document.createElement("img");

  imagemBotao.src = "./imagens/edit.png";
  botao.appendChild(imagemBotao);

  li.appendChild(svg);
  li.appendChild(paragrafo);
  li.appendChild(botao);

  if (tarefa.completa) {
    li.classList.add("app__section-task-list-item-complete");
    botao.setAttribute("disabled", "true");
  } else {
    li.onclick = () => {
      document
        .querySelectorAll(".app__section-task-list-item-active")
        .forEach((elemento) => {
          elemento.classList.remove("app__section-task-list-item-active");
        });

      if (tarefaSelecionada === tarefa) {
        paragrafoDescricaoTarefa.textContent = "";
        tarefaSelecionada = null;
        liTarefaSelecionada = null;
        return;
      }
      tarefaSelecionada = tarefa;
      liTarefaSelecionada = li;
      paragrafoDescricaoTarefa.textContent = tarefa.descricao;
      document
        .querySelectorAll(".app__section-task-list-item-active")
        .forEach((elemento) => {
          elemento.classList.remove("app__section-task-list-item-active");
        });
      li.classList.add("app__section-task-list-item-active");
    };
  }

  return li;
}

btnAdicionarTarefa.addEventListener("click", () => {
  formAdicionarTarefa.classList.toggle("hidden");
});

btnCancelarTarefa.addEventListener("click", () => {
  formAdicionarTarefa.classList.add("hidden");
  textarea.value = "";
});

formAdicionarTarefa.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const descricaoTarefa = textarea.value;
  const tarefa = {
    descricao: descricaoTarefa,
  };
  tarefas.push(tarefa);

  const elementoTarefa = criarElementoTarefa(tarefa);
  ulTarefas.appendChild(elementoTarefa);
  textarea.value = "";
  formAdicionarTarefa.classList.add("hidden");

  atualizarTarefas();
});

tarefas.forEach((tarefa) => {
  const elementoTarefa = criarElementoTarefa(tarefa);
  ulTarefas.appendChild(elementoTarefa);
});

document.addEventListener("focoFinalizado", () => {
  if (tarefaSelecionada && liTarefaSelecionada) {
    liTarefaSelecionada.classList.remove("app__section-task-list-item-active");
    liTarefaSelecionada.classList.add("app__section-task-list-item-complete");
    liTarefaSelecionada
      .querySelector("button")
      .setAttribute("disabled", "true");
    tarefaSelecionada.completa = true;
    atualizarTarefas();
    tarefaSelecionada = null;
    liTarefaSelecionada = null;
    paragrafoDescricaoTarefa.textContent = "";
  }
});

const removerTarefas = (somenteCompletas) => {
  const selector = somenteCompletas
    ? ".app__section-task-list-item-complete"
    : ".app__section-task-list-item";
  const tarefasCriadas = document.querySelectorAll(selector);

  if (tarefasCriadas.length === 0) {
    alert("Não há tarefas para remover.");
    return;
  }

  const confirmacao = confirm(
    `Tem certeza que deseja remover ${tarefasCriadas.length} tarefa(s)?`,
  );
  if (confirmacao) {
    tarefasCriadas.forEach((tarefa) => {
      tarefa.remove();
    });
    tarefas = somenteCompletas
      ? tarefas.filter((tarefa) => !tarefa.completa)
      : [];
    atualizarTarefas();
  }
};

btnRemoverConcluidas.onclick = () => {
  removerTarefas(true);
};

btnRemoverTodas.onclick = () => {
  removerTarefas(false);
};

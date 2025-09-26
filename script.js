let tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];
let acao = null;
let indice = null;

function mostrarTarefas() {
    const corpo = document.querySelector('#tabelaTarefas tbody');
    corpo.innerHTML = '';
    const filtro = document.querySelector('#filtroStatus').value;

    tarefas.forEach((t, i) => {
        if (filtro !== 'todas' && t.status !== filtro) return;

        const linha = document.createElement('tr');
        linha.className = t.status;
        linha.innerHTML = `
      <td>${t.titulo}</td>
      <td>${t.descricao}</td>
      <td>${t.criadaEm}</td>
      <td>${t.status}</td>
      <td>
        <button onclick="abrirModal('concluir',${i})">Concluir</button>
        <button onclick="abrirModal('excluir',${i})">Excluir</button>
      </td>`;
        corpo.appendChild(linha);
    });
}

// salvar no LocalStorage
function salvar() {
    localStorage.setItem('tarefas', JSON.stringify(tarefas));
}

document.querySelector('#btnSalvarTarefa').onclick = () => {
    const titulo = document.querySelector('#tituloTarefa').value;
    const descricao = document.querySelector('#descricaoTarefa').value;

    if (titulo && descricao) {
        tarefas.push({
            titulo,
            descricao,
            criadaEm: new Date().toLocaleString('pt-BR'),
            status: 'pendente'
        });
        salvar();
        mostrarTarefas();
        fechar('#modalNovaTarefa');
        document.querySelector('#tituloTarefa').value = '';
        document.querySelector('#descricaoTarefa').value = '';
    }
};

function abrirModal(tipo, i) {
    acao = tipo;
    indice = i;
    document.querySelector('#mensagemConfirmacao').textContent =
        tipo === 'excluir' ? 'Deseja realmente excluir esta tarefa?' : 'Deseja realmente concluir esta tarefa?';
    abrir('#modalConfirmacao');
}

document.querySelector('#btnConfirmar').onclick = () => {
    if (acao === 'excluir') tarefas.splice(indice, 1);
    if (acao === 'concluir') tarefas[indice].status = 'concluida';
    salvar();
    mostrarTarefas();
    fechar('#modalConfirmacao');
};
document.querySelector('#btnCancelar').onclick = () => fechar('#modalConfirmacao');

function abrir(id) { document.querySelector(id).style.display = 'flex'; }
function fechar(id) { document.querySelector(id).style.display = 'none'; }

document.querySelector('#btnNovaTarefa').onclick = () => abrir('#modalNovaTarefa');
document.querySelector('#btnFecharModal').onclick = () => fechar('#modalNovaTarefa');

// relogio
setInterval(() => {
    document.querySelector('#relogio').textContent = new Date().toLocaleTimeString('pt-BR');
}, 1000);

// filtro
document.querySelector('#filtroStatus').onchange = mostrarTarefas;

mostrarTarefas();
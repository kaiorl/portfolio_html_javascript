const login = document.getElementById('login');
const app = document.getElementById('app');
const inicio = document.getElementById('inicio');
const paginaBimestre = document.getElementById('paginaBimestre');
const formAtividade = document.getElementById('formAtividade');
const lista = document.getElementById('listaAtividades');
let bimestreAtual = 1;
let idEditando = null;

function carregarDados() {
  return JSON.parse(localStorage.getItem('meuPortfolio') || '{"1":[],"2":[],"3":[],"4":[]}');
}
function guardarDados(dados) {
  localStorage.setItem('meuPortfolio', JSON.stringify(dados));
}
document.getElementById('formLogin').addEventListener('submit', function(e) {
  e.preventDefault();
  const usuario = document.getElementById('usuario').value.trim();
  const senha = document.getElementById('senha').value;
  if (usuario === 'aluno' && senha === '123456') {
    login.hidden = true;
    app.hidden = false;
  } else {
    alert('Usuário ou senha incorretos. Use aluno / 123456.');
  }
});
document.getElementById('sair').addEventListener('click', () => {
  app.hidden = true;
  login.hidden = false;
  document.getElementById('formLogin').reset();
});
document.querySelectorAll('[data-bimestre]').forEach(botao => {
  botao.addEventListener('click', () => abrirBimestre(Number(botao.dataset.bimestre)));
});
function abrirBimestre(numero) {
  bimestreAtual = numero;
  inicio.hidden = true;
  paginaBimestre.hidden = false;
  document.getElementById('tituloBimestre').textContent = 'Bimestre ' + numero;
  limparFormulario();
  mostrarAtividades();
}
document.getElementById('voltar').addEventListener('click', () => {
  paginaBimestre.hidden = true;
  inicio.hidden = false;
});
function limparFormulario() {
  formAtividade.reset();
  idEditando = null;
  document.getElementById('tituloFormulario').textContent = 'Adicionar atividade';
  document.getElementById('cancelarEdicao').hidden = true;
}
document.getElementById('cancelarEdicao').addEventListener('click', limparFormulario);
formAtividade.addEventListener('submit', e => {
  e.preventDefault();
  const dados = carregarDados();
  const atividade = {
    id: idEditando || Date.now(),
    titulo: document.getElementById('tituloAtividade').value.trim(),
    descricao: document.getElementById('descricaoAtividade').value.trim()
  };
  if (!atividade.titulo || !atividade.descricao) return;
  if (idEditando) {
    dados[bimestreAtual] = dados[bimestreAtual].map(item => item.id === idEditando ? atividade : item);
  } else {
    dados[bimestreAtual].push(atividade);
  }
  guardarDados(dados);
  limparFormulario();
  mostrarAtividades();
});
function mostrarAtividades() {
  const dados = carregarDados();
  lista.innerHTML = '';
  const atividades = dados[bimestreAtual] || [];
  if (atividades.length === 0) {
    lista.innerHTML = '<p>Ainda não tem nenhuma atividade cadastrada.</p>';
    return;
  }
  atividades.forEach(item => {
    const card = document.createElement('article');
    card.className = 'atividade';
    const titulo = document.createElement('h4');
    titulo.textContent = item.titulo;
    const descricao = document.createElement('p');
    descricao.textContent = item.descricao;
    const acoes = document.createElement('div');
    acoes.className = 'acoes';
    const editar = document.createElement('button');
    editar.textContent = 'Editar';
    editar.addEventListener('click', () => {
      idEditando = item.id;
      document.getElementById('tituloAtividade').value = item.titulo;
      document.getElementById('descricaoAtividade').value = item.descricao;
      document.getElementById('tituloFormulario').textContent = 'Editar atividade';
      document.getElementById('cancelarEdicao').hidden = false;
      window.scrollTo({top: 0, behavior: 'smooth'});
    });
    const excluir = document.createElement('button');
    excluir.textContent = 'Excluir';
    excluir.className = 'botao-claro';
    excluir.addEventListener('click', () => {
      if (confirm('Tem certeza que deseja excluir esta atividade?')) {
        const atualizado = carregarDados();
        atualizado[bimestreAtual] = atualizado[bimestreAtual].filter(a => a.id !== item.id);
        guardarDados(atualizado);
        mostrarAtividades();
      }
    });
    acoes.append(editar, excluir);
    card.append(titulo, descricao, acoes);
    lista.appendChild(card);
  });
}

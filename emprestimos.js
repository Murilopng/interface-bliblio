const API_URL = 'https://localhost:3306/api/emprestimos';

async function carregarEmprestimos() {
  const resposta = await fetch(API_URL);
  const emprestimos = await resposta.json();

  const lista = document.getElementById('lista-emprestimos');
  lista.innerHTML = '';

  emprestimos.forEach(e => {
    const livroInfo = e.livro
      ? `Livro: [${e.livro.id}] ${e.livro.titulo}`
      : 'Livro não informado';

    const pessoaInfo = e.pessoa
      ? `Pessoa: [${e.pessoa.id}] ${e.pessoa.nome}`
      : 'Pessoa não informada';

    const item = document.createElement('li');
    item.textContent = `ID Empréstimo: ${e.id} | ${livroInfo} | ${pessoaInfo}`;
    lista.appendChild(item);
  });
}




async function criarEmprestimo(event) {
  event.preventDefault();

  const livroId = document.getElementById('livro-id').value;
  const usuario = document.getElementById('pessoa').value;

  const dto = {
    livroId: parseInt(livroId),
    usuarioNome: usuario
  };

  const resposta = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dto)
  });

  if (resposta.ok) {
    alert('Empréstimo criado com sucesso!');
    carregarEmprestimos();
  } else {
    alert('Erro ao criar empréstimo.');
  }
}
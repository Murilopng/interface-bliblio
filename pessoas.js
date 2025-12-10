const API_URL = 'https://localhost:7250/api/pessoas';

async function carregarPessoas() {
  const resposta = await fetch(API_URL);
  const pessoas = await resposta.json();

  const lista = document.getElementById('lista-pessoas');
  lista.innerHTML = '';

  pessoas.forEach(p => {
    const item = document.createElement('li');
    item.textContent = `ID: ${p.id} | Nome: ${p.nome} | Email: ${p.email}`;
    lista.appendChild(item);
  });
}

async function criarPessoa(event) {
  event.preventDefault();

  const nome = document.getElementById('nome').value;
  const email = document.getElementById('email').value;

  const dto = { nome, email };

  const resposta = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dto)
  });

  if (resposta.ok) {
    alert('Pessoa criada com sucesso!');
    carregarPessoas();
  } else {
    alert('Erro ao criar pessoa.');
  }
}
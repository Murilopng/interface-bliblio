const API_URL = 'https://localhost:7250/api/Livros';

async function carregarLivros() {
  const resposta = await fetch(API_URL);
  const livros = await resposta.json();

  const lista = document.getElementById('lista-livros');
  lista.innerHTML = '';

  livros.forEach(l => {
    const item = document.createElement('li');
    item.textContent = `ID: ${l.id} | Título: ${l.titulo} | Autor: ${l.autor}`;
    lista.appendChild(item);
  });
}

async function criarLivro(event) {
  event.preventDefault();

  const titulo = document.getElementById('titulo').value;
  const autor = document.getElementById('autor').value;

  const dto = { titulo, autor };

  const resposta = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dto)
  });

  if (resposta.ok) {
    alert('Livro cadastrado com sucesso!');
    carregarLivros();
  } else {
    alert('Erro ao cadastrar livro.');
  }
}
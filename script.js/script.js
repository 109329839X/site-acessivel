const btnAcessibilidade = document.getElementById('acessibilidade');
const opcoes = document.getElementById('opcoes-acessibilidade');

const btnContraste = document.getElementById('alto-contraste');
const btnAumentar = document.getElementById('aumentar-fonte');
const btnDiminuir = document.getElementById('diminuir-fonte');

btnAcessibilidade.addEventListener('click', () => {
  opcoes.classList.toggle('hidden');
});

// Mostrar opções ao passar o mouse
btnAcessibilidade.addEventListener('mouseover', () => {
  opcoes.classList.remove('hidden');
});
btnAcessibilidade.addEventListener('mouseout', () => {
  opcoes.classList.add('hidden');
});

// Alternar alto contraste
btnContraste.addEventListener('click', () => {
  document.body.classList.toggle('contraste');
});

// Aumentar fonte
btnAumentar.addEventListener('click', () => {
  document.body.classList.add('fonte-grande');
});

// Diminuir fonte
btnDiminuir.addEventListener('click', () => {
  document.body.classList.remove('fonte-grande');
});

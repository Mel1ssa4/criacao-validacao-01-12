async function create(data) {
    const RESPONSE = await fetch("http://localhost:3000/usuarios",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)

        });
    return RESPONSE
}
const formulario = document.getElementById('meuFormulario');

formulario.addEventListener('submit', function(evento) {
  evento.preventDefault();


  const inputNome = document.getElementById('nome');
  const inputEmail = document.getElementById('email');
  const inputSenha = document.getElementById('senha');

  limparErros([inputNome, inputEmail, inputSenha]);

  let formularioValido = true;

  
  if (inputNome.value.trim() === '') {
    mostrarErro(inputNome, 'erro-nome', 'O envio não pode ser em branco.');
    formularioValido = false;
  }

  
  const emailValor = inputEmail.value.trim();
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (emailValor === '') {
    mostrarErro(inputEmail, 'erro-email', 'O envio não pode ser em branco.');
    formularioValido = false;
  } else if (!regexEmail.test(emailValor)) {
    mostrarErro(inputEmail, 'erro-email', 'O e-mail é inválido.');
    formularioValido = false;
  }

  const senhaValor = inputSenha.value;

  if (senhaValor.trim() === '') {
    mostrarErro(inputSenha, 'erro-senha', 'O envio não pode ser em branco.');
    formularioValido = false;
  } else if (senhaValor.length > 8) {
    mostrarErro(inputSenha, 'erro-senha', 'Senha muito extensa.');
    formularioValido = false;
  }

  
  if (formularioValido) {
    alert('Formulário enviado com sucesso!');
    formulario.reset(); 
  }
});

function mostrarErro(inputElement, spanId, mensagem) {
  inputElement.classList.add('input-erro');
  document.getElementById(spanId).textContent = mensagem;
}

function limparErros(inputs) {
  inputs.forEach(input => {
    input.classList.remove('input-erro');
  });
  
  const spansErro = document.querySelectorAll('.mensagem-erro');
  spansErro.forEach(span => {
    span.textContent = '';
  });
}

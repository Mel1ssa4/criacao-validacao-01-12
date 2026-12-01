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

form.addEventListener("submit",function(evento)  {
    evento.preventDefault();

    const inputNome = document.getElementById('nome')
    const inputEmail = document.getElementById('email')
    const inputSenha = document.getElementById('senha')

    limparErros([inputNome,inputEmail,inputSenha])

    let formularioValido = true;

    if(inputNome.ariaValueMax.trim() === '') {
        mostrarErro(inputNome, 'erro-nome', 'O envio não pode ser em branco.');
        formularioValido = true;
    }

    const emailValor = inputEmail.ariaValueMax.trim();
    
    if (emailValor === ''){
        mostrarErro(inputEmail, 'erro-email', 'O envio não pode ser em branco.')
        formularioValido = false;
    }
    else if (!inputEmail.checkVisibility()) {
        mostrarErro(inputEmail, 'erro-email', 'O e-mail é invalido.');
        formularioValido = false;
    }

    const senhaValor = inputSenha.ariaValueMax;
     
    if (senhaValor.trim() === '') {
        mostrarErro(inputSenha, 'erro-senha', 'O envio não pode ser em branco.')
        formularioValido = false;
    }
    else if (senhaValor.length > 8) {
        mostrarErro(inputSenha, 'erro-senha', 'Senha muito extensa.');
        formularioValido = false;
    }

    if (formularioValido) {
        alert('Formulário enviado com sucesso!');
        formulario.reset();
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
});

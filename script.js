
    let form = document.getElementById('formContato');

    form.addEventListener('submit', function(event) {
        event.preventDefault();
        
    

        let nome = document.getElementById('nome').value;
        let email = document.getElementById('email').value;
        let mensagem = document.getElementById('mensagem').value;

        alert(`Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`);

        window.location.href = `mailto:diranfilho9@gmail.com?subject=Mensagem de ${nome}&body=${mensagem}%0A%0ADe: ${email}`;

        form.reset();
});
document.getElementById("form-contato").addEventListener("submit", function(event) {
    event.preventDefault(); // Impede o FormSubmit de abrir uma nova página
    
    var form = event.target;
    var data = new FormData(form);
    
    // Troca o texto do botão para mostrar que está carregando
    var btn = form.querySelector("button[type='submit']");
    var textoOriginal = btn.innerHTML;
    btn.innerHTML = "Enviando...";
    
    fetch(form.action, {
        method: form.method,
        body: data,
        headers: {
            'Accept': 'application/json'
        }
    }).then(response => {
        btn.innerHTML = textoOriginal; // Volta o texto do botão
        if (response.ok) {
            alert("Mensagem entregue com sucesso! Entraremos em contato em breve.");
            form.reset(); // Limpa os campos preenchidos
            window.location.href = "#home"; // Rola a página de volta para o topo
        } else {
            alert("Ocorreu um erro ao enviar. Tente novamente mais tarde.");
        }
    }).catch(error => {
        btn.innerHTML = textoOriginal;
        alert("Erro de conexão. Verifique sua internet e tente novamente.");
    });
});
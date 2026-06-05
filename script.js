function ativarLembrete() {
    mostrarMensagem("Lembrete ativado com sucesso!");
}

function enviarDenuncia() {
    mostrarMensagem("Denúncia enviada com sucesso!");
}

function mostrarMensagem(texto) {

    const alerta = document.getElementById("alerta");

    alerta.innerText = texto;
    alerta.style.display = "block";

    setTimeout(() => {
        alerta.style.display = "none";
    }, 3000);
}
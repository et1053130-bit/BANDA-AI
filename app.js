 
/* =================================
   BANDA-AI - Aplicação principal
   ================================= */

document.addEventListener("DOMContentLoaded", () => {

  const menuBtn = document.getElementById("menuBtn");
  const nav = document.getElementById("nav");

  // Menu de navegação
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      nav.classList.toggle("active");
    });
  }

  // Navegação entre secções
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", () => {
      if (nav) nav.classList.remove("active");
    });
  });

  // Sistema de notificações
  function notificar(mensagem) {
    let toast = document.getElementById("bandaToast");

    if (!toast) {
      toast = document.createElement("div");
      toast.id = "bandaToast";
      toast.style.cssText = `
        position:fixed;
        bottom:25px;
        left:50%;
        transform:translateX(-50%);
        background:#101827;
        color:white;
        padding:14px 22px;
        border-radius:12px;
        z-index:99999;
        box-shadow:0 5px 20px #0005;
        font-size:14px;
        max-width:85%;
        text-align:center;
      `;
      document.body.appendChild(toast);
    }

    toast.textContent = mensagem;
    toast.style.display = "block";

    clearTimeout(window.bandaToastTimer);

    window.bandaToastTimer = setTimeout(() => {
      toast.style.display = "none";
    }, 3000);
  }

  // Botões da plataforma
  document.addEventListener("click", event => {

    const botao = event.target.closest("button");

    if (!botao) return;

    const texto = botao.textContent.trim().toLowerCase();

    if (
      texto.includes("comprar") ||
      texto.includes("adquirir")
    ) {
      notificar("Loja BANDA-AI: sistema de compras em preparação.");
    }

    else if (
      texto.includes("inscrever") ||
      texto.includes("matricular")
    ) {
      notificar("Academia BANDA-AI: inscrição em preparação.");
    }

    else if (
      texto.includes("vender") ||
      texto.includes("publicar")
    ) {
      notificar("Área de vendedores em preparação.");
    }

    else if (
      texto.includes("sacar") ||
      texto.includes("levantar")
    ) {
      notificar("Carteira: configure os dados de pagamento.");
    }

  });

  // Assistente de Inteligência Artificial
  const assistente = document.querySelector(
    "#assistente"
  );

  if (assistente) {

    const formulario = assistente.querySelector("form");

    if (formulario) {
      formulario.addEventListener("submit", event => {
        event.preventDefault();

        const campo = formulario.querySelector(
          'input, textarea'
        );

        if (!campo || !campo.value.trim()) {
          notificar("Escreve uma pergunta primeiro.");
          return;
        }

        const pergunta = campo.value.trim();

        notificar(
          "A tua pergunta foi recebida. A IA precisa de uma ligação a um serviço para responder."
        );

        campo.value = "";

        console.log("Pergunta BANDA-AI:", pergunta);
      });
    }
  }

  // Formulários
  document.querySelectorAll("form").forEach(form => {

    if (form.closest("#assistente")) return;

    form.addEventListener("submit", event => {
      event.preventDefault();

      notificar(
        "Formulário recebido! O sistema de processamento será configurado."
      );
    });

  });

  // Efeito de carregamento
  document.body.classList.add("banda-ready");

  console.log("BANDA-AI carregada com sucesso!");

});

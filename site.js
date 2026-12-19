// Comportamento do site VELTON. Os textos e contactos mudam-se em dados.js, não aqui.
(function () {
  "use strict";
  var SITE = window.SITE || { contactos: {}, redes: {}, viaturas: [] };
  var C = SITE.contactos || {};
  var R = SITE.redes || {};

  // Elementos de texto seguros (nunca inserir texto de dados.js como HTML)
  function el(tag, classe, texto) {
    var e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texto !== undefined && texto !== null && texto !== "") e.textContent = texto;
    return e;
  }
  // Só aceita endereços https:// (para as redes sociais)
  function ligacaoSegura(url) { return /^https:\/\//i.test(url || ""); }

  // Interruptores definidos em dados.js
  if ((SITE.servicos || {}).transporte === false) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-servico="transporte"]'), function (e) { e.hidden = true; });
    // Textos alternativos sem o transporte (nos <meta> mudam o atributo content; no resto, o texto)
    Array.prototype.forEach.call(document.querySelectorAll("[data-sem-transporte]"), function (e) {
      var alt = e.getAttribute("data-sem-transporte");
      if (e.tagName === "META") e.setAttribute("content", alt); else e.textContent = alt;
    });
  }
  if (SITE.mostrarFotos === false) document.documentElement.classList.add("sem-fotos");

  // Ano no rodapé
  var ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();

  // Candidatura de motoristas
  var candidatar = document.getElementById("candidatar");
  if (candidatar && SITE.candidaturaUrl) {
    candidatar.href = SITE.candidaturaUrl;
    candidatar.target = "_blank";
    candidatar.rel = "noopener";
  }

  // Carros à venda
  var lista = document.getElementById("lista-viaturas");
  var ICONE_CARRO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>';
  function viaturaCartao(v) {
    var cartao = el("article", "viatura");
    var imagem = el("div", "viatura-imagem");
    if (v.foto) {
      var img = el("img");
      img.src = v.foto;
      img.alt = v.modelo || "Carro";
      img.loading = "lazy";
      imagem.appendChild(img);
    } else {
      imagem.innerHTML = ICONE_CARRO; // ícone fixo, escrito aqui
    }
    var corpo = el("div", "viatura-corpo");
    corpo.appendChild(el("h3", "", v.modelo || "Carro"));
    var etiquetas = el("ul", "etiquetas");
    [v.ano && String(v.ano), v.km && String(v.km) + (/km/i.test(String(v.km)) ? "" : " km"), v.combustivel].forEach(function (t) {
      if (t) etiquetas.appendChild(el("li", "", t));
    });
    if (etiquetas.children.length) corpo.appendChild(etiquetas);
    if (v.detalhes) corpo.appendChild(el("p", "suave", v.detalhes));
    if (v.preco) corpo.appendChild(el("p", "preco", v.preco));
    var botao = el("a", "btn btn-contorno", "Pedir informações");
    botao.href = "#contacto";
    botao.addEventListener("click", function () {
      var msg = document.getElementById("c-mensagem");
      if (msg) msg.value = "Tenho interesse no carro: " + (v.modelo || "") + (v.ano ? " (" + v.ano + ")" : "") + ".";
    });
    corpo.appendChild(botao);
    cartao.appendChild(imagem);
    cartao.appendChild(corpo);
    return cartao;
  }
  if (lista) {
    var viaturas = SITE.viaturas || [];
    if (!viaturas.length) {
      var vazio = el("p", "vazio", "Os primeiros carros serão publicados aqui, com fotografia real e os dados à vista. Entretanto, diga-nos o que procura. ");
      var lig = el("a", "", "Peça uma proposta.");
      lig.href = "#importacao";
      vazio.appendChild(lig);
      lista.appendChild(vazio);
    } else {
      viaturas.forEach(function (v) { lista.appendChild(viaturaCartao(v)); });
    }
  }

  // Acessórios para elétricos (wallbox, cabos, tapetes…). A secção só aparece quando há produtos em dados.js.
  var blocoProdutos = document.getElementById("acessorios");
  var listaProdutos = document.getElementById("lista-produtos");
  var ICONE_PRODUTO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 2v5M15 2v5"/><path d="M6 7h12v3a6 6 0 0 1-12 0V7z"/><path d="M12 16v6"/></svg>';
  function produtoCartao(p) {
    var cartao = el("article", "viatura produto");
    var imagem = el("div", "viatura-imagem");
    if (p.foto) {
      var img = el("img");
      img.src = p.foto;
      img.alt = p.nome || "Produto";
      img.loading = "lazy";
      imagem.appendChild(img);
    } else {
      imagem.innerHTML = ICONE_PRODUTO; // ícone fixo, escrito aqui
    }
    var corpo = el("div", "viatura-corpo");
    corpo.appendChild(el("h3", "", p.nome || "Produto"));
    var etiquetas = el("ul", "etiquetas");
    [p.categoria, p.disponibilidade, p.entrega && "Entrega: " + p.entrega, p.garantia && "Garantia: " + p.garantia].forEach(function (t) {
      if (t) etiquetas.appendChild(el("li", "", t));
    });
    if (etiquetas.children.length) corpo.appendChild(etiquetas);
    if (p.detalhes) corpo.appendChild(el("p", "suave", p.detalhes));
    if (p.preco) corpo.appendChild(el("p", "preco", p.preco));
    var botao = el("a", "btn btn-contorno", "Encomendar");
    botao.href = "#contacto";
    botao.addEventListener("click", function () {
      var msg = document.getElementById("c-mensagem");
      if (msg) msg.value = "Quero encomendar: " + (p.nome || "") + (p.preco ? " (" + p.preco + ")" : "") + ".";
    });
    corpo.appendChild(botao);
    cartao.appendChild(imagem);
    cartao.appendChild(corpo);
    return cartao;
  }
  var produtos = SITE.produtos || [];
  if (blocoProdutos && listaProdutos && produtos.length) {
    produtos.forEach(function (p) { listaProdutos.appendChild(produtoCartao(p)); });
    blocoProdutos.hidden = false;
  }

  // Wallbox em casa: o botão abre o WhatsApp com uma mensagem pronta (sem WhatsApp, fica a ligação para o contacto).
  var botaoWallbox = document.getElementById("wallbox-botao");
  if (botaoWallbox && C.whatsapp) {
    botaoWallbox.href = "https://wa.me/" + C.whatsapp.replace(/\D/g, "") + "?text=" + encodeURIComponent("Olá! Quero saber mais sobre a instalação de uma wallbox em casa.");
    botaoWallbox.target = "_blank";
    botaoWallbox.rel = "noopener";
    botaoWallbox.textContent = "Falar por WhatsApp";
  }

  // Contactos (só mostra os que estão preenchidos)
  var contactos = document.getElementById("lista-contactos");
  if (contactos) {
    var linhas = [];
    if (C.email) { var a1 = el("a", "", C.email); a1.href = "mailto:" + C.email; linhas.push(a1); }
    if (C.telefone) { var a2 = el("a", "", C.telefone); a2.href = "tel:" + C.telefone.replace(/[^\d+]/g, ""); linhas.push(a2); }
    if (C.whatsapp) { var a3 = el("a", "", "WhatsApp"); a3.href = "https://wa.me/" + C.whatsapp.replace(/\D/g, ""); a3.target = "_blank"; a3.rel = "noopener"; linhas.push(a3); }
    if (C.morada) linhas.push(el("span", "", C.morada));
    if (!linhas.length) linhas.push(el("span", "suave", "Contactos em breve."));
    linhas.forEach(function (l) { var li = el("li"); li.appendChild(l); contactos.appendChild(li); });
  }

  // Redes sociais no rodapé (só com endereço https completo)
  var redes = document.getElementById("rodape-redes");
  if (redes) {
    var partes = [];
    if (ligacaoSegura(R.instagram)) partes.push(["Instagram", R.instagram]);
    if (ligacaoSegura(R.facebook)) partes.push(["Facebook", R.facebook]);
    partes.forEach(function (p, i) {
      if (i) redes.appendChild(document.createTextNode(" · "));
      var a = el("a", "", p[0]);
      a.href = p[1]; a.target = "_blank"; a.rel = "noopener";
      redes.appendChild(a);
    });
    if (partes.length) redes.hidden = false;
  }

  // Nome da empresa (+ NIF e sede) no rodapé e na política de privacidade
  var nomeEmpresa = (SITE.empresa || "Fenómeno Rítmico, Unipessoal, Lda.");
  var empresa = document.getElementById("rodape-empresa");
  if (empresa) empresa.textContent = nomeEmpresa + (C.nif ? " · NIF " + C.nif : "");
  var sede = document.getElementById("rodape-sede");
  if (sede && C.morada) { sede.textContent = "Sede: " + C.morada; sede.hidden = false; }
  // Sem morada em dados.js, esconde também a frase da sede na política de privacidade.
  Array.prototype.forEach.call(document.querySelectorAll("[data-morada]"), function (e) { if (!C.morada) e.hidden = true; });
  Array.prototype.forEach.call(document.querySelectorAll("[data-preencher]"), function (e) {
    var campo = e.getAttribute("data-preencher");
    if (campo === "empresa") e.textContent = nomeEmpresa;
    if (campo === "nif") e.textContent = C.nif ? "NIF " + C.nif : "NIF a indicar";
    if (campo === "email") e.textContent = C.email || (C.telefone ? "telefone " + C.telefone : "o contacto indicado na página do site");
    if (campo === "morada") e.textContent = C.morada || "morada a indicar";
  });

  // Formulários: só mostra os botões dos canais que estão disponíveis (email e/ou WhatsApp).
  // Se só houver um canal, esse botão passa a ser o principal.
  var temEmail = !!C.email, temWhats = !!C.whatsapp;
  Array.prototype.forEach.call(document.querySelectorAll('[data-canal="email"]'), function (b) { if (!temEmail) b.hidden = true; });
  Array.prototype.forEach.call(document.querySelectorAll('[data-canal="whatsapp"]'), function (b) {
    if (!temWhats) b.hidden = true;
    else if (!temEmail) b.classList.remove("btn-contorno");
  });

  // Formulários de pedido: montam a mensagem e abrem o email ou o WhatsApp.
  // O título vem de data-titulo no <form>; cada linha da mensagem usa o texto da etiqueta (<label>) do campo.
  function ligarFormulario(form) {
    var estado = form.querySelector(".estado");
    var titulo = form.getAttribute("data-titulo") || "Pedido";
    function rotulo(campo) {
      var l = form.querySelector('label[for="' + campo.id + '"]');
      return (l ? l.textContent : campo.name).replace(/\s*\(opcional\)\s*$/i, "").trim();
    }
    function mensagem() {
      var linhas = [titulo];
      Array.prototype.forEach.call(form.elements, function (campo) {
        if (!campo.name || campo.type === "button") return;
        var v = (campo.value || "").trim();
        if (v) linhas.push(rotulo(campo) + ": " + v);
      });
      return linhas.join("\n");
    }
    function dizer(texto, erro) {
      estado.textContent = texto;
      estado.className = "estado" + (erro ? " erro" : "");
    }
    form.addEventListener("click", function (e) {
      var botao = e.target.closest("[data-canal]");
      if (!botao) return;
      if (!form.checkValidity()) { form.reportValidity(); dizer("Preencha os campos obrigatórios para enviar.", true); return; }
      var texto = mensagem();
      if (botao.getAttribute("data-canal") === "email") {
        if (!C.email) { dizer("O envio por email ainda não está disponível.", true); return; }
        window.location.href = "mailto:" + C.email + "?subject=" + encodeURIComponent(titulo) + "&body=" + encodeURIComponent(texto);
        dizer("A abrir o seu programa de email. Falta só carregar em enviar.");
      } else {
        if (!C.whatsapp) { dizer("O envio por WhatsApp ainda não está disponível.", true); return; }
        window.open("https://wa.me/" + C.whatsapp.replace(/\D/g, "") + "?text=" + encodeURIComponent(texto), "_blank", "noopener");
        dizer("A abrir o WhatsApp. Falta só carregar em enviar.");
      }
    });
    form.addEventListener("submit", function (e) { e.preventDefault(); });
  }
  Array.prototype.forEach.call(document.querySelectorAll("form[data-titulo]"), ligarFormulario);
})();

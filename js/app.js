/* Comportamentos da página: tema, mensagem do WhatsApp, sanfona, carrossel, menu "Mais" e acessibilidade. */
(function () {
  "use strict";
  var cfg = window.LINCOLN_CONFIG || {};
  var raiz = document.documentElement;
  var WA = "https://wa.me/" + (cfg.whatsapp || "5515998525656");

  function linkWhatsApp(texto) { return WA + "?text=" + encodeURIComponent(texto); }

  // Links genéricos de WhatsApp já saem com uma saudação
  document.querySelectorAll("[data-wa]").forEach(function (a) {
    a.href = linkWhatsApp(cfg.mensagemPadrao || "Olá! Vim pelo site da Clínica Lincoln.");
  });

  // Itens das colunas e botões com mensagem própria
  document.querySelectorAll("[data-wa-msg]").forEach(function (a) { a.href = linkWhatsApp(a.dataset.waMsg); });

  // Aberto agora? (horário de Tatuí, sem contar feriados)
  var status = document.querySelector("[data-status-aberto]");
  if (status && cfg.horarios) {
    var partes = {};
    new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(new Date()).forEach(function (p) { partes[p.type] = p.value; });
    var dia = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(partes.weekday);
    var agora = partes.hour + ":" + partes.minute;
    var hoje = cfg.horarios[dia];
    var nomes = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
    if (hoje && agora >= hoje[0] && agora < hoje[1]) {
      status.textContent = "Aberto agora · fecha às " + hoje[1];
      status.classList.add("aberto");
    } else {
      var d = dia, abre = null;
      for (var k = 0; k < 7 && !abre; k++) {
        var h = cfg.horarios[d];
        if (h && (k > 0 || agora < h[0])) abre = (k === 0 ? "hoje" : k === 1 ? "amanhã" : nomes[d]) + " às " + h[0];
        d = (d + 1) % 7;
      }
      status.textContent = "Fechado agora" + (abre ? " · abre " + abre : "");
    }
  }

  // Tema claro e noturno
  function aplicarTema(t) {
    raiz.setAttribute("data-tema", t);
    try { localStorage.setItem("lincoln-tema", t); } catch (e) {}
    var noite = t === "noite";
    document.querySelectorAll('[data-acao="tema"]').forEach(function (b) {
      b.setAttribute("aria-label", noite ? "Usar modo claro" : "Usar modo noturno");
    });
    document.querySelectorAll("[data-rotulo-tema]").forEach(function (s) {
      s.textContent = noite ? "Modo claro" : "Modo noturno";
    });
  }
  aplicarTema(raiz.getAttribute("data-tema") || "dia");
  document.querySelectorAll('[data-acao="tema"]').forEach(function (b) {
    b.addEventListener("click", function () {
      aplicarTema(raiz.getAttribute("data-tema") === "noite" ? "dia" : "noite");
    });
  });

  // Escolha rápida: monta a mensagem do WhatsApp
  var grupo = document.querySelector(".escolha");
  var textoMsg = document.getElementById("texto-mensagem");
  var enviar = document.getElementById("enviar-whatsapp");
  if (grupo) {
    var opcoes = Array.prototype.slice.call(grupo.querySelectorAll('[role="radio"]'));
    var escolher = function (alvo, focar) {
      opcoes.forEach(function (o) {
        var sim = o === alvo;
        o.setAttribute("aria-checked", sim ? "true" : "false");
        o.tabIndex = sim ? 0 : -1;
      });
      textoMsg.textContent = alvo.dataset.mensagem;
      enviar.href = linkWhatsApp(alvo.dataset.mensagem);
      if (focar) alvo.focus();
    };
    opcoes.forEach(function (o, i) {
      o.addEventListener("click", function () { escolher(o); });
      o.addEventListener("keydown", function (e) {
        var d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (!d) return;
        e.preventDefault();
        escolher(opcoes[(i + d + opcoes.length) % opcoes.length], true);
      });
    });
    escolher(opcoes[0]);
  }

  // Sanfona das colunas (celular): uma aberta por vez
  var botoesSanfona = Array.prototype.slice.call(document.querySelectorAll(".sanfona-botao"));
  botoesSanfona.forEach(function (b) {
    b.addEventListener("click", function () {
      var abrir = b.getAttribute("aria-expanded") !== "true";
      botoesSanfona.forEach(function (x) {
        var sim = x === b && abrir;
        x.setAttribute("aria-expanded", sim ? "true" : "false");
        document.getElementById(x.getAttribute("aria-controls")).hidden = !sim;
      });
    });
  });

  // Galeria: 1 foto grande + 2 menores. As setas mostram as próximas três.
  // Começa com os espaços reservados do config.js; o google.js troca pelas fotos do perfil no Google.
  var grade = document.querySelector("[data-galeria]");
  var pontos = document.querySelector("[data-pontos]");
  var contador = document.querySelector("[data-galeria-contador]");
  var Galeria = { itens: [], pagina: 0 };
  function totalPaginas() { return Math.max(1, Math.ceil(Galeria.itens.length / 3)); }
  function desenharGaleria() {
    if (!grade) return;
    grade.textContent = "";
    var ini = Galeria.pagina * 3;
    Galeria.itens.slice(ini, ini + 3).forEach(function (it) {
      var f = document.createElement("figure");
      if (it.src) {
        f.className = "tem-foto";
        var img = document.createElement("img");
        img.alt = it.alt || ""; img.loading = "lazy"; img.referrerPolicy = "no-referrer";
        img.onerror = function () {
          if (it.alternativa && img.src !== it.alternativa) { img.src = it.alternativa; return; }
          f.className = ""; f.textContent = "Foto indisponível";
        };
        img.src = it.src;
        f.appendChild(img);
        if (it.credito) {
          var c = document.createElement("figcaption");
          c.appendChild(document.createTextNode("Foto: "));
          if (it.creditoLink) {
            var a = document.createElement("a"); a.href = it.creditoLink; a.target = "_blank"; a.rel = "noopener"; a.textContent = it.credito;
            c.appendChild(a);
          } else c.appendChild(document.createTextNode(it.credito));
          f.appendChild(c);
        }
      } else {
        f.textContent = it.rotulo + " (foto a enviar)";
      }
      grade.appendChild(f);
    });
    var tp = totalPaginas();
    if (contador) contador.textContent = Galeria.itens.length > 3
      ? "Fotos " + (ini + 1) + " a " + Math.min(ini + 3, Galeria.itens.length) + " de " + Galeria.itens.length
      : (Galeria.itens.some(function (i) { return i.src; }) ? "" : "Fotos a enviar pela clínica.");
    if (pontos) {
      pontos.textContent = "";
      for (var i = 0; i < tp; i++) {
        (function (i) {
          var b = document.createElement("button");
          b.type = "button";
          b.setAttribute("aria-label", "Grupo de fotos " + (i + 1));
          if (i === Galeria.pagina) b.setAttribute("aria-current", "true");
          b.appendChild(document.createElement("span"));
          b.addEventListener("click", function () { irParaPagina(i, i > Galeria.pagina ? 1 : -1); });
          pontos.appendChild(b);
        })(i);
      }
    }
    document.querySelectorAll("[data-galeria-acao]").forEach(function (b) { b.disabled = tp < 2; });
  }
  var semAnimacao = function () {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches || raiz.hasAttribute("data-a11y-sem-animacao");
  };
  // Carrega antes as fotos da próxima página, para a troca não piscar
  function preCarregar(pagina) {
    Galeria.itens.slice(pagina * 3, pagina * 3 + 3).forEach(function (it) { if (it.src) { var i = new Image(); i.src = it.src; } });
  }
  var trocando = false;
  function irParaPagina(nova, direcao) {
    if (trocando || nova === Galeria.pagina) return;
    if (semAnimacao() || !grade) { Galeria.pagina = nova; desenharGaleria(); return; }
    trocando = true;
    grade.style.setProperty("--direcao", direcao);
    grade.classList.add("saindo");
    setTimeout(function () {
      Galeria.pagina = nova;
      desenharGaleria();
      grade.classList.remove("saindo");
      grade.classList.add("entrando");
      void grade.offsetWidth; // força o navegador a aplicar a posição de entrada
      grade.classList.remove("entrando");
      setTimeout(function () { trocando = false; preCarregar((nova + 1) % totalPaginas()); }, 330);
    }, 320);
  }
  function passar(d) {
    var tp = totalPaginas();
    irParaPagina((Galeria.pagina + d + tp) % tp, d);
  }
  document.querySelectorAll("[data-galeria-acao]").forEach(function (b) {
    b.addEventListener("click", function () { passar(b.dataset.galeriaAcao === "proxima" ? 1 : -1); });
  });
  var regiaoGaleria = document.querySelector(".galeria");
  if (regiaoGaleria) regiaoGaleria.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { e.preventDefault(); passar(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); passar(-1); }
  });
  window.LincolnGaleria = {
    definir: function (itens) { if (itens && itens.length) { Galeria.itens = itens; Galeria.pagina = 0; desenharGaleria(); preCarregar(1); } }
  };
  Galeria.itens = (cfg.fotos && cfg.fotos.length) ? cfg.fotos.slice()
    : (cfg.fotosReserva || ["Fachada", "Recepção", "Consultório"]).map(function (r) { return { rotulo: r }; });
  desenharGaleria();

  // Nota e total de reserva (até a API do Google responder)
  var av = cfg.avaliacoes || {};
  if (av.notaReserva && av.totalReserva) {
    var notaTxt = av.notaReserva.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    var totalTxt = av.totalReserva.toLocaleString("pt-BR");
    document.querySelectorAll("[data-resumo-google]").forEach(function (s) { s.textContent = notaTxt + " · " + totalTxt + " avaliações no Google"; });
    var n = document.querySelector("[data-nota]"); if (n) n.textContent = notaTxt;
    var t = document.querySelector("[data-total]"); if (t) t.textContent = totalTxt + " avaliações";
  }

  // Menu "Mais" do celular
  var botaoMais = document.querySelector('[data-acao="mais"]');
  var painel = document.getElementById("painel-mais");
  function fecharMais(devolverFoco) {
    if (!painel || painel.hidden) return;
    painel.hidden = true;
    botaoMais.setAttribute("aria-expanded", "false");
    if (devolverFoco) botaoMais.focus();
  }
  if (botaoMais && painel) {
    botaoMais.addEventListener("click", function () {
      var abrir = painel.hidden;
      painel.hidden = !abrir;
      botaoMais.setAttribute("aria-expanded", abrir ? "true" : "false");
      if (abrir) { var p = painel.querySelector("a,button"); if (p) p.focus(); }
    });
    painel.addEventListener("click", function (e) { if (e.target.closest("a")) fecharMais(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") fecharMais(true); });
    document.addEventListener("click", function (e) {
      if (!painel.hidden && !painel.contains(e.target) && !botaoMais.contains(e.target)) fecharMais(false);
    });
  }

  // Botões que abrem o menu de acessibilidade (o menu carrega depois, de forma assíncrona)
  document.querySelectorAll('[data-acao="acessibilidade"]').forEach(function (b) {
    b.addEventListener("click", function () {
      fecharMais(false);
      var tentar = function (n) {
        if (window.LincolnA11y) window.LincolnA11y.abrir();
        else if (n > 0) setTimeout(function () { tentar(n - 1); }, 150);
      };
      tentar(20);
    });
  });

  var ano = document.querySelector("[data-ano]");
  if (ano) ano.textContent = new Date().getFullYear();
})();

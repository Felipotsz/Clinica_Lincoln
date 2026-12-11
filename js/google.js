/* Nota, total e até 5 avaliações do Google, pela Places API (New) da Maps JavaScript API.
   Sem chave em config.js, nada é carregado e a página mostra só o link "Ver avaliações no Google". */
(function () {
  "use strict";
  var cfg = window.LINCOLN_CONFIG || {};
  var chave = (cfg.googleMapsApiKey || "").trim();
  if (!chave) return;

  var opt = cfg.avaliacoes || {};
  var CACHE_ID = "lincoln-place-id";

  function carregarApi() {
    return new Promise(function (ok, falha) {
      window.__lincolnMapsPronto = ok;
      var s = document.createElement("script");
      s.src = "https://maps.googleapis.com/maps/api/js?key=" + encodeURIComponent(chave) +
        "&v=weekly&loading=async&language=pt-BR&region=BR&callback=__lincolnMapsPronto";
      s.async = true;
      s.onerror = function () { falha(new Error("Não foi possível carregar a Maps JavaScript API.")); };
      document.head.appendChild(s);
    });
  }

  function descobrirId(Place) {
    if (cfg.placeId) return Promise.resolve(cfg.placeId);
    var salvo = null;
    try { salvo = localStorage.getItem(CACHE_ID); } catch (e) {}
    if (salvo) return Promise.resolve(salvo);
    return Place.searchByText({ textQuery: cfg.buscaTexto, fields: ["id"], maxResultCount: 1, language: "pt-BR", region: "br" })
      .then(function (r) {
        var id = r.places && r.places[0] && r.places[0].id;
        if (!id) throw new Error("Local não encontrado. Preencha placeId em config.js.");
        try { localStorage.setItem(CACHE_ID, id); } catch (e) {}
        return id;
      });
  }

  function formatarNota(n) { return n.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }); }
  function el(tag, cls, texto) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (texto != null) e.textContent = texto;
    return e;
  }
  function estrelas(n) {
    var s = el("span", "so-leitor", n + " de 5 estrelas");
    var v = el("span", null, "★★★★★".slice(0, Math.round(n)) + "☆☆☆☆☆".slice(0, 5 - Math.round(n)));
    v.setAttribute("aria-hidden", "true");
    v.style.color = "var(--go)";
    var w = el("span");
    w.appendChild(v); w.appendChild(s);
    return w;
  }
  function bloqueada(texto) {
    if (!opt.filtroCfm || !texto) return false;
    var t = texto.toLowerCase();
    return (opt.termosBloqueados || []).some(function (termo) { return t.indexOf(termo.toLowerCase()) !== -1; });
  }

  function mostrar(place) {
    var link = place.googleMapsURI || null;
    if (link) document.querySelectorAll("[data-selo-google],[data-link-google]").forEach(function (a) { a.href = link; });

    if (typeof place.rating === "number" && place.userRatingCount) {
      var resumo = formatarNota(place.rating) + " · " + place.userRatingCount.toLocaleString("pt-BR") + " avaliações no Google";
      document.querySelectorAll("[data-resumo-google]").forEach(function (s) { s.textContent = resumo; });
    }

    if (cfg.fotosDoGoogle === true && place.photos && place.photos.length && window.LincolnGaleria) {
      window.LincolnGaleria.definir(place.photos.slice(0, 9).map(function (f, i) {
        var autor = (f.authorAttributions && f.authorAttributions[0]) || {};
        return { src: f.getURI({ maxWidth: i % 3 === 0 ? 1200 : 700 }), alt: "Foto da Clínica Lincoln publicada no Google",
                 credito: autor.displayName || "Google", creditoLink: autor.uri || null };
      }));
    }

    var secao = document.getElementById("avaliacoes");
    if (!secao || typeof place.rating !== "number") return;
    secao.querySelector("[data-nota]").textContent = formatarNota(place.rating);
    secao.querySelector("[data-total]").textContent = place.userRatingCount.toLocaleString("pt-BR") + " avaliações";

    var lista = secao.querySelector("[data-lista-avaliacoes]");
    lista.textContent = "";
    if (opt.mostrarTextos !== false) {
      (place.reviews || []).filter(function (r) { return r.text && !bloqueada(r.text); })
        .slice(0, opt.maximo || 5)
        .forEach(function (r) {
          var li = el("li", "avaliacao");
          var autor = el("div", "autor");
          var a = r.authorAttribution || {};
          if (a.photoURI) {
            var img = el("img"); img.src = a.photoURI; img.alt = ""; img.loading = "lazy"; img.referrerPolicy = "no-referrer";
            autor.appendChild(img);
          }
          var nome = a.uri ? el("a", null, a.displayName || "Paciente") : el("span", null, a.displayName || "Paciente");
          if (a.uri) { nome.href = a.uri; nome.target = "_blank"; nome.rel = "noopener"; }
          autor.appendChild(nome);
          li.appendChild(autor);
          var linha = el("div");
          linha.appendChild(estrelas(r.rating || 0));
          if (r.relativePublishTimeDescription) linha.appendChild(el("span", "quando", " · " + r.relativePublishTimeDescription));
          li.appendChild(linha);
          li.appendChild(el("p", "texto", r.text));
          lista.appendChild(li);
        });
    }
    var at = secao.querySelector("[data-atribuicao]");
    if (at) at.textContent = "Nota, total e avaliações fornecidos pelo Google.";
  }

  carregarApi()
    .then(function () { return google.maps.importLibrary("places"); })
    .then(function (lib) {
      return descobrirId(lib.Place).then(function (id) {
        var place = new lib.Place({ id: id, requestedLanguage: "pt-BR" });
        return place.fetchFields({ fields: ["rating", "userRatingCount", "reviews", "googleMapsURI", "photos"] }).then(function () { return place; });
      });
    })
    .then(mostrar)
    .catch(function (e) {
      try { localStorage.removeItem(CACHE_ID); } catch (x) {}
      console.warn("[Clínica Lincoln] Avaliações do Google indisponíveis:", e && e.message ? e.message : e);
    });
})();

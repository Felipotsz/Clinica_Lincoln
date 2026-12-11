/* Configuração do protótipo. É o único arquivo que precisa ser editado para ligar o Google. */
window.LINCOLN_CONFIG = {
  // Chave da Google Maps Platform. Restrinja por "Referenciadores HTTP" ao endereço do GitHub Pages
  // (ex.: https://SEU-USUARIO.github.io/*) e libere só a "Places API (New)" e a "Maps JavaScript API".
  // Vazia: a página funciona igual, sem a nota e sem as avaliações.
  googleMapsApiKey: "",

  // ID do local no Google (começa com "ChIJ..."). Vazio: a página procura pelo texto abaixo.
  placeId: "",
  buscaTexto: "Clínica Lincoln Especialidades Médicas, R. Quinze de Novembro, 632, Tatuí - SP",

  whatsapp: "5515998525656",
  mensagemPadrao: "Olá! Vim pelo site da Clínica Lincoln.",

  // Galeria "Conheça a clínica": as 9 fotos da galeria do site atual.
  // A página tenta primeiro a cópia em img/galeria/ (rode ferramentas/baixar-fotos) e, se não houver, usa o site atual.
  // Troque "alt" por uma descrição de cada foto (ex.: "Recepção com sofás e balcão") para quem usa leitor de tela.
  fotos: [
    { src: "img/galeria/eem8hxy.jpg", alternativa: "https://clinicalincoln.com.br/wp-content/uploads/2023/04/eem8hxy.jpg", alt: "Foto da Clínica Lincoln" },
    { src: "img/galeria/subtg0x.jpg", alternativa: "https://clinicalincoln.com.br/wp-content/uploads/2023/04/subtg0x.jpg", alt: "Foto da Clínica Lincoln" },
    { src: "img/galeria/p3p94o4.jpg", alternativa: "https://clinicalincoln.com.br/wp-content/uploads/2023/04/p3p94o4.jpg", alt: "Foto da Clínica Lincoln" },
    { src: "img/galeria/olcio.jpg", alternativa: "https://clinicalincoln.com.br/wp-content/uploads/2023/04/olcio.jpg", alt: "Foto da Clínica Lincoln" },
    { src: "img/galeria/jz1rfc2.jpg", alternativa: "https://clinicalincoln.com.br/wp-content/uploads/2023/04/jz1rfc2.jpg", alt: "Foto da Clínica Lincoln" },
    { src: "img/galeria/22jg60e.jpg", alternativa: "https://clinicalincoln.com.br/wp-content/uploads/2023/04/22jg60e.jpg", alt: "Foto da Clínica Lincoln" },
    { src: "img/galeria/cum4bum.jpg", alternativa: "https://clinicalincoln.com.br/wp-content/uploads/2023/04/cum4bum.jpg", alt: "Foto da Clínica Lincoln" },
    { src: "img/galeria/d8neo26.jpg", alternativa: "https://clinicalincoln.com.br/wp-content/uploads/2023/04/d8neo26.jpg", alt: "Foto da Clínica Lincoln" },
    { src: "img/galeria/0ygltq1.jpg", alternativa: "https://clinicalincoln.com.br/wp-content/uploads/2023/04/0ygltq1.jpg", alt: "Foto da Clínica Lincoln" }
  ],
  // true: com a chave do Google, troca estas fotos pelas do perfil da clínica no Google.
  fotosDoGoogle: false,

  // Horário de atendimento (0 = domingo … 6 = sábado). Feriados não estão incluídos.
  horarios: { 1: ["08:00", "17:30"], 2: ["08:00", "17:30"], 3: ["08:00", "17:30"], 4: ["08:00", "17:30"], 5: ["08:00", "17:30"] },

  avaliacoes: {
    // Mostrados enquanto a API não responde ou sem chave. Atualize à mão quando mudar.
    notaReserva: 5.0,
    totalReserva: 538,
    mostrarTextos: true, // false: mostra só a nota e o total, sem texto de avaliação
    maximo: 5,           // a API do Google devolve no máximo 5
    // Resolução CFM 2.336/2023: depoimentos não podem ter adjetivos de superioridade nem promessa de resultado.
    // Avaliações com estes termos não aparecem no site (continuam no Google). Ajuste com a clínica.
    filtroCfm: true,
    termosBloqueados: ["melhor", "o mais", "a mais", "número 1", "numero 1", "garant", "cura", "curou", "milagr", "perfeit", "insuperável", "incomparável", "único", "única"]
  }
};

// Monta o menu "Acessibilidade Universal" (React) numa página feita em JavaScript puro.
// A página fala com o menu por window.LincolnA11y.abrir().
import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";
import { AcessibilidadeProvider, useAcessibilidade } from "acessibilidade-universal";

const TEMA = {
  primaria: "#D2B66E", textoPrimaria: "#14120E",
  fundo: "#F8F5EE", texto: "#1E1B16", superficie: "#EEE9DF", superficieHover: "#E2DACA",
  textoSuave: "#4A4336", borda: "#B8963E", raio: "4px", camada: 1200
};
const PRANCHA = ["basico", "saude"];
const CELULAR = "(max-width: 760px)";

function Ponte() {
  const a11y = useAcessibilidade();
  useEffect(() => {
    window.LincolnA11y = { abrir: a11y.abrirPainel, fechar: a11y.fecharPainel };
  }, [a11y]);
  return null;
}

function Menu() {
  const [celular, setCelular] = useState(() => window.matchMedia(CELULAR).matches);
  useEffect(() => {
    const m = window.matchMedia(CELULAR);
    const mudar = (e) => setCelular(e.matches);
    m.addEventListener("change", mudar);
    return () => m.removeEventListener("change", mudar);
  }, []);
  return (
    <AcessibilidadeProvider tema={TEMA} prancha={PRANCHA} posicao="esquerda"
      mostrarBotao={!celular} chaveArmazenamento="clinica-lincoln-a11y" idioma="pt-BR">
      <Ponte />
    </AcessibilidadeProvider>
  );
}

const alvo = document.createElement("div");
alvo.id = "acessibilidade-raiz";
document.body.appendChild(alvo);
createRoot(alvo).render(<Menu />);
